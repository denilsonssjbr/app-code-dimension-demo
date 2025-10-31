import {Component, computed, inject, ViewChild} from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatInputModule} from '@angular/material/input';
import {MatSort, MatSortModule, Sort} from '@angular/material/sort';
import {LiveAnnouncer} from '@angular/cdk/a11y';

export interface Task {
  id: number;
  name: string;
  startDate: Date;
  endDate: Date;
  isCompleted: boolean;
}

const ELEMENT_DATA: Task[] = [
  { id: 1, startDate: new Date(), endDate: new Date(), name: "Joe Doe", isCompleted: false },
  { id: 2, startDate: new Date(), endDate: new Date(), name: "Jane Doe", isCompleted: false },
  { id: 3, startDate: new Date(), endDate: new Date(), name: "Jolyne Kujoh", isCompleted: false },
  { id: 4, startDate: new Date(), endDate: new Date(), name: "Joseph Joestar", isCompleted: false },
  { id: 5, startDate: new Date(), endDate: new Date(), name: "Johnatan Joestar", isCompleted: false }
];

export interface CollumnDef {
  label: string;
  header: string;
  type: 'object' | 'date' | 'text' | 'number' | 'boolean';
}

@Component({
  selector: 'app-task-list',
  imports: [
    MatTableModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatInputModule,
    MatSortModule
  ],
  templateUrl: './task-list.page.html',
  styleUrl: './task-list.page.scss'
})
export class TaskListPage {
  private _liveAnnouncer = inject(LiveAnnouncer);
  protected displayedColumns: string[] = ['id', 'name', 'startDate', 'endDate', 'isCompleted'];
  protected len = ELEMENT_DATA.length;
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
      label: 'Start Date',
      header: 'startDate',
      type: 'date',
    },
    {
      label: 'End Date',
      header: 'endDate',
      type: 'date',
    },
    {
      label: 'Status',
      header: 'isCompleted',
      type: 'boolean',
    }
  ];
  protected dataSource: MatTableDataSource<Task>;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this.dataSource = new MatTableDataSource<Task>(ELEMENT_DATA);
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

  protected asTask(task: unknown) {
    return task as Task;
  }

  protected toDate(input: string): Date {
    return new Date(input);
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
