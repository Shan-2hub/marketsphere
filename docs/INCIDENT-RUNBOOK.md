# Incident Simulation Runbook
## Overselling
Pause checkout for affected SKUs. Compare SKU stock/reserved values with ACTIVE reservations and stock movements. Reconcile only through a transaction with ledger evidence. Verify that concurrent checkouts cannot make stock negative.

## Payment/order mismatch
Verify the provider signature using raw request bytes. Compare amount, order total, provider payment ID and unique event ID. Replay only after idempotency and state have been reconciled.

## Stale stock
Inspect expired ACTIVE reservations and failed queue jobs. Retry expiry worker idempotently and compare ledger with SKU quantities.

## Duplicate refund
Check unique return ID, provider refund ID and webhook event ID. Never issue a second real refund without provider reconciliation.

Record timeline, impact, root cause, recovery, verification and preventive actions.
