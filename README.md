# MarketSphere

Multi-vendor commerce assessment project using Next.js, Express, FastAPI, PostgreSQL, Redis and BullMQ.

## Quick start
1. Copy `.env.example` to `.env` and replace secrets.
2. Run `docker compose up --build -d`.
3. Storefront: http://localhost:3002
4. API health: http://localhost:4002/api/v1/health
5. Recommendation API: http://localhost:8002/docs

## Tests
- `docker compose exec api npm test`
- `docker compose exec recommendations pytest -q`

Synthetic demo data only. Payment and refund webhooks are sandbox simulations, not real payment integrations. Configure production secrets, HTTPS, backups, monitoring, migration review, and integration/e2e tests before deployment. See `docs/ASSESSMENT-MATRIX.md` for honest assessment status.