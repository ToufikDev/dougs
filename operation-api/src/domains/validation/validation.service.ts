import { Injectable } from '@nestjs/common';
import { PrismaService } from '~modules/prisma/prisma.service';
import { ValidationResult, Anomaly, MovementInput, ValidationReasonCode, BalancePointInput } from './entities/movement.entity';
import { DATA_SET } from '~modules/prisma/seeds/dataset';
import { execSync } from 'child_process';
import { Company } from '~modules/prisma/generated/prisma/client';

@Injectable()
export class ValidationService {
    constructor(private prisma: PrismaService) { }

    async validateAll(): Promise<ValidationResult> {
        const companies = await this.prisma.company.findMany();

        for (const company of companies) await this.validate(company);

        return { status: "OK" };
    }

    async validate(company: Company): Promise<ValidationResult> {
        const anomalies: any[] = [];

        const balances = await this.prisma.balancePoint.findMany({ where: { company }, orderBy: { date: "asc" } });
        const movements = await this.prisma.movement.findMany({ where: { company }, orderBy: { date: "asc" } });

        // 1. DOUBLONS
        await this.checkDuplicates(movements, balances, anomalies);

        // 2. INCONSISTENT_DATES
        await this.checkDateConsistency(movements, balances, anomalies);

        // 3. BALANCE_MISMATCH (tous les cas)
        await this.checkBalanceConsistency(movements, balances, anomalies);

        await this.handleUnvalidBalance(anomalies);
        await this.handleValidBalance(balances, anomalies);

        return { status: "OK" };
    }

