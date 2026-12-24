export type OrderStage = 'received' | 'matching' | 'offer_ready' | 'invoice_issued';

export type PaymentStatus = 'unpaid' | 'paid';

export type ItemStatus = 'matched' | 'pending';

export type Currency = 'RUB';

interface BaseOrderItem {
  id: number;
  clientName: string;
  quantity: number;
  unit: string;
}

export interface MatchedOrderItem extends BaseOrderItem {
  status: 'matched';
  supplierName: string;
  supplierSku: string;
  unitPriceKopecks: number;
  lineTotalKopecks: number;
  shippingEta: string;
}

export interface PendingOrderItem extends BaseOrderItem {
  status: 'pending';
  supplierName: null;
  supplierSku: null;
  unitPriceKopecks: null;
  lineTotalKopecks: null;
  shippingEta: null;
}

export type OrderItem = MatchedOrderItem | PendingOrderItem;

export interface PayerDetails {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface Invoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderSource {
  number: string;
  paymentStatus: PaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: Currency;
  totalKopecks: number;
  payer: PayerDetails;
  invoice: Invoice;
  items: OrderItem[];
  processingNote: string;
}

export interface Order extends OrderSource {
  stage: OrderStage;
  invoiceAvailability: InvoiceAvailability;
}

export type DemoScenarioId = 'received' | 'matching' | 'offer_ready' | 'invoice_issued' | 'paid';

export type InvoiceAvailability = 'available' | 'not_issued' | 'demo_unavailable';

export interface DemoScenarioOption {
  id: DemoScenarioId;
  label: string;
}

export type StageStatus = 'completed' | 'current' | 'upcoming';
