export const MENU_UNIT_PRICE = 10;
export const TAKEOUT_CONTAINER_UNIT_PRICE = 1;

export function calculateSaleTotal(menuCount: number, containerCount: number) {
  return (
    Math.max(0, menuCount) * MENU_UNIT_PRICE +
    Math.max(0, containerCount) * TAKEOUT_CONTAINER_UNIT_PRICE
  );
}

export function calculateMultiMenuSaleTotal(
  lines: Array<{ menuCount: number; containerCount: number }>,
) {
  return lines.reduce((total, line) => {
    const menuCount = Math.max(0, line.menuCount);
    const containerCount = Math.min(Math.max(0, line.containerCount), menuCount);
    return total + calculateSaleTotal(menuCount, containerCount);
  }, 0);
}
