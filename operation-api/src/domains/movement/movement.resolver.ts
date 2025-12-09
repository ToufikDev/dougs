import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MovementService } from './movement.service';
import { Movement } from './entities/movement.entity';
import { CreateMovementInput } from './dto/create-movement.input';
import { UpdateMovementInput } from './dto/update-movement.input';
import { ResponseEntity } from '~core/response/response.entity';

@Resolver(() => Movement)
export class MovementResolver {
  constructor(
    private readonly movementService: MovementService,
  ) { }

  @Mutation(() => ResponseEntity, { name: 'create_movement' })
  create(@Args('createMovementInput') input: CreateMovementInput) {
    return this.movementService.create(input);
  }

  @Mutation(() => ResponseEntity, { name: 'update_movement' })
  updateMovement(@Args('updateMovementInput') input: UpdateMovementInput) {
    return this.movementService.update(input);
  }

  @Query(() => [Movement], { name: 'movements' })
  findAll(@Args('company_id', { type: () => Int }) company_id: number) {
    return this.movementService.findAll(company_id);
  }

  @Query(() => Movement, { name: 'movement' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.movementService.findOne(id);
  }

  @Mutation(() => ResponseEntity, { name: 'delete_movement' })
  delete(@Args('movement_id', { type: () => Int }) movement_id: number) {
    return this.movementService.delete(movement_id);
  }
}