    /** Détecte les doublons par ID OU (date + label + amount) */
    private async checkDuplicates(movements: MovementInput[], balances: BalancePointInput[], anomalies: Anomaly[]) {
        const duplicatesById: number[] = [];
        const duplicatesByContent: MovementInput[] = [];

        // Doublons par ID
        const idCounts = movements.reduce((acc, m) => {
            acc[m.id] = (acc[m.id] || 0) + 1;
            return acc;
        }, {} as Record<number, number>);

        Object.entries(idCounts).forEach(([id, count]) => {
            if (count > 1) duplicatesById.push(Number(id));
        });

        // Doublons par contenu (date + label + amount)
        const contentKey = (m: MovementInput) =>
            `${m.date.toISOString()}-${m.label}-${m.amount}`;

        const contentCounts = movements.reduce((acc, m) => {
            const key = contentKey(m);
            acc[key] = (acc[key] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        movements.forEach(m => {
            const key = contentKey(m);
            if (contentCounts[key] > 1) duplicatesByContent.push(m);
        });


        if (duplicatesById.length > 0) {
            for (const duplicate of duplicatesByContent) {
                const balance = this.findNextClosestDate(balances, new Date(duplicate.date))
                if (
                    !balance ||
                    anomalies.find(anomaly => anomaly.balance_id == balance.id && anomaly.code == ValidationReasonCode.DUPLICATE_MOVEMENTS)
                ) continue;

                anomalies.push({
                    code: ValidationReasonCode.DUPLICATE_MOVEMENTS,
                    balance_id: balance.id,
                    message: `Doublons détectés`,
                });
            }
        }

        if (duplicatesByContent.length > 0) {
            for (const duplicate of duplicatesByContent) {
                const balance = this.findNextClosestDate(balances, new Date(duplicate.date));
                if (!balance) continue;

                const find = anomalies.find(anomaly => anomaly.balance_id == balance.id && anomaly.code == ValidationReasonCode.DUPLICATE_MOVEMENTS);
                if (find) continue;

                anomalies.push({
                    code: ValidationReasonCode.DUPLICATE_MOVEMENTS,
                    balance_id: balance.id,
                    message: `Doublons détectés`,
                });
            }
        }
    }

    findNextClosestDate(balances: BalancePointInput[], targetDate: Date): BalancePointInput | null {
        return balances
            .filter(balance => new Date(balance.date) > targetDate)
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .slice(0, 1)[0] || null;
    }

    /** Vérifie la cohérence temporelle */
    private async checkDateConsistency(
        movements: MovementInput[],
        balances: BalancePointInput[],
        anomalies: Anomaly[]
    ) {
        // Cas 1: Point de contrôle avant toute opération
        if (balances.length > 0 && movements.length > 0) {
            const firstMovementDate = new Date(movements[0].date);
            const firstBalanceDate = new Date(balances[0].date);
            const find = anomalies.find(anomaly => anomaly.balance_id == balances[0].id && anomaly.code == ValidationReasonCode.INCONSISTENT_DATES);

            if (firstBalanceDate <= firstMovementDate && !find) {
                anomalies.push({
                    code: ValidationReasonCode.INCONSISTENT_DATES,
                    balance_id: balances[0].id,
                    message: `Point de contrôle avant la première opération`,
                });
            }
        }

        // Cas 2: Mouvements après le dernier point de contrôle
        if (movements.length > 0 && balances.length > 0) {
            const lastBalanceDate = new Date(balances[balances.length - 1].date);
            const lastMovementDate = new Date(movements[movements.length - 1].date);

            const find = anomalies.find(anomaly => anomaly.balance_id == balances[balances.length - 1].id && anomaly.code == ValidationReasonCode.INCONSISTENT_DATES);
            if (lastMovementDate > lastBalanceDate && !find) {
                const unexplainedMovements = movements.filter(m => new Date(m.date) > lastBalanceDate);
                anomalies.push({
                    code: ValidationReasonCode.INCONSISTENT_DATES,
                    balance_id: balances[balances.length - 1].id,
                    message: `${unexplainedMovements.length} opérations sans point de contrôle`,
                });
            }
        }

        // Cas 3: Points de contrôle sans mouvements entre eux
        for (let i = 0; i < balances.length - 1; i++) {
            const current = balances[i];
            const next = balances[i + 1];
            const movementsBetween = movements.filter(m =>
                new Date(m.date) > new Date(current.date) &&
                new Date(m.date) <= new Date(next.date)
            );

            const find = anomalies.find(anomaly => anomaly.balance_id == next.id && anomaly.code == ValidationReasonCode.INCONSISTENT_DATES);
            if (movementsBetween.length === 0 && Math.abs(next.balance - current.balance) > 0.01 && !find) {
                anomalies.push({
                    code: ValidationReasonCode.INCONSISTENT_DATES,
                    balance_id: next.id,
                    message: 'Différence de solde sans mouvements entre deux points',
                });
            }
        }
    }

    /** Validation complète des soldes */
    private async checkBalanceConsistency(
        movements: MovementInput[],
        balances: BalancePointInput[],
        anomalies: Anomaly[]
    ): Promise<void> {
        if (balances.length < 1) return;
        for (const [index, point] of balances.entries()) {
            const existing = anomalies.find(anomaly =>
                anomaly.balance_id === point.id &&
                anomaly.code === ValidationReasonCode.BALANCE_MISMATCH
            );
            if (existing) continue;

            const balanceDate = new Date(point.date);
            const prevBalance = balances[index - 1];

            const movementList = movements.filter(movement => {
                const movementDate = new Date(movement.date);
                if (prevBalance) return movementDate <= balanceDate && movementDate >= new Date(prevBalance.date);
                else return movementDate <= balanceDate;
            });

            const total = movementList.reduce((sum, item) => sum + item.amount, 0);
            if (point.balance == total) continue;
            
            anomalies.push({
                code: ValidationReasonCode.BALANCE_MISMATCH,
                balance_id: point.id,
                message: `Solde attendu: ${point.balance.toFixed(2)}, trouvé: ${total.toFixed(2)}`,
            });
        }
    }


    private async handleUnvalidBalance(anomalies: any[]) {
        const anomalyIds = anomalies.map(({ balance_id }) => balance_id);
        await this.prisma.balanceStatus.deleteMany({
            where: { balance_point_id: { in: anomalyIds } }
        });

        for (const { balance_id, code, message } of anomalies) {
            await this.prisma.balanceStatus.create({
                data: {
                    balance_point_id: balance_id,
                    code: code,
                    message: message
                }
            });
        }
    }

    private async handleValidBalance(balances: BalancePointInput[], anomalies: any[]) {
        const anomalyIds = anomalies.map(a => a.balance_id);
        const validBalances = balances.filter(balance => !anomalyIds.includes(balance.id));

        await this.prisma.balanceStatus.deleteMany({
            where: { balance_point_id: { in: validBalances.map(balance => balance.id) } }
        });

        for (const balance of validBalances) {
            await this.prisma.balanceStatus.create({
                data: {
                    code: ValidationReasonCode.VALID,
                    message: `Aucune anomalie`,
                    balance_point_id: balance.id
                }
            });
        }
    }

    async reset() {
        const cmd = `npx prisma migrate reset --force`;
        execSync(cmd, { stdio: 'inherit', cwd: process.cwd() });

        for (const { name, balance_points, movements } of DATA_SET) {
            await this.prisma.company.create({
                data: {
                    name,
                    balance_points: {
                        create: balance_points.map(({ date, balance }) => ({ date: new Date(date), balance, balance_status: { create: {} } }))
                    },
                    movements: {
                        create: movements.map((movement) => this.serializeMovement(movement))
                    }
                }
            });
        }

        return { status: "OK" };
    }

    private serializeMovement({ date, amount, label, provider_id, provider_name }) {
        return { date: new Date(date), amount, label, provider_id: provider_id.toString(), provider_name }
    }
}
