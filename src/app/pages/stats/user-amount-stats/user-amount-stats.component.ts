import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { MoneyCountDTO } from 'src/app/shared/openapi';
import { ChartSeries, ChartDatas } from '../../duty/statistics/statistics.component';
import * as shape from 'd3-shape';

@Component({
  selector: 'app-user-amount-stats',
  templateUrl: './user-amount-stats.component.html',
  styleUrls: ['./user-amount-stats.component.scss']
})
export class UserAmountStatsComponent implements OnInit {
  @Input() userStats: MoneyCountDTO[] = [];
  single;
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
  yAxisLabel: string = 'Regisztrált játékosok';
  timeline: boolean = true;
  curve = shape.curveCardinal.tension(0.3);
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  minValue = 0
  maxValue = 500000000
  colorScheme = {
    domain: ['#7aa3e5', '#a8385d', '#aae3f5']
  };
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    const chartData1: ChartDatas[] = [];
    const chartData2: ChartDatas[] = [];

    this.userStats.forEach(m => chartData1.push({ name: m.dateName, value: m.amount }));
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
    this.userStats.forEach(m => chartData2.push({ name: m.dateName, value: m.amount }));
    this.single = chartData2;
  }

  formatDataLabel(value) {
    if (value === 0) {
      return ''
    }
    return value + '';
  }

}
