import { Component, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SaleService } from '../../../core/services/sale.service';
import { CustomerService } from '../../../core/services/customer.service';
import { ProductService } from '../../../core/services/product.service';
import { Customer } from '../../../core/models/customer.model';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-sale-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './sale-form.html',
  styleUrl: './sale-form.scss'
})
export class SaleForm implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly saleService = inject(SaleService);
  private readonly customerService = inject(CustomerService);
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly saleId = signal<string | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly customers = signal<Customer[]>([]);
  readonly products = signal<Product[]>([]);

  readonly form = this.formBuilder.group({
    customerId: ['', Validators.required],
    customerName: ['', Validators.required],
    branchId: ['', Validators.required],
    branchName: ['', Validators.required],
    items: this.formBuilder.array([this.createItem()])
  });

  get items(): FormArray {
    return this.form.get('items') as FormArray;
  }

  ngOnInit(): void {
    this.customerService.list().subscribe({
      next: (response) => this.customers.set(response.data ?? []),
      error: (err) => this.errorMessage.set(err.error?.message ?? 'Erro ao carregar os clientes.')
    });

    this.productService.list().subscribe({
      next: (response) => this.products.set(response.data ?? []),
      error: (err) => this.errorMessage.set(err.error?.message ?? 'Erro ao carregar os produtos.')
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return;
    }

    this.saleId.set(id);
    this.loading.set(true);

    this.saleService.getById(id).subscribe({
      next: (response) => {
        const sale = response.data;
        if (!sale) {
          return;
        }

        this.form.patchValue({
          customerId: sale.customerId,
          customerName: sale.customerName,
          branchId: sale.branchId,
          branchName: sale.branchName
        });

        this.items.clear();
        sale.items.forEach((item) =>
          this.items.push(
            this.createItem({
              productId: item.productId,
              productName: item.productName,
              quantity: item.quantity,
              unitPrice: item.unitPrice
            })
          )
        );

        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message ?? 'Erro ao carregar a venda.');
        this.loading.set(false);
      }
    });
  }

  createItem(value?: { productId: string; productName: string; quantity: number; unitPrice: number }) {
    return this.formBuilder.group({
      productId: [value?.productId ?? '', Validators.required],
      productName: [value?.productName ?? '', Validators.required],
      quantity: [value?.quantity ?? 1, [Validators.required, Validators.min(1), Validators.max(20)]],
      unitPrice: [value?.unitPrice ?? 0, [Validators.required, Validators.min(0.01)]]
    });
  }

  addItem(): void {
    this.items.push(this.createItem());
  }

  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }

  onCustomerSelected(customerId: string): void {
    const customer = this.customers().find((c) => c.id === customerId);
    this.form.patchValue({ customerName: customer?.name ?? '' });
  }

  onProductSelected(index: number, productId: string): void {
    const product = this.products().find((p) => p.id === productId);
    this.items.at(index).patchValue({
      productName: product?.name ?? '',
      unitPrice: product?.unitPrice ?? 0
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.loading.set(true);

    const value = this.form.getRawValue();
    const payload = {
      customerId: value.customerId!,
      customerName: value.customerName!,
      branchId: value.branchId!,
      branchName: value.branchName!,
      items: value.items!.map((item) => ({
        productId: item.productId!,
        productName: item.productName!,
        quantity: item.quantity!,
        unitPrice: item.unitPrice!
      }))
    };

    const id = this.saleId();
    const request = id ? this.saleService.update(id, payload) : this.saleService.create(payload);

    request.subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/sales']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.error?.message ?? 'Erro ao salvar a venda.');
      }
    });
  }
}
