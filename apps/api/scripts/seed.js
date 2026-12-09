import 'dotenv/config';import bcrypt from 'bcryptjs';import {prisma} from '../src/db.js';
const users=[['admin@marketsphere.local','Marketplace Admin','ADMIN'],['seller@marketsphere.local','Demo Seller','SELLER'],['customer@marketsphere.local','Demo Customer','CUSTOMER'],['warehouse@marketsphere.local','Warehouse Operator','WAREHOUSE'],['support@marketsphere.local','Support Agent','SUPPORT']];
const passwordHash=await bcrypt.hash('MarketSphere123!',12);for(const [email,name,role] of users)await prisma.user.upsert({where:{email},create:{email,name,role,passwordHash},update:{name,role,passwordHash}});
const u=await prisma.user.findUnique({where:{email:'seller@marketsphere.local'}});const s=await prisma.seller.upsert({where:{userId:u.id},create:{userId:u.id,storeName:'Demo Store',status:'APPROVED'},update:{storeName:'Demo Store',status:'APPROVED'}});
const p=await prisma.product.upsert({where:{id:'demo-backpack'},create:{id:'demo-backpack',sellerId:s.id,name:'Everyday Backpack',description:'Versatile everyday backpack with padded laptop storage.',category:'Accessories',skus:{create:{code:'BAG-001',priceCents:3999,stock:25}}},update:{name:'Everyday Backpack',active:true}});
await prisma.sKU.upsert({where:{code:'BAG-002'},create:{productId:p.id,code:'BAG-002',priceCents:4499,stock:10},update:{}});
await prisma.promotion.upsert({where:{code:'WELCOME10'},create:{code:'WELCOME10',percentOff:10},update:{percentOff:10,active:true}});
console.log('Seeded synthetic accounts and catalog. Shared demo password: MarketSphere123!');await prisma.$disconnect();
