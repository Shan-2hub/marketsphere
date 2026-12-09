import 'dotenv/config';
import { Worker } from 'bullmq';
import Redis from 'ioredis';
import { releaseOrderReservations } from './reservations.js';
const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', { maxRetriesPerRequest: null });
const worker = new Worker('marketplace-jobs', async job => {
  if (job.name === 'expire-reservation') {
    const result = await releaseOrderReservations(job.data.orderId, 'RESERVATION_EXPIRED');
    console.log(JSON.stringify({ event: 'reservation-expiry-checked', orderId: job.data.orderId, ...result })); return result;
  }
  console.log(JSON.stringify({ event: 'processed', jobId: job.id, name: job.name }));
}, { connection });
worker.on('failed', (job, error) => console.error(JSON.stringify({ event: 'failed', jobId: job?.id, error: error.message })));
process.on('SIGTERM', async () => { await worker.close(); await connection.quit(); });
