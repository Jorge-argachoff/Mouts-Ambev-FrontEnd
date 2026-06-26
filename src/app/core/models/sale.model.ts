export interface SaleItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discountPercentage: number;
  totalAmount: number;
  isCancelled: boolean;
}

export interface Sale {
  id: string;
  saleNumber: string;
  saleDate: string;
  customerId: string;
  customerName: string;
  branchId: string;
  branchName: string;
  totalAmount: number;
  isCancelled: boolean;
  createdAt: string;
  updatedAt?: string;
  items: SaleItem[];
}

export interface SaleItemRequest {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateSaleRequest {
  customerId: string;
  customerName: string;
  branchId: string;
  branchName: string;
  saleDate?: string;
  items: SaleItemRequest[];
}

export interface UpdateSaleRequest {
  customerId: string;
  customerName: string;
  branchId: string;
  branchName: string;
  items: SaleItemRequest[];
}

export interface ListSalesParams {
  page?: number;
  size?: number;
  order?: string;
  customerId?: string;
  branchId?: string;
  isCancelled?: boolean;
}
