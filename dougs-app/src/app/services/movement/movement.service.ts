import { inject, Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { map } from 'rxjs';
import { ICreateMovement } from './movement.model';

@Injectable({
  providedIn: 'root',
})
export class MovementService {
  private readonly apollo = inject(Apollo);

  constructor() { }

  create(input: ICreateMovement) {
    return this.apollo.mutate({
      mutation: gql`
      mutation create_movement($input: CreateMovementInput!) {
        create_movement(createMovementInput: $input) {
          status
        }
      }`,
      variables: { input }
    }).pipe(
      map((result: any) => result.data?.create_movement)
    );
  }

  update(input: ICreateMovement) {
    return this.apollo.mutate({
      mutation: gql`
      mutation update_movement($input: UpdateMovementInput!) {
        update_movement(updateMovementInput: $input) {
          status
        }
      }`,
      variables: { input }
    }).pipe(
      map((result: any) => result.data?.update_movement)
    );
  }

  findAll(company_id: number) {
    return this.apollo.query({
      query: gql`
      query movements($company_id: Int!) {
        movements(company_id: $company_id) {
          id
          date
          label
          amount
          provider_id
          provider_name
          balance_point {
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
      map((result: any) => result.data?.movements)
    );
  }

  delete(movement_id: number) {
    return this.apollo.mutate({
      mutation: gql`
      mutation delete_movement($movement_id: Int!) {
        delete_movement(movement_id: $movement_id) { status }
      }`,
      variables: { movement_id }
    }).pipe(
      map((result: any) => result.data?.delete_movement)
    );
  }
}
