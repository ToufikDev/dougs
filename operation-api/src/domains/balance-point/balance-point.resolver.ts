import { Resolver, Query, Mutation, Args, Int, Parent, ResolveField } from '@nestjs/graphql';
import { BalancePointService } from './balance-point.service';
import { BalancePoint } from './entities/balance-point.entity';
import { CreateBalancePointInput } from './dto/create-balance-point.input';
import { UpdateBalancePointInput } from './dto/update-balance-point.input';

@Resolver(() => BalancePoint)
export class BalancePointResolver {
  constructor(private readonly balancePointService: BalancePointService) {}

  @Mutation(() => BalancePoint)
  createBalancePoint(@Args('createBalancePointInput') createBalancePointInput: CreateBalancePointInput) {
    return this.balancePointService.create(createBalancePointInput);
  }

  @Query(() => [BalancePoint], { name: 'balancePoint' })
  findAll() {
    return this.balancePointService.findAll();
  }

  @Query(() => BalancePoint, { name: 'balancePoint' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.balancePointService.findOne(id);
  }

  @Mutation(() => BalancePoint)
  updateBalancePoint(@Args('updateBalancePointInput') updateBalancePointInput: UpdateBalancePointInput) {
    return this.balancePointService.update(updateBalancePointInput.id, updateBalancePointInput);
  }

  @Mutation(() => BalancePoint)
  removeBalancePoint(@Args('id', { type: () => Int }) id: number) {
    return this.balancePointService.remove(id);
  }

  @ResolveField(() => [String])
    async status(@Parent() balance: BalancePoint) {
      return this.balancePointService.status(balance.id);
    }
}
