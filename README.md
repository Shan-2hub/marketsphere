# MarketSphere
Multi-vendor commerce assessment project using Next.js, Express, FastAPI, PostgreSQL, Redis and BullMQ.

## Quick start
1. Copy `.env.example` to `.env` and replace JWT and webhook secrets.
2. Run `docker compose up --build -d`.
3. Storefront: http://localhost:3002
4. API health: http://localhost:4002/api/v1/health
5. Recommendation docs: http://localhost:8002/docs
6. Seed users/data: `docker compose exec api npm run seed`.

Demo users: admin@marketsphere.local, seller@marketsphere.local, customer@marketsphere.local, warehouse@marketsphere.local, support@marketsphere.local. Demo password: `MarketSphere123!` (synthetic data only).

## Tests
`docker compose exec api npm test`
`docker compose exec recommendations pytest -q`

## Boundaries
Payment/refund events are HMAC-signed sandbox simulations, not production payment integrations. Before production, configure provider adapters for payment/shipping/email/object storage, production secrets, HTTPS, private database access, backups, monitoring, migrations, load/concurrency tests and end-to-end browser testing. See `docs/ASSESSMENT-MATRIX.md`.
