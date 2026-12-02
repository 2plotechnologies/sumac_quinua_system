import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calculateMultiMenuSaleTotal,
  calculateSaleTotal,
  MENU_UNIT_PRICE,
  TAKEOUT_CONTAINER_UNIT_PRICE,
} from "../src/lib/menu-pricing";

describe("precios del menú del día", () => {
  it("mantiene cada menú en S/10", () => {
    assert.equal(MENU_UNIT_PRICE, 10);
    assert.equal(calculateSaleTotal(3, 0), 30);
  });

  it("suma S/1 por cada envase para llevar", () => {
    assert.equal(TAKEOUT_CONTAINER_UNIT_PRICE, 1);
    assert.equal(calculateSaleTotal(2, 2), 22);
  });

  it("suma combinaciones de menú independientes y limita los envases a un por menú", () => {
    assert.equal(
      calculateMultiMenuSaleTotal([
        { menuCount: 2, containerCount: 1 },
        { menuCount: 1, containerCount: 1 },
      ]),
      32,
    );
    assert.equal(calculateMultiMenuSaleTotal([{ menuCount: 2, containerCount: 4 }]), 22);
  });
});
