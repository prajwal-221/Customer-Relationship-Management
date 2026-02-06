# CRM Playwright Automation Files

## Configuration
- `playwright.config.ts`: Playwright project configuration for API/UI/E2E runs.
- `.env.development`: Environment variables used by the test suite.
- `auth-state.json`: Saved browser storage state for authenticated UI tests.
- `global-setup.ts`: Performs UI login and writes `auth-state.json`.

## Fixtures
- `core/fixtures/api.fixture.ts`: API fixtures with authenticated CRM client.
- `core/fixtures/ui.fixture.ts`: UI fixtures with auth state and POMs.
- `core/fixtures/base.fixture.ts`: Combined UI + API fixtures for E2E.

## Utils
- `core/utils/auth.ts`: CRM API sign-in helper.
- `core/utils/crm-api-client.ts`: CRM API wrapper for CRUD actions.
- `core/utils/crm-calculations.ts`: Invoice/quote total helpers.
- `core/utils/assertions.ts`: API response assertions.
- `core/utils/env-loader.ts`: Environment loader for Playwright config.
- `core/utils/logger.ts`: Basic logger used by assertions.
- `core/utils/availability.ts`: Reachability checks for API/UI.

## Models
- `core/models/shared/crm-client.model.ts`: Client domain model.
- `core/models/shared/crm-invoice.model.ts`: Invoice domain model.
- `core/models/shared/crm-payment.model.ts`: Payment domain model.
- `core/models/shared/crm-quote.model.ts`: Quote domain model.
- `core/models/api/crm-api-response.model.ts`: API response envelope.
- `core/models/api/crm-auth.model.ts`: Auth payload/response model.
- `core/models/api/crm-client.model.ts`: Client API request/response model.
- `core/models/api/crm-invoice.model.ts`: Invoice API request/response model.
- `core/models/api/crm-payment.model.ts`: Payment API request/response model.
- `core/models/api/crm-quote.model.ts`: Quote API request/response model.
- `core/models/ui/customer-table.model.ui.ts`: Customer table UI model.
- `core/models/ui/invoice-table.model.ui.ts`: Invoice UI model.
- `core/models/ui/quote-table.model.ui.ts`: Quote UI model.

## Builders
- `core/builders/crm-client.builder.ts`: Client test data builder.
- `core/builders/crm-invoice.builder.ts`: Invoice test data builder.
- `core/builders/crm-payment.builder.ts`: Payment test data builder.
- `core/builders/crm-quote.builder.ts`: Quote test data builder.

## Constants
- `core/constants/crm.constants.ts`: CRM status constants.

## Page Objects
- `core/pages/base/PomPages.ts`: POM registry.
- `core/pages/auth/LoginPage.ts`: Login screen.
- `core/pages/dashboard/DashboardPage.ts`: Dashboard screen.
- `core/pages/customer/CustomerListPage.ts`: Customer list.
- `core/pages/customer/CustomerFormPage.ts`: Customer create form.
- `core/pages/invoice/InvoiceListPage.ts`: Invoice list.
- `core/pages/invoice/InvoiceFormPage.ts`: Invoice create form.
- `core/pages/invoice/InvoicePaymentPage.ts`: Record payment form.
- `core/pages/quote/QuoteListPage.ts`: Quote list.
- `core/pages/quote/QuoteFormPage.ts`: Quote create form.
- `core/pages/quote/QuoteReadPage.ts`: Quote read page.

## Tests
- `tests/api/auth.spec.ts`: Auth API token check.
- `tests/api/client.spec.ts`: Client API create check.
- `tests/api/invoice.spec.ts`: Invoice API create check.
- `tests/api/quote.spec.ts`: Quote API create check.
- `tests/api/payment.spec.ts`: Payment API behavior check.
- `tests/api/invoice/payment-workflow.spec.ts`: Invoice payment workflow.
- `tests/ui/auth/login.spec.ts`: Authenticated UI access check.
- `tests/ui/customer/customer-crud.spec.ts`: Customer UI CRUD flow.
- `tests/ui/invoice/invoice-crud.spec.ts`: Invoice UI create + payment.
- `tests/ui/quote/quote-to-invoice.spec.ts`: Quote UI conversion flow.
- `tests/e2e/client-quote-invoice-flow.spec.ts`: Client → quote → convert.
- `tests/e2e/invoice-payment-flow.spec.ts`: Invoice payment E2E.
