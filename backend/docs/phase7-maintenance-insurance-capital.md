# Phase 7: Maintenance, Insurance, Capital Additions and Movements

## Maintenance

`POST /api/maintenance` opens a service record only for an `IN_SERVICE` asset and moves it to `UNDER_MAINTENANCE` in the same transaction. The Works Inspection Officer records service date, description, parts and OpEx. These records always set `isCapitalAddition=false` and never alter asset cost or NBV. `POST /api/maintenance/:id/complete` closes an open record and returns its asset to `IN_SERVICE`. `GET /api/maintenance` supports asset/status filters and pagination; `GET /api/maintenance/:id` returns details.

## Insurance

Works Inspection Officers and Bursary Asset Accountants create and update policies at `/api/insurance`, matching UC-11 in UAMS System Design Document v1.0. Policy number is unique; date ranges are validated. Listing supports `active`, `expired` and `upcoming` (expiry within 30 days) filters, asset filtering and pagination. The application does not connect to an insurer or external Works maintenance system.

## Invoice reconciliation (UC-14)

Invoice reconciliation is not implemented. There is no manual reconciliation API route or service, no invoice/reconciliation record model or status, and no workflow that matches supplier invoice lines and amounts against purchase orders, SRVs, receipts, or asset records. `SRVVoucher.invoiceNumber` is only a text reference; it is not reconciled or validated. The `invoice.reconcile` role permission and the front-end placeholder do not provide reconciliation functionality.

To support UC-14, define the invoice data and manual intake/update workflow, matching rules against purchase order and SRV line items/receipt quantities and values, discrepancy states and resolution/audit behavior, then implement and test the API and user interface. A Bursary FMIS adapter and exchange contract are a separate external integration required by section 10; neither exists today. No FMIS integration is implied by this implementation.

## Capital additions

Only the Bursar may flag an addition using `POST /api/capital-additions`. A different Bursar must approve it using `POST /api/capital-additions/:id/approve`; approval is explicit in the existing model and increments the asset NBV. `GET /api/capital-additions` exposes paginated financial history. Routine maintenance cannot be marked as capital expenditure. Approved addition date and amount feed the Phase 8 prospective depreciation calculation. The model does not store an additional supporting-document reference.

## Movements and unserviceable reports

Works Inspection Officers record movement with `POST /api/assets/:id/movements`; immutable transfer history is available at `GET /api/assets/:id/movements`. The asset's current department/location updates atomically with its transfer. A Departmental Custodian may report an in-service asset unserviceable at `POST /api/assets/:id/report-unserviceable`, which records the state transition for later survey.

All writes reuse the Phase 4 audit chain and existing models. No migration was required for Phase 7.

## Asset and SRV lookup permissions

Section 9 grants asset lookup to all roles. The System Administrator therefore has `assets.read`, which is read-only and does not grant operational asset writes. SRV voucher records have a narrower `srv.read` permission: Store Officers need their intake workflow, the Bursary Asset Accountant needs voucher context for UC-14, and Internal Auditors have review access. The SRV list and detail routes require both `assets.read` and `srv.read`; System Administrators and roles without those operational/review needs cannot read SRV records.
