import { Page } from '@playwright/test';
import { LoginPage } from '@/core/pages/auth/LoginPage';
import { DashboardPage } from '@/core/pages/dashboard/DashboardPage';
import { CustomerListPage } from '@/core/pages/customer/CustomerListPage';
import { CustomerFormPage } from '@/core/pages/customer/CustomerFormPage';
import { InvoiceListPage } from '@/core/pages/invoice/InvoiceListPage';
import { InvoiceFormPage } from '@/core/pages/invoice/InvoiceFormPage';
import { InvoicePaymentPage } from '@/core/pages/invoice/InvoicePaymentPage';
import { QuoteListPage } from '@/core/pages/quote/QuoteListPage';
import { QuoteFormPage } from '@/core/pages/quote/QuoteFormPage';
import { QuoteReadPage } from '@/core/pages/quote/QuoteReadPage';

export class PomPages {
  constructor(private readonly page: Page) {}

  private _loginPage?: LoginPage;
  get loginPage(): LoginPage {
    if (!this._loginPage) {
      this._loginPage = new LoginPage(this.page);
    }
    return this._loginPage;
  }

  private _dashboardPage?: DashboardPage;
  get dashboardPage(): DashboardPage {
    if (!this._dashboardPage) {
      this._dashboardPage = new DashboardPage(this.page);
    }
    return this._dashboardPage;
  }

  private _customerListPage?: CustomerListPage;
  get customerListPage(): CustomerListPage {
    if (!this._customerListPage) {
      this._customerListPage = new CustomerListPage(this.page);
    }
    return this._customerListPage;
  }

  private _customerFormPage?: CustomerFormPage;
  get customerFormPage(): CustomerFormPage {
    if (!this._customerFormPage) {
      this._customerFormPage = new CustomerFormPage(this.page);
    }
    return this._customerFormPage;
  }

  private _invoiceListPage?: InvoiceListPage;
  get invoiceListPage(): InvoiceListPage {
    if (!this._invoiceListPage) {
      this._invoiceListPage = new InvoiceListPage(this.page);
    }
    return this._invoiceListPage;
  }

  private _invoiceFormPage?: InvoiceFormPage;
  get invoiceFormPage(): InvoiceFormPage {
    if (!this._invoiceFormPage) {
      this._invoiceFormPage = new InvoiceFormPage(this.page);
    }
    return this._invoiceFormPage;
  }

  private _invoicePaymentPage?: InvoicePaymentPage;
  get invoicePaymentPage(): InvoicePaymentPage {
    if (!this._invoicePaymentPage) {
      this._invoicePaymentPage = new InvoicePaymentPage(this.page);
    }
    return this._invoicePaymentPage;
  }

  private _quoteListPage?: QuoteListPage;
  get quoteListPage(): QuoteListPage {
    if (!this._quoteListPage) {
      this._quoteListPage = new QuoteListPage(this.page);
    }
    return this._quoteListPage;
  }

  private _quoteFormPage?: QuoteFormPage;
  get quoteFormPage(): QuoteFormPage {
    if (!this._quoteFormPage) {
      this._quoteFormPage = new QuoteFormPage(this.page);
    }
    return this._quoteFormPage;
  }

  private _quoteReadPage?: QuoteReadPage;
  get quoteReadPage(): QuoteReadPage {
    if (!this._quoteReadPage) {
      this._quoteReadPage = new QuoteReadPage(this.page);
    }
    return this._quoteReadPage;
  }
}
