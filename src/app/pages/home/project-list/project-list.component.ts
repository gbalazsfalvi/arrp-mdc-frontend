import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { LoaderService } from 'src/app/shared/service/loader.service';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.scss']
})
export class ProjectListComponent extends BaseComponent implements OnInit {
  percentageOfTranslation = 0;
  constructor(
    private loaderService: LoaderService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    super();
  }

  ngOnInit(): void {
  }


  onCreate() {
    this.router.navigate(['create-project'], { relativeTo: this.route });
  }

 
}
