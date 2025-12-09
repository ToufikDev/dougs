import { Component, inject, signal } from '@angular/core';
import { CompanyService } from '../../services/company/company.service';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ValidationService } from '../../services/validation/validation.service';
import { CompanyInfos } from '../../components/company/company-infos/company-infos';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, CompanyInfos],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly companyService = inject(CompanyService);
  private readonly validationService = inject(ValidationService);
  companies = signal<any[]>([]);

  constructor() { 
    this.fetchCompanies();
  }

  fetchCompanies() {
    this.companyService.findAll().subscribe({
      next: (data) => this.companies.set(data)
    });
  }

  validate() {
    this.validationService.validate().subscribe({
      next: () => this.fetchCompanies()
    });
  }

  reset() {
    this.validationService.reset().subscribe({
      next: () => this.fetchCompanies()
    });
  }
}
