import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { MoneyCountDTO } from 'src/app/shared/openapi';
import * as shape from 'd3-shape';
import { ChartDatas, ChartSeries } from '../../duty/statistics/statistics.component';

@Component({
  selector: 'app-online-stats',
  templateUrl: './online-stats.component.html',
  styleUrls: ['./online-stats.component.scss']
})
export class OnlineStatsComponent implements OnInit {
  @Input() onlineStats: MoneyCountDTO[] = [];
  multi: ChartSeries[];
  view: any[] = [1200, 400];
  // options
  legend: boolean = true;
  showLabels: boolean = true;
  animations: boolean = true;
  xAxis: boolean = true;
  yAxis: boolean = true;
  showYAxisLabel: boolean = true;
  showXAxisLabel: boolean = true;
  xAxisLabel: string = 'Nap';
  yAxisLabel: string = 'Playerszám';
  timeline: boolean = true;
  curve = shape.curveCardinal.tension(0.3);
  minValue = 0
  maxValue = 500000000
  colorScheme = {
    domain: ['#7aa3e5', '#a8385d', '#aae3f5']
  };
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.onlineStats);
    const chartData1: ChartDatas[] = [];
    const chartData2: ChartDatas[] = [];

    this.onlineStats.forEach(m => chartData1.push({ name: m.dateName, value: m.amount }));
    let findMin = chartData1[0].value;
    let findMax = 0

    chartData1.forEach((c) => {
      if (c.value < findMin) {
        findMin = c.value;
      }
      if (c.value > findMax) {
        findMax = c.value;
      }
    });
    this.maxValue = findMax + 20;
    this.minValue = findMin - 20;
    this.onlineStats.forEach(m => chartData2.push({ name: m.dateName, value: m.amount }));
    this.multi = [
      {
        name: "Online felhasználók",
        series: chartData1
      },
      /*  {
         name: "Bank mozgás",
         series: chartData2
       }, */
    ]
  }

}
