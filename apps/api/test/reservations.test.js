import test from 'node:test';
import assert from 'node:assert/strict';
import { consumeOrderReservations, releaseOrderReservations } from '../src/reservations.js';
function fakeDb() {
 const state={rows:[{id:'r1',skuId:'s1',quantity:2,status:'ACTIVE'}],stock:10,reserved:2,movements:[]};
 const tx={stockReservation:{findMany:async()=>state.rows.filter(x=>x.status==='ACTIVE'),updateMany:async({where,data})=>{const x=state.rows.find(r=>r.id===where.id&&r.status===where.status);if(!x)return{count:0};Object.assign(x,data);return{count:1}}},sKU:{updateMany:async({where,data})=>{if(state.reserved<where.reserved.gte)return{count:0};state.reserved-=data.reserved?.decrement||0;state.stock+=data.stock?.increment||0;return{count:1}}},stockMovement:{create:async({data})=>state.movements.push(data)}};
 return {state,tx,$transaction:fn=>fn(tx)};
}
test('expiry releases and restores stock',async()=>{const db=fakeDb();assert.deepEqual(await releaseOrderReservations('o1','EXPIRED',db),{released:1});assert.equal(db.state.stock,12);assert.equal(db.state.reserved,0)});
test('release is idempotent',async()=>{const db=fakeDb();await releaseOrderReservations('o1','EXPIRED',db);await releaseOrderReservations('o1','EXPIRED',db);assert.equal(db.state.stock,12);assert.equal(db.state.movements.length,1)});
test('payment consumes without restoring stock',async()=>{const db=fakeDb();assert.deepEqual(await consumeOrderReservations(db.tx,'o1'),{consumed:1});assert.equal(db.state.stock,10);assert.equal(db.state.reserved,0)});
