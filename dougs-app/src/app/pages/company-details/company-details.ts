import { AfterViewInit, Component, inject, signal, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MovementService } from '../../services/movement/movement.service';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { CreateMovementDialog } from '../../components/dialogs/create-movement-dialog/create-movement-dialog';
import { CompanyService } from '../../services/company/company.service';
import { ICompany } from '../../services/company/company.model';
import { MatSort, MatSortModule } from '@angular/material/sort'
import { ConfirmDialog } from '../../components/dialogs/confirm-dialog/confirm-dialog';
import { CompanyInfos } from '../../components/company/company-infos/company-infos';

@Component({
  selector: 'app-company-details',
  imports: [MatTableModule, DatePipe, MatButtonModule, MatIconModule, MatSortModule, CompanyInfos],
  templateUrl: './company-details.html',
  styleUrl: './company-details.scss',
})
export class CompanyDetails implements AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  displayedColumns: string[] = ['id', 'label', 'amount', 'date', 'action'];
  company = signal<ICompany | null>(null);
  dataSource = new MatTableDataSource([]);
  data = signal<any[]>([]);
  private readonly route = inject(ActivatedRoute);
  private readonly movementService = inject(MovementService);
  private readonly companyService = inject(CompanyService);
  company_id = Number(this.route.snapshot.paramMap.get('company_id'));
  readonly dialog = inject(MatDialog);

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.fetchCompany();
    this.fetchMovements();
  }

  fetchCompany() {
    this.companyService.findOne(this.company_id).subscribe({
      next: (data) => this.company.set(data)
    });
  }

  fetchMovements() {
    this.movementService.findAll(this.company_id).subscribe({
      next: (data) => this.loadDataSource(data)
    });
  }

  loadDataSource(data: any) {
    this.dataSource.data = data;
    this.dataSource.sort = this.sort;
    this.sort.active = 'date';
    this.sort.direction = 'asc';
    this.sort.sortChange.emit();
  }

  deleteMovement(movement_id: number) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      panelClass: "dialog",
      data: { action: "Supprimer" }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      if (!confirm) return;
      this.movementService.delete(movement_id).subscribe({
        next: () => this.fetchMovements()
      });
    });
  }

  editDialog(movement?: any): void {
    const dialogRef = this.dialog.open(CreateMovementDialog, {
      panelClass: "dialog",
      data: {
        company_id: this.company_id,
        ...(movement && { movement })
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log("result : ", result)
      if (result !== undefined) this.fetchMovements();
    });
  }

  confirmDialog(element: any, action: string): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      panelClass: "dialog",
      data: { action }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      if (!confirm) return;
      this.deleteMovement(element.id)
    });
  }

  isHeliumRow = (index: number, rowData: any) => {
    return rowData && rowData.balance_point;
  };
}
