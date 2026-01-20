
export type TransactionType = 'income' | 'expense' | 'transfer';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  account: string;
  toAccount?: string;
  amount: number;
  convertedAmount?: number;
  conversionRate?: number;
  description: string;
  date: string;
}

export interface Investment {
  id: string;
  name: string;
  type: string;
  amount: number;
  currentValue: number;
  monthlyProfit?: number;
  duration?: number;
  account: string;
  date: string;
  description: string;
  status: 'active' | 'completed';
}

export interface ProfitRecord {
  id: string;
  investmentId: string;
  transactionId?: string;
  amount: number;
  account: string;
  date: string;
}

export interface Loan {
  id: string;
  person: string;
  amount: number;
  repaid: number;
  account: string;
  date: string;
  description: string;
  status: 'active' | 'cleared';
  type: 'given' | 'taken';
}

export interface BusinessPayment {
  id: string;
  amount: number;
  date: string;
  account: string;
}

export interface BusinessOrder {
  id: string;
  clientName: string;
  contactNumber: string;
  serviceType: 'attestation' | 'appointment' | 'other';
  totalAmount: number;
  paidByClient: number;
  partnerCost: number;
  paidToPartner: number;
  status: 'pending' | 'in-progress' | 'completed';
  date: string;
  deliveryDate: string;
  description: string;
  payments?: BusinessPayment[];
  partnerPayments?: BusinessPayment[];
}

export interface CommitteeMember {
  id: string;
  name: string;
  phone?: string;
  isSelf?: boolean;
  monthsPaid: number[]; 
}

export interface CommitteeDisbursement {
  id: string;
  memberId: string;
  monthIndex: number; // Linked to the timeline index
  amount: number;
  account: string;
  date: string;
  description: string;
}

export interface FinanceData {
  transactions: Transaction[];
  loans: Loan[];
  investments: Investment[];
  profits: ProfitRecord[];
  businessOrders: BusinessOrder[];
  committee: {
    members: CommitteeMember[];
    disbursements: CommitteeDisbursement[];
    monthlyAmount: number;
    totalSlots: number;
    startMonth: number;
    startYear: number;
  };
  accounts: Record<string, number>;
  settings: {
    currentMonth: number;
    currentYear: number;
    initialSetup: boolean;
    showAmounts: boolean;
    baseCurrency: string;
    usdExchangeRate?: number;
  };
}
