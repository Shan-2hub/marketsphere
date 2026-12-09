# Architecture
- Next.js renders the storefront and account experiences.
- Express owns identity, role enforcement, catalog, carts, checkout, inventory, orders and sandbox webhook state changes.
- PostgreSQL is the authoritative commerce store; Redis/BullMQ executes delayed reservation expiry.
- FastAPI supplies deterministic pricing, feed normalization and explainable recommendation decisions.
- API responses include X-Request-ID. Secrets are injected through environment variables.
- Seed data and provider callbacks are synthetic/sandbox only.
