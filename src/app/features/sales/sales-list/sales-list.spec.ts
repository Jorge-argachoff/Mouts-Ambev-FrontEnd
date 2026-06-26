import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { SalesList } from './sales-list';

describe('SalesList', () => {
  let component: SalesList;
  let fixture: ComponentFixture<SalesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesList],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SalesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
