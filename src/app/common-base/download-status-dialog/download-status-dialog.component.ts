import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Download } from 'src/app/shared/common/download/download';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-download-status-dialog',
  templateUrl: './download-status-dialog.component.html',
  styleUrls: ['./download-status-dialog.component.scss']
})
export class DownloadStatusDialogComponent implements OnInit {
  observable$;

  constructor(
    @Inject(MAT_DIALOG_DATA) public param: Observable<Download>,
    public dialogRef: MatDialogRef<DownloadStatusDialogComponent>,
    private notify: NotificationService,
    private loaderService: LoaderService) { }

  ngOnInit(): void {
    this.observable$ = this.param.pipe(
      map(d => {
        if (d.state === 'DONE') {
          this.dialogRef.close(true);
          this.loaderService.load(false);
          this.notify.successMessage('notification.export.success');
        }
        return d;
      }, (err) => {
        this.dialogRef.close(true);
        this.loaderService.load(false);
        this.notify.errorMessageWithRc('notification.export.failed', 1);
      })
    );
  }
}
