import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef, } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MovementService } from '../../../services/movement/movement.service';

@Component({
  selector: 'app-create-movement-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatTimepickerModule,
    ReactiveFormsModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './create-movement-dialog.html',
  styleUrl: './create-movement-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateMovementDialog {
  private readonly movementService = inject(MovementService);
  readonly dialogRef = inject(MatDialogRef<CreateMovementDialog>);
  readonly data = inject<{ company_id: number, movement: any }>(MAT_DIALOG_DATA);
  movement = this.data.movement;
  private readonly fb = inject(FormBuilder);
  form = this.fb.group({
    label: new FormControl<string | null>(this.movement?.label || null, Validators.required),
    amount: new FormControl<number | null>(this.movement?.amount || null, Validators.required),
    date: new FormControl<Date | null>(this.movement ? new Date(this.movement?.date) : null, Validators.required),
    time: new FormControl<Date | null>(this.movement ? new Date(this.movement?.date) : null, Validators.required),
  });

  constructor() {}

  confirm() {
    if (!this.form.valid) return;
    const { label, amount, date, time } = this.form.value;
    date!.setHours(time!.getHours(), time!.getMinutes(), time!.getSeconds());
    const input = {
      company_id: this.data.company_id,
      label: label!, amount: amount!,
      date: date!,
      ...(this.movement && { movement_id: this.movement.id })
    };
    if (this.movement) return this.update(input);
    else return this.create(input);
  }

  create(input: any) {
    this.movementService.create(input).subscribe({
      next: (data) => this.dialogRef.close(data)
    })
  }

  update(input: any) {
    this.movementService.update(input).subscribe({
      next: (data) => this.dialogRef.close(data)
    })
  }
}
