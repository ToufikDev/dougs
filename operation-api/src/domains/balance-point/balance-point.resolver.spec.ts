import { Test, TestingModule } from '@nestjs/testing';
import { BalancePointResolver } from './balance-point.resolver';
import { BalancePointService } from './balance-point.service';

describe('BalancePointResolver', () => {
  let resolver: BalancePointResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BalancePointResolver, BalancePointService],
    }).compile();

    resolver = module.get<BalancePointResolver>(BalancePointResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
