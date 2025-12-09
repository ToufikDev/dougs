import { Resolver, Mutation } from '@nestjs/graphql';
import { ValidationService } from './validation.service';
import { ValidationResult } from './entities/movement.entity';

@Resolver(() => ValidationResult)
export class ValidationResolver {
  constructor(
    private readonly validationService: ValidationService,
  ) { }

  @Mutation(() => ValidationResult, { name: 'validate_all' })
  validateAll() {
    return this.validationService.validateAll();
  }

  @Mutation(() => ValidationResult, { name: 'reset' })
  reset() {
    return this.validationService.reset();
  }
}
