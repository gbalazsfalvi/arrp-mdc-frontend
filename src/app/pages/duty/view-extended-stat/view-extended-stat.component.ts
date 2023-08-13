import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Inventory } from 'src/app/shared/service/inventory/inventory.model';
import { UserData } from '../../home/home.component';

@Component({
  selector: 'app-view-extended-stat',
  templateUrl: './view-extended-stat.component.html',
  styleUrls: ['./view-extended-stat.component.scss']
})
export class ViewExtendedStatComponent implements OnInit {
  unbanTitle = 'Unban';
  displayedColumns = ['name', 'count'];
  dataSource: MatTableDataSource<UserData>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  currentNumber: any;
  allNumber: any;
  allPlayers: any;
  allPlayersList: any;
  constructor(@Inject(MAT_DIALOG_DATA) public data: Inventory,) {
    const users = [];
    this.dataSource = new MatTableDataSource(users);
   }

   ngOnInit(): void {
    this.allPlayersList = this.data
    this.dataSource.data = this.allPlayersList;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.sort.active = 'name'
    this.dataSource.sort = this.sort;
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

}
