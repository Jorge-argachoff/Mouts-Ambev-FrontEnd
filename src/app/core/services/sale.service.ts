import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, PaginatedResponse } from '../models/api-response.model';
import {
  CreateSaleRequest,
  ListSalesParams,
  Sale,
  UpdateSaleRequest
} from '../models/sale.model';

interface CreateSaleResult {
  id: string;
  saleNumber: string;
  totalAmount: number;
}

@Injectable({ providedIn: 'root' })
export class SaleService {
  private readonly apiUrl = `${environment.apiUrl}/Sales`;

  constructor(private readonly http: HttpClient) {}

  list(params: ListSalesParams = {}): Observable<PaginatedResponse<Sale>> {
    let httpParams = new HttpParams();

    if (params.page) httpParams = httpParams.set('_page', params.page);
    if (params.size) httpParams = httpParams.set('_size', params.size);
    if (params.order) httpParams = httpParams.set('_order', params.order);
    if (params.customerId) httpParams = httpParams.set('customerId', params.customerId);
    if (params.branchId) httpParams = httpParams.set('branchId', params.branchId);
    if (params.isCancelled !== undefined) httpParams = httpParams.set('isCancelled', params.isCancelled);

    return this.http.get<PaginatedResponse<Sale>>(this.apiUrl, { params: httpParams });
  }

  getById(id: string): Observable<ApiResponse<Sale>> {
    return this.http.get<ApiResponse<Sale>>(`${this.apiUrl}/${id}`);
  }

  create(request: CreateSaleRequest): Observable<ApiResponse<CreateSaleResult>> {
    return this.http.post<ApiResponse<CreateSaleResult>>(this.apiUrl, request);
  }

  update(id: string, request: UpdateSaleRequest): Observable<ApiResponse<CreateSaleResult>> {
    return this.http.put<ApiResponse<CreateSaleResult>>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: string): Observable<ApiResponse> {
    return this.http.delete<ApiResponse>(`${this.apiUrl}/${id}`);
  }

  cancelSale(id: string): Observable<ApiResponse> {
    return this.http.patch<ApiResponse>(`${this.apiUrl}/${id}/cancel`, {});
  }

  cancelItem(saleId: string, itemId: string): Observable<ApiResponse> {
    return this.http.patch<ApiResponse>(`${this.apiUrl}/${saleId}/items/${itemId}/cancel`, {});
  }
}
