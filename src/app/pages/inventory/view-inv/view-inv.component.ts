import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Inventory } from 'src/app/shared/service/inventory/inventory.model';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { UserData } from '../../home/home.component';

@Component({
  selector: 'app-view-inv',
  templateUrl: './view-inv.component.html',
  styleUrls: ['./view-inv.component.scss']
})
export class ViewInvComponent implements OnInit {
  unbanTitle = 'Unban';
  displayedColumns = ['name', 'count', 'actions'];
  dataSource: MatTableDataSource<UserData>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  currentNumber: any;
  allNumber: any;
  allPlayers: any;
  allPlayersList: any;
  
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Inventory,
    private notify: NotificationService
    
  ) {
    const users = [];
    this.dataSource = new MatTableDataSource(users);

  }

  ngOnInit(): void {
    this.allPlayersList = JSON.parse(this.data.data)
    this.dataSource.data = this.allPlayersList;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.sort.active = 'id'
    this.dataSource.sort = this.sort;
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  copyMessage(val: string) {
    const selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = val;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
    this.notify.successMessage("Sikeresen vágólapra másolva");
  }
}
