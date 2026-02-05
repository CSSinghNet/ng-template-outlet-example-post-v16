import { Component, contentChild, input, TemplateRef } from '@angular/core';
import { CommonModule, CurrencyPipe, KeyValuePipe, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [NgTemplateOutlet, KeyValuePipe],
  template: `<table>
      <thead>
        <tr>
          @if (headerTemplate(); as headerTpl) {
            <ng-container
              [ngTemplateOutlet]="headerTpl"
              [ngTemplateOutletContext]="{ $implicit: data() }"
            />
          } @else {
            <ng-container
              [ngTemplateOutlet]="defaultHeaderTemplate"
              [ngTemplateOutletContext]="{ $implicit: data() }"
            />
          }
        </tr>
      </thead>

      <tbody>
        @for (row of data(); track $index) {
          <tr>
            @if (rowTemplate(); as rowTpl) {
              <ng-container
                [ngTemplateOutlet]="rowTpl"
                [ngTemplateOutletContext]="{ $implicit: row }"
              />
            } @else {
              <ng-container
                [ngTemplateOutlet]="defaultRowTemplate"
                [ngTemplateOutletContext]="{ $implicit: row }"
              />
            }
          </tr>
        }
      </tbody>
    </table>

    <!-- Default templates -->
    <ng-template #defaultHeaderTemplate let-data>
      @for (header of data[0] | keyvalue; track header.key) {
        <th>{{ header.key }}</th>
      }
    </ng-template>

    <ng-template #defaultRowTemplate let-row>
      @for (item of row | keyvalue; track item.key) {
        <td>{{ item.value }}</td>
      }
    </ng-template> `,
  styles: [
    `
      ::ng-deep table {
        width: 100%;
        margin: 2rem 0;
        border-collapse: collapse;
        font-family: sans-serif;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.15);

        thead {
          tr {
            background-color: #8d8788;
            color: #ffffff;
            text-align: left;
          }
        }

        tbody tr:hover {
          background-color: #f6f6f6;
        }

        th,
        td {
          padding: 1rem;
        }
      }
    `,
  ],
})
export class TableComponent {
  // Use signal-based inputs
  data = input.required<any[]>();

  // Use signal-based content queries to grab the custom templates
  headerTemplate = contentChild<TemplateRef<any>>('headers');
  rowTemplate = contentChild<TemplateRef<any>>('rows');
}
