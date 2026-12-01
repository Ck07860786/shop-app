export interface Cashbook {
  id: number;
  type: "CREDIT" | "DEBIT";
  amount: string;
  category: string;
  paymentMode: "CASH" | "UPI" | "BANK" | "CARD";
  description: string | null;
  transactionDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CashbookResponse {
  success: boolean;
  data: {
    entries: Cashbook[];
  };
}
