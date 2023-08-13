import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ChartDatas } from '../../duty/statistics/statistics.component';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.scss']
})
export class PieChartComponent implements OnInit, OnChanges {
  @Input() totalMale = 0;
  @Input() totalFemale = 0;
  @Input() totalUnknown = 0;
  single: any[] = [];
  view: any[] = [500, 300];

  // options
  gradient: boolean = true;
  showLegend: boolean = true;
  showLabels: boolean = true;
  isDoughnut: boolean = false;
  legendPosition: string = 'below';

  colorScheme = {
    domain: ['#005eff', '#d100ca', '#828282']
  };
  constructor() { }

  ngOnInit(): void {
    this.loadChartData();

  }

  ngOnChanges(changes: SimpleChanges): void {
    this.loadChartData();
  }

  loadChartData() {
    this.single = new Array<ChartDatas>();
    const platforms = [];
    const values = this.getValue();
    this.single = [{
      name: 'Férfi',
      value: values.ffi
    }, {
      name: 'Nő',
      value: values.no
    },
    {
      name: 'Ismeretlen',
      value: values.unknown
    },
    ];

  }

  getValue() {
    let value: valuesMore = {};

    let ffi = this.totalMale ? this.totalMale : 0;
    let no = this.totalFemale ? this.totalFemale : 0;
    let unknown = this.totalUnknown ? this.totalUnknown : 0;

    value = { ffi, no, unknown };
    return value;
  }

}
export interface valuesMore {
  ffi?: number;
  no?: number;
  unknown?: number;
}