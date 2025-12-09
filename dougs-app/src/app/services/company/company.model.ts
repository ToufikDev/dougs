export interface ICompany {
    name: number;
    id: string;
    balance_points: IBalancePoint[];
}

export interface IBalancePoint {
    id: number;
    date: Date;
    balance: number;
    status: ISatus[];
}

export interface ISatus {
    id: number;
    code: string;
    message: string;
}