import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Upload } from 'src/app/shared/common/upload/upload';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-upload-status-dialog',
  templateUrl: './upload-status-dialog.component.html',
  styleUrls: ['./upload-status-dialog.component.scss']
})
export class UploadStatusDialogComponent implements OnInit {
  observable$;

  constructor(
    @Inject(MAT_DIALOG_DATA) public param: Observable<Upload>,
    public dialogRef: MatDialogRef<UploadStatusDialogComponent>,
    private notify: NotificationService,
    private loaderService: LoaderService) { }

  ngOnInit(): void {
    this.observable$ = this.param.pipe(
      map(d => {
        if (d.state === 'DONE') {
          this.dialogRef.close(true);
          this.loaderService.load(false);
          this.notify.successMessage('notification.import.success');
        }
        return d;
      }, (err) => {
        console.log(err);

        this.dialogRef.close(true);
        this.loaderService.load(false);
        this.notify.errorMessageWithRc('notification.import.failed', 1);
      })
    );
  }
}


