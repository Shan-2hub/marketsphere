import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { prisma } from '../src/db.js';

const users = [
  ['admin@marketsphere.local', 'Marketplace Admin', 'ADMIN'],
  ['seller@marketsphere.local', 'Demo Seller', 'SELLER'],
  ['customer@marketsphere.local', 'Demo Customer', 'CUSTOMER'],
  ['warehouse@marketsphere.local', 'Warehouse Operator', 'WAREHOUSE'],
  ['support@marketsphere.local', 'Support Agent', 'SUPPORT']
];
const passwordHash = await bcrypt.hash('MarketSphere123!', 12);
for (const [email, name, role] of users) {
  await prisma.user.upsert({
    where: { email },
    create: { email, name, role, passwordHash },
    update: { name, role, passwordHash }
  });
}
const sellerUser = await prisma.user.findUnique({ where: { email: 'seller@marketsphere.local' } });
const seller = await prisma.seller.upsert({
  where: { userId: sellerUser.id },
  create: { userId: sellerUser.id, storeName: 'The Everyday Edit', status: 'APPROVED' },
  update: { storeName: 'The Everyday Edit', status: 'APPROVED' }
});

const catalog = [
  { id:'demo-backpack', name:'Everyday Backpack', description:'A durable commuter backpack with padded laptop storage and considered everyday organization.', category:'Accessories', skus:[['BAG-001',3999,25],['BAG-002',4499,10]] },
  { id:'demo-chain', name:'Minimal Silver Chain', description:'A clean, versatile stainless-steel chain designed for daily wear.', category:'Jewellery', skus:[['CHN-001',1299,40]] },
  { id:'demo-watch', name:'Classic Analog Watch', description:'A timeless everyday watch with a clean dial and comfortable strap.', category:'Accessories', skus:[['WAT-001',5499,14]] },
  { id:'demo-bottle', name:'Insulated Steel Bottle', description:'Double-wall insulated bottle for keeping drinks at the right temperature.', category:'Home & Living', skus:[['BOT-001',899,32]] },
  { id:'demo-wallet', name:'Slim Everyday Wallet', description:'A compact wallet with practical card storage and a minimal profile.', category:'Accessories', skus:[['WAL-001',1199,28]] },
  { id:'demo-lamp', name:'Warm Glow Desk Lamp', description:'A soft ambient desk lamp for focused work and relaxed evenings.', category:'Home & Living', skus:[['LMP-001',2299,12]] },
  { id:'demo-headphones', name:'Studio Wireless Headphones', description:'Comfortable over-ear headphones for music, calls and daily listening.', category:'Electronics', skus:[['AUD-001',3999,18]] },
  { id:'demo-tote', name:'Canvas Market Tote', description:'A reusable heavy-canvas tote for errands, books and everyday carry.', category:'Fashion', skus:[['TOT-001',699,35]] },
  { id:'demo-sunglasses', name:'Everyday Sunglasses', description:'A versatile frame with lightweight construction and UV protective lenses.', category:'Fashion', skus:[['SUN-001',1599,20]] },
  { id:'demo-mug', name:'Ceramic Coffee Mug Set', description:'A pair of minimalist ceramic mugs for your morning coffee ritual.', category:'Home & Living', skus:[['MUG-001',799,26]] },
  { id:'demo-mouse', name:'Precision Wireless Mouse', description:'A responsive wireless mouse with an ergonomic shape for work and study.', category:'Electronics', skus:[['MOU-001',1499,22]] },
  { id:'demo-notebook', name:'Linen Hardcover Notebook', description:'A premium-feel notebook for notes, sketches and everyday planning.', category:'Stationery', skus:[['NOT-001',499,50]] }
];

for (const item of catalog) {
  const { skus, ...data } = item;
  await prisma.product.upsert({
    where: { id: data.id },
    create: { ...data, sellerId: seller.id, skus: { create: skus.map(([code, priceCents, stock]) => ({ code, priceCents, stock })) } },
    update: { ...data, sellerId: seller.id, active: true }
  });
  for (const [code, priceCents, stock] of skus) {
    await prisma.sKU.upsert({
      where: { code },
      create: { productId: data.id, code, priceCents, stock },
      update: { productId: data.id, priceCents, stock }
    });
  }
}
await prisma.promotion.upsert({
  where: { code: 'WELCOME10' },
  create: { code: 'WELCOME10', percentOff: 10 },
  update: { percentOff: 10, active: true }
});
console.log(`Seeded ${users.length} demo accounts, ${catalog.length} products and WELCOME10 promotion. Password: MarketSphere123!`);
await prisma.$disconnect();
