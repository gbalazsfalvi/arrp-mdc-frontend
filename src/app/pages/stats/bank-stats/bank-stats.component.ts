import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MoneyCountDTO } from 'src/app/shared/openapi';
import { ChartSeries, ChartDatas } from '../../duty/statistics/statistics.component';
import * as shape from 'd3-shape';

@Component({
  selector: 'app-bank-stats',
  templateUrl: './bank-stats.component.html',
  styleUrls: ['./bank-stats.component.scss']
})
export class BankStatsComponent implements OnInit, OnChanges {
  @Input() moneyStats: MoneyCountDTO[] = [];
  @Input() bankStats: MoneyCountDTO[] = [];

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
  yAxisLabel: string = 'Pénz';
  timeline: boolean = true;
  curve = shape.curveCardinal.tension(1.0);
  minValue = 0
  maxValue = 500000000
  colorScheme = {
    domain: ['#5AA454', '#E44D25', '#CFC0BB', '#7aa3e5', '#a8385d', '#aae3f5']
  };
  constructor() { }


  ngOnInit(): void {
    console.log(this.moneyStats);
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.moneyStats);
    const chartData1: ChartDatas[] = [];
    const chartData2: ChartDatas[] = [];

    this.bankStats.forEach(m => chartData2.push({ name: m.dateName, value: m.amount }));
    let findMin = chartData2[0].value;
    let findMax = 0

    chartData2.forEach((c) => {
      if (c.value < findMin) {
        findMin = c.value;
      }
      if (c.value > findMax) {
        findMax = c.value;
      }
    });
    this.maxValue = findMax + 20000000;
    this.minValue = findMin - 20000000;
    this.bankStats.forEach(m => chartData2.push({ name: m.dateName, value: m.amount }));
    this.multi = [
      /* {
        name: "Készpénz mozgás",
        series: chartData1
      }, */
      {
        name: "Bank mozgás",
        series: chartData2
      },
    ]
  }

}



