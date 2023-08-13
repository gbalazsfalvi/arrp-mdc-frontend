import { Component, OnInit } from '@angular/core';
import { GetMoneyStatsRequest, GetOnlineStatsRequest, GetUserStatsRequest, TotalStatRequest, TotalStatResponse } from 'src/app/shared/openapi';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { UserService } from 'src/app/shared/service/user/user.service';

@Component({
  selector: 'app-stat-base',
  templateUrl: './stat-base.component.html',
  styleUrls: ['./stat-base.component.scss']
})
export class StatBaseComponent implements OnInit {
  breadcrumbItemList: { name: string; path: string; translate: boolean; }[];
  moneyStats = {};
  bankStats = {};
  onlineStats = {};
  userStats = {};
  totalResponse: TotalStatResponse;
  constructor(
    private userService: UserService,
    private loader: LoaderService
  ) { }

  ngOnInit(): void {
    this.breadcrumbItemList = [
      { name: 'Statisztikák', path: '/statistics', translate: true },
    ];
    const request: TotalStatRequest = {};
    this.userService.getTotalStats(request).subscribe((resp) => {
      this.totalResponse = resp;
      const request2: GetMoneyStatsRequest = { count: 7 };
      this.userService.getMoneyStats(request2).subscribe((resp2) => {
        this.moneyStats = resp2.moneyList.reverse();
        this.bankStats = resp2.bankList.reverse();
        const request3: GetOnlineStatsRequest = { count: 7 };
        this.userService.getOnlineStats(request3).subscribe((resp3) => {
          this.onlineStats = resp3.data.reverse();
          const request4: GetUserStatsRequest = { count: 7 };
          this.userService.getUserStats(request4).subscribe((resp4) => {
            this.userStats = resp4.data.reverse();
          });
        });
      });
    });

  }
  numberWithCommas(x) {
    x = x?.toString();
    var pattern = /(-?\d+)(\d{3})/;
    while (pattern.test(x))
      x = x.replace(pattern, "$1,$2");
    return x;
  }
  refreshServer() {
    const request: TotalStatRequest = {};
    this.loader.load(true);
    this.userService.getTotalStats(request).subscribe((resp) => {
      this.totalResponse = resp;
      console.log(this.totalResponse);
      this.loader.load(false);
    });
  }


}
