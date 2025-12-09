import { inject, Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { map } from 'rxjs';
import { ICompany } from './company.model';

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  private readonly apollo = inject(Apollo);

  constructor() { }

  findAll() {
    const COMPANIES = gql`
      {
        companies {
          name
          id
          balance_points {
            id
            date
            balance
            status {
              id
              code
              message
            }
          }
        }
    }`;

    return this.apollo.query({
      query: COMPANIES,
    }).pipe(
      map((result: any) => result.data?.companies)
    );
  }

  findOne(company_id: number) {
    return this.apollo.query<ICompany>({
      query: gql`
      query company($company_id: Int!) {
        company(company_id: $company_id) {
          name
          id
          balance_points {
            id
            date
            balance
            status {
              id
              code
              message
            }
          }
        }
      }`,
      variables: { company_id }
    }).pipe(
      map((result: any) => result.data?.company)
    );
  }
}
