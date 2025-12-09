import { inject, Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ValidationService {
  private readonly apollo = inject(Apollo);

  constructor() { }

  validate() {
    return this.apollo.mutate({
      mutation: gql`
      mutation {
        validate_all {
          status
        }
      }`,
    }).pipe(
      map((result: any) => result.data?.validate)
    );
  }

  reset() {
    return this.apollo.mutate({
      mutation: gql`
      mutation {
        reset {
          status
        }
      }`,
    }).pipe(
      map((result: any) => result.data?.reset)
    );
  }
}
