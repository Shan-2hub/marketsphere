import { prisma } from './db.js';
export async function releaseOrderReservations(orderId, reason = 'RESERVATION_EXPIRED', database = prisma) {
  return database.$transaction(async tx => {
    const rows = await tx.stockReservation.findMany({ where: { orderId, status: 'ACTIVE' } }); let released = 0;
    for (const row of rows) {
      const changed = await tx.stockReservation.updateMany({ where: { id: row.id, status: 'ACTIVE' }, data: { status: 'RELEASED' } });
      if (changed.count !== 1) continue;
      const stock = await tx.sKU.updateMany({ where: { id: row.skuId, reserved: { gte: row.quantity } }, data: { reserved: { decrement: row.quantity }, stock: { increment: row.quantity } } });
      if (stock.count !== 1) throw new Error('RESERVATION_STOCK_INVARIANT');
      await tx.stockMovement.create({ data: { skuId: row.skuId, quantity: row.quantity, reason, reference: orderId, idempotencyKey: `reservation-release:${row.id}` } }); released++;
    }
    return { released };
  });
}
export async function consumeOrderReservations(tx, orderId) {
  const rows = await tx.stockReservation.findMany({ where: { orderId, status: 'ACTIVE' } }); let consumed = 0;
  for (const row of rows) {
    const changed = await tx.stockReservation.updateMany({ where: { id: row.id, status: 'ACTIVE' }, data: { status: 'CONSUMED' } }); if (changed.count !== 1) continue;
    const stock = await tx.sKU.updateMany({ where: { id: row.skuId, reserved: { gte: row.quantity } }, data: { reserved: { decrement: row.quantity } } });
    if (stock.count !== 1) throw new Error('RESERVATION_STOCK_INVARIANT'); consumed++;
  }
  return { consumed };
}
