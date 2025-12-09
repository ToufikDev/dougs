import { Component, Input } from '@angular/core';
import { ICompany } from '../../../services/company/company.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-company-infos',
  imports: [DatePipe],
  templateUrl: './company-infos.html',
  styleUrl: './company-infos.scss',
})
export class CompanyInfos {
  @Input() company!: ICompany;
}
