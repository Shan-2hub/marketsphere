# Assessment Evidence Matrix
| Assessment | Implemented baseline | Evidence still required |
|---|---|---|
| A01 Storefront | Responsive catalog, search, category filter, cart and orders | Browser screenshots and end-to-end test |
| A02 Commerce APIs | Auth, seller onboarding, seller approval, products, cart, checkout, orders, returns, reviews, promotions | Route-level integration and state-transition tests |
| A03 Data model | Prisma commerce schema, ledger, reservations, payments, refunds | Reviewed Prisma migration and ERD |
| A04 Security | JWT, RBAC, ownership checks, validation, Helmet, rate limiting | Negative authorization tests, secure upload controls |
| A05 Pricing/feeds | Commission, promotions, totals, bulk feed normalization | Import/export fixtures and load test |
| A06 Recommendations | History/category recommendations and popularity fallback | Persisted events and quality evaluation |
| A07 Inventory | Conditional stock updates, reservations, delayed expiry worker | PostgreSQL concurrency/overselling integration test |
| A08 Integrations | Signed sandbox payment/refund callbacks | Shipping, email and object-storage adapters |
| A09 Docker | Compose services, private network, persistent volumes and health checks | Clean build and data restore verification |
| A10 Git | Repository baseline and ownership file | Pull-request review and protected branch evidence |
| A11 CI/CD | Python, API and frontend CI jobs | Security scans, image publish, staging deploy/rollback |
| A12 Tests | Reservation unit tests and Python API tests | Full API integration and browser E2E coverage |
| A13 API docs | OpenAPI starter and Postman collection | Complete schemas and request/response examples |
| A14 Deployment | Containerized local environment | HTTPS, CDN, private DB, backups and monitoring |
| A15 Incident simulation | Runbook and health/request identifiers | Execute drills and write incident RCAs |

Never describe unexecuted tests/deployment/integrations as complete. Payment callbacks are simulations only.
