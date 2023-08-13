import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DutyStatDTO } from 'src/app/shared/openapi';
import { DutyService } from 'src/app/shared/service/duty/duty.service';
import { DatePipe } from '@angular/common'
import * as moment from 'moment';
import { from } from 'rxjs';
import { LoaderService } from 'src/app/shared/service/loader.service';

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements OnInit, OnChanges {
  adminForm: FormControl = new FormControl();
  fromDateForm: FormControl = new FormControl();
  toDateForm: FormControl = new FormControl();

  name = 'Angular';
  // view: any[];
  width: number = 700;
  height: number = 300;
  fitContainer: boolean = false;

  view: any[] = [1500, 350];
  // options for the chart
  showXAxis = true;
  showYAxis = true;
  gradient = true;
  showLegend = true;
  showXAxisLabel = true;
  xAxisLabel = 'Dátum';
  showYAxisLabel = true;
  yAxisLabel = 'Perc';
  timeline = false;
  doughnut = true;
  colorScheme = {
    domain: ['#9370DB', '#87CEFA', '#FA8072', '#F00F50', '#90EE90', '#0070DB', '#000000']
  };
  //pie
  showLabels = true;
  simpleChart: ChartDatas[] = [];
  constructor(private service: DutyService, public datepipe: DatePipe, private loader: LoaderService) { }
  ngOnChanges(changes: SimpleChanges): void {
  }
  statData: DutyStatDTO[] = [];
  adminList = [];
  sumAll = 0;
  sumMax = 0;
  sumAvg = 0;


  ngOnInit(): void {
    const date = new Date();
    let latest_date = this.datepipe.transform(date, 'yyyy-MM-dd');
    const day = moment.utc(date).subtract(7, 'days').toDate();
    let lastWeek = this.datepipe.transform(day, 'yyyy-MM-dd');
    this.fromDateForm.setValue(day);

    this.toDateForm.setValue(date);
    this.loader.load(true);
    this.service.getallDuty({ secCode: 1234 }).subscribe(a => {
      this.statData = a.data;
      this.loader.load(false);
      this.statData.sort((a, b) => {
        return <any>new Date(b.date) - <any>new Date(a.date);
      });
      const tempIds = []
      this.statData.forEach(element => {
        if (!tempIds.includes(element.identifier)) {
          tempIds.push(element.identifier)
          this.adminList.push({ value: element.identifier, name: element.name });
          this.adminForm.setValue(this.adminList[0]);
        }
      });
      this.loadStatData();

    });
    this.fromDateForm.valueChanges.subscribe(() => {
      this.loadStatData();
    });
    this.toDateForm.valueChanges.subscribe(() => {
      this.loadStatData();
    });
  }
  formatDataLabel(value) {
    if (value === 0) {
      return ''
    }
    return value + ' perc (' + (value / 60).toFixed(2) + ' óra)';
  }
  loadStatData() {
    this.simpleChart = []
    this.sumMax = 0;
    this.sumAll = 0;
    this.sumAvg = 0;
    const sumAvgList = []
    const ogFromDate = this.fromDateForm.value as Date;
    let toDate = this.toDateForm.value as Date;
    let latest_date = this.datepipe.transform(toDate, 'yyyy-MM-dd');

    this.statData.forEach(element => {
      if (moment.utc(element.date) >= moment.utc(toDate).add(1, 'day')) {
        // skip

      } else {


        if (ogFromDate < moment.utc(toDate).subtract(1, 'day').toDate() && latest_date != this.datepipe.transform(element.date, 'yyyy-MM-dd')) {
          toDate = moment.utc(toDate).subtract(1, 'day').toDate();
        }
        latest_date = this.datepipe.transform(toDate, 'yyyy-MM-dd');
        const simpleData: ChartDatas = {
          name: latest_date,
          value: element.identifier === this.adminForm.value.value && this.datepipe.transform(element.date, 'yyyy-MM-dd') === latest_date ? element.minutes : 0
        }
        this.sumAll = this.sumAll + (element.identifier === this.adminForm.value.value && this.datepipe.transform(element.date, 'yyyy-MM-dd') === latest_date ? element.minutes : 0);
        if (this.sumMax < (element.identifier === this.adminForm.value.value && this.datepipe.transform(element.date, 'yyyy-MM-dd') === latest_date ? element.minutes : 0)) {
          this.sumMax = element.identifier === this.adminForm.value.value && this.datepipe.transform(element.date, 'yyyy-MM-dd') === latest_date ? element.minutes : 0;
        }
        if (element.identifier === this.adminForm.value.value && this.datepipe.transform(element.date, 'yyyy-MM-dd') === latest_date) {

          sumAvgList.push((element.minutes))
        }
        this.simpleChart.push(simpleData)
      }

    });
    var total = 0;
    for (var i = 0; i < sumAvgList.length; i++) {
      total += sumAvgList[i];
    }
    var avg = total / sumAvgList.length;
    this.simpleChart.forEach((element, index) => {
      if (element.value === 0) {
        this.simpleChart.splice(index, 1);
      }
    });



  }

  onAdminChange() {
    this.loadStatData();

  }
}


export interface ChartSeries {
  name?: string;
  series?: ChartDatas[];
}
export interface ChartDatas {
  name?: string;
  value?: number;
}
