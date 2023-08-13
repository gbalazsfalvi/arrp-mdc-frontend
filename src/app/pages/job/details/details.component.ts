import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { JobService } from 'src/app/shared/service/jobs/jobs.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {
  breadcrumbItemList: { name: string; path: string; translate: boolean; }[];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: JobService,
  ) { }

  ngOnInit(): void {
    const jobId = this.route.snapshot.paramMap.get('id');

    this.breadcrumbItemList = [
      { name: 'menu.admin-management.job', path: '/jobs', translate: true },
      { name: jobId, path: '/jobs/' + jobId + '/details', translate: true }

    ];
  }

}
