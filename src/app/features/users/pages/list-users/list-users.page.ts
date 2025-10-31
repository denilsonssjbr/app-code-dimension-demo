import {AfterViewInit, Component, inject, signal, ViewChild} from '@angular/core';
import {UserDto} from '~/core/models/interfaces/user';
import {users} from '~/core/models/mocks/user.mock';
import {
  MatCell,
  MatCellDef,
  MatHeaderCell,
  MatHeaderRow,
  MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource, MatTableModule
} from '@angular/material/table';
import {MatFormField, MatFormFieldModule} from '@angular/material/form-field';
import {MatInput, MatInputModule, MatLabel} from '@angular/material/input';
import {MatSort, MatSortHeader, MatSortModule, Sort} from '@angular/material/sort';
import {LiveAnnouncer} from '@angular/cdk/a11y';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatChip} from '@angular/material/chips';
import {NgStyle} from '@angular/common';

export interface CollumnDef {
  label: string;
  header: string;
  type: 'object' | 'date' | 'text' | 'number' | 'boolean';
}

@Component({
  selector: 'app-list-users',
  imports: [
    MatTableModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatInputModule,
    MatSortModule,
    MatCell,
    MatCellDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatChip,
    NgStyle,
  ],
  templateUrl: './list-users.page.html',
  styleUrl: './list-users.page.scss'
})
export class ListUsersPage implements AfterViewInit {
  private _liveAnnouncer = inject(LiveAnnouncer);
  protected dataSource: MatTableDataSource<UserDto>;
  @ViewChild(MatSort) sort!: MatSort;
  protected displayedColumns: string[] = ['id', 'name', 'username', 'createdAt', 'isActive'];
  protected columns: CollumnDef[] = [
    {
      label: 'ID',
      header: 'id',
      type: 'number',
    },
    {
      label: 'Name',
      header: 'name',
      type: 'text',
    },
    {
      label: 'Username',
      header: 'username',
      type: 'text',
    },
    {
      label: 'Created At',
      header: 'createdAt',
      type: 'date',
    },
    {
      label: 'Status',
      header: 'isActive',
      type: 'boolean',
    }
  ];

  constructor() {
    this.dataSource = new MatTableDataSource<UserDto>(users);
  }

  public ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  protected applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  announceSortChange(sortState: Sort) {
    // This example uses English messages. If your application supports
    // multiple language, you would internationalize these strings.
    // Furthermore, you can customize the message to add additional
    // details about the values being sorted.
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

}
