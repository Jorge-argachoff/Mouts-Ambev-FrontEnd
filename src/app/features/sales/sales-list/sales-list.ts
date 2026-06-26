import { Component, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SaleService } from '../../../core/services/sale.service';
import { AuthService } from '../../../core/services/auth.service';
import { Sale } from '../../../core/models/sale.model';

@Component({
  selector: 'app-sales-list',
  imports: [RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './sales-list.html',
  styleUrl: './sales-list.scss'
})
export class SalesList implements OnInit {
  readonly sales = signal<Sale[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly currentPage = signal(1);
  readonly totalPages = signal(1);

  constructor(
    private readonly saleService: SaleService,
    private readonly router: Router,
    readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.load(1);
  }

  load(page: number): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.saleService.list({ page, size: 10, order: 'saleDate desc' }).subscribe({
      next: (response) => {
        this.sales.set(response.data ?? []);
        this.currentPage.set(response.currentPage);
        this.totalPages.set(response.totalPages);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message ?? 'Erro ao carregar as vendas.');
        this.loading.set(false);
      }
    });
  }

  cancelSale(sale: Sale): void {
    if (!confirm(`Cancelar a venda ${sale.saleNumber}?`)) {
      return;
    }

    this.saleService.cancelSale(sale.id).subscribe({
      next: () => this.load(this.currentPage()),
      error: (err) => this.errorMessage.set(err.error?.message ?? 'Erro ao cancelar a venda.')
    });
  }

  delete(sale: Sale): void {
    if (!confirm(`Excluir a venda ${sale.saleNumber}? Essa ação não pode ser desfeita.`)) {
      return;
    }

    this.saleService.delete(sale.id).subscribe({
      next: () => this.load(this.currentPage()),
      error: (err) => this.errorMessage.set(err.error?.message ?? 'Erro ao excluir a venda.')
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
