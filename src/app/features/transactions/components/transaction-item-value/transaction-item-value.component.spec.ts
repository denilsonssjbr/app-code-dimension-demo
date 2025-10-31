import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionItemValueComponent } from './transaction-item-value.component';

describe('TransactionItemValueComponent', () => {
  let component: TransactionItemValueComponent;
  let fixture: ComponentFixture<TransactionItemValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionItemValueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransactionItemValueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
