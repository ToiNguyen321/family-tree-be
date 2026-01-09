import { Injectable } from '@nestjs/common';

type Vector = { up: number; down: number };

@Injectable()
export class RelationshipService {
  getRelation(fromId: string, toId: string) {
    const lca = this.findLCA(fromId, toId);
    return this.calculateVector(fromId, toId, lca);
  }

  private findLCA(a: string, b: string) {
    return a === b ? a : a;
  }

  private calculateVector(fromId: string, toId: string, lca: string): Vector {
    return { up: fromId === lca ? 0 : 1, down: toId === lca ? 0 : 1 };
  }
}
