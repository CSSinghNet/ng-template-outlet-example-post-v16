import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { TableComponent } from './shared/table.component';

@Component({
  selector: 'app-home',
  standalone: true,
  // Notice we only import what we actually use
  imports: [TableComponent, CurrencyPipe], 
  template: `
    <h2>Default Table</h2>
    <app-table [data]="employees()" />

    <hr />

    <h2>Custom Headers Only</h2>
    <app-table [data]="employees()">
      <ng-template #headers>
        <th>First Name</th>
        <th>Last Name</th>
      </ng-template>
    </app-table>

    <hr />

    <h2>Highly Configured Inventory</h2>
    <app-table [data]="inventory()">
      <ng-template #headers>
        <th>Item</th>
        <th>Price</th>
        <th>Status</th>
        <th>Actions</th>
      </ng-template>
      
      <ng-template #rows let-row>
        <td>{{ row.name }}</td>
        <td>{{ row.price | currency: row.currency }}</td>
        <td>
          <!-- Modern Control Flow -->
          @if (row.inStock > 0) {
            <button (click)="purchaseItem(row.plu)">Buy now</button>
          } @else {
            <span class="out-of-stock">Out of Stock</span>
          }
        </td>
        <td>
          <button (click)="deleteItem(row.plu)">Delete</button>
        </td>
      </ng-template>
    </app-table>
  `,
})
export class HomeComponent {
  // Using Signals for better change detection performance
  employees = signal([
    { firstName: 'Employee', lastName: 'One' },
    { firstName: 'Employee', lastName: 'Two' },
    { firstName: 'Employee', lastName: 'Three' },
    { firstName: 'Employee', lastName: 'Four' },
    { firstName: 'Employee', lastName: 'Five' },
  ]);

  inventory = signal([
    { plu: 110, supplier: 'X Corp', name: 'Table extender', inStock: 500, price: 50, currency: 'GBP' },
    { plu: 120, supplier: 'X Corp', name: 'Heated toilet seat', inStock: 0, price: 80, currency: 'GBP' },
    { plu: 155, supplier: 'Y Corp', name: 'Really good pencil', inStock: 1, price: 8000, currency: 'AUD' },
  ]);

  purchaseItem(plu: number) {
    console.info('Handle purchase for PLU:', plu);
  }

  deleteItem(id: number) {
    console.warn('Delete item ID:', id);
  }
}
