import { Component, OnInit, SecurityContext, ViewChild } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { ChangeEvent } from '@ckeditor/ckeditor5-angular';
import { TranslateService } from '@ngx-translate/core';
import { Editor, Toolbar, Validators } from 'ngx-editor';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateFilesRequest, ModifyFilesRequest } from 'src/app/shared/openapi';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Files } from 'src/app/shared/service/files/files.model';
import { FilesService } from 'src/app/shared/service/files/files.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { AddCodeModalComponent } from '../add-code-modal/add-code-modal.component';
import { ChangeSecretCodeComponent } from '../change-secret-code/change-secret-code.component';

@Component({
  selector: 'app-modify',
  templateUrl: './modify.component.html',
  styleUrls: ['./modify.component.scss']
})
export class ModifyComponent extends BaseComponent implements OnInit {
  editordoc;
  htmlContent =
    "<p></p>";
  renderedHtmlContent: SafeHtml = "";
  editor: Editor;
  toolbar: Toolbar = [
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    [{ heading: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }],
    ['link', 'image'],
    ['text_color', 'background_color'],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
  ];

  form = new FormGroup({
    editorContent: new FormControl(this.htmlContent, Validators.required())
  });




  ngOnDestroy(): void {
    this.editor.destroy();
  }
  displayedColumns = ['id', 'name', 'identifier', 'ping'];
  dataSource: MatTableDataSource<UserData>;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  currentNumber: any;
  allNumber: any;
  allPlayers: any;
  allPlayersList: any;
  adminFormGroup = new FormGroup({
    title: new FormControl(null, [Validators.required()]),
    secret: new FormControl(false),
    code: new FormControl(null),

  });
  file: Files;
  isSecret = false;
  denyAll = true;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: FilesService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    public profileService: AdminProfileService,
    private sanitizer: DomSanitizer) {
    super();
    // Create 100 users
    const users: UserData[] = [];
    for (let i = 1; i <= 100; i++) { users.push(createNewUser(i)); }

    // Assign the data to the data source for the table to render
    this.dataSource = new MatTableDataSource(users);
  }

  /**
   * Set the paginator and sort after the view init since this component will
   * be able to query its view for the initialized paginator and sort.
   */

  title = 'angular-template-ckeditor5-classic';
  //public Editor = ClassicEditor;
  public onReady(editor: any) {
    console.log("CKEditor5 Angular Component is ready to use!", editor);
  }
  public onChange({ editor }: ChangeEvent) {
    const data = editor;
    console.log(data);
  }



  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  ngOnInit(): void {
    this.editor = new Editor();
    this.breadcrumbItemList = [
      { name: 'Akták', path: '/files', translate: true },
      { name: 'Új akta', path: '/files/create', translate: true },

    ];

    const fileId = this.route.snapshot.paramMap.get('id');
    this.service.checkSecret({ id: Number(fileId) }).subscribe((checkResp) => {
      if (checkResp.rc != 0 && this.profileService.getJob() != 'ALL') {
        this.denyAll = true;
        const dialogRef = this.dialog.open(AddCodeModalComponent, {
          width: '500px',
          height: '250px',
          disableClose: true,
        });
        const dialogSub = dialogRef.afterClosed().subscribe(dCode => {
          if (dCode) {


            const deleteParSub = this.service.checkSecret({ id: Number(fileId), code: dCode }).subscribe((response) => {
              console.log(response);

              if (response.rc === 0) {
                console.log('false?');

                this.denyAll = false;

              } else {
                this.denyAll = true;
                this.notify.errorMessage('Hozzáférés megtagadva te csirarák');
                this.navigateToParent();
              }

            }, () => this.loaderService.load(false));
            this.subManager.add(deleteParSub);
          } else {
            this.notify.errorMessage('Hozzáférés megtagadva te csirarák');
            this.navigateToParent();
          }
        }, () => {
          this.loaderService.load(false);
          this.notify.errorMessage('notification.admin.delete.error');
        }, () => this.loaderService.load(false));
        this.subManager.add(dialogSub);
      } else {
        this.denyAll = false;
      }
    });
    const admin = this.service.getById(Number(fileId));
    if (admin) {
      this.file = admin;
    } else {
      this.loaderService.load(true);
      const adminSub = this.service.refreshByIds([Number(fileId)]).subscribe((resp) => {
        this.file = this.service.getById(Number(fileId));
        this.loaderService.load(false);
      });
      this.subManager.add(adminSub);
    }
    this.adminFormGroup.get('title').setValue(this.file.title);
    this.adminFormGroup.get('secret').setValue(this.file.secret);
    this.adminFormGroup.get('code').setValue(this.file.secretCode);

    this.htmlContent = this.file.description
    this.form.get('editorContent').setValue(this.file.description);

    /* this.service.statistics().subscribe((resp) => {
      this.currentNumber = resp.currentNumber;
      this.allNumber = resp.allNumber;
      this.allPlayers = resp.userList;
      this.allPlayersList = JSON.parse(this.allPlayers)
      this.dataSource.data = this.allPlayersList;

    }); */
  }

  modifySecret() {
    const dialogRef = this.dialog.open(ChangeSecretCodeComponent, {
      width: '500px',
      height: '330px',
      disableClose: true,
    });
    const dialogSub = dialogRef.afterClosed().subscribe(respi => {
      if (respi) {

        const fileId = this.route.snapshot.paramMap.get('id');

        const deleteParSub = this.service.modifySecret({ id: Number(fileId), code: respi.code, newCode: respi.newCode }).subscribe((response) => {
          console.log(response);

          if (response.rc === 0) {
            console.log('false?');

            this.notify.successMessage('Sikeresen módosítva.')
            this.navigateToParent();
          } else {
            this.notify.errorMessage('A megerősítő kód érvénytelen');
          }

        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      } else {
        this.notify.errorMessage('hozzáférés megtagadva te csirarák');
        this.navigateToParent();
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.admin.delete.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }
  testButton() {
    console.log(this.adminFormGroup.get('code').value);
    const fileId = this.route.snapshot.paramMap.get('id');

    const request: ModifyFilesRequest = {
      createFiles: {
        id: Number(fileId),
        job: this.profileService.getJob(),
        policeman: this.profileService.getUsername(),
        secret: this.adminFormGroup.get('secret')?.value,
        title: this.adminFormGroup.get('title').value ? this.adminFormGroup.get('title').value : null,
        description: this.form.get('editorContent').value ? this.form.get('editorContent').value : null,
        secretCode: this.adminFormGroup.get('code')?.value ? this.adminFormGroup.get('code')?.value : null

      }
    };
    this.loaderService.load(true);
    const createSub = this.service.modify(request).subscribe((response) => {
      if (response.rc === 0) {
        this.notify.successMessage('Sikeresen hozzáadva');
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('HIBA', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('HIBA', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }

  public sanitizeHtmlContent(htmlstring): SafeHtml {
    return this.sanitizer.sanitize(SecurityContext.HTML, htmlstring);
  }



  public navigateToParent() {
    this.router.navigate(['../../../'], { relativeTo: this.route });
  }

  permissionChanged() {
    /*  if (this.adminFormGroup.get('permission').value.value > 7) {
       this.isAdmin = true;
     } else {
       this.isAdmin = false;
     } */
  }



}
function createNewUser(id: number): UserData {
  const name =
    NAMES[Math.round(Math.random() * (NAMES.length - 1))] + ' ' +
    NAMES[Math.round(Math.random() * (NAMES.length - 1))].charAt(0) + '.';

  return {
    id: id.toString(),
    name: name,
    progress: Math.round(Math.random() * 100).toString(),
    color: COLORS[Math.round(Math.random() * (COLORS.length - 1))]
  };
}

/** Constants used to fill up our data base. */
const COLORS = ['maroon', 'red', 'orange', 'yellow', 'olive', 'green', 'purple',
  'fuchsia', 'lime', 'teal', 'aqua', 'blue', 'navy', 'black', 'gray'];
const NAMES = ['Maia', 'Asher', 'Olivia', 'Atticus', 'Amelia', 'Jack',
  'Charlotte', 'Theodore', 'Isla', 'Oliver', 'Isabella', 'Jasper',
  'Cora', 'Levi', 'Violet', 'Arthur', 'Mia', 'Thomas', 'Elizabeth'];

export interface UserData {
  id: string;
  name: string;
  progress: string;
  color: string;
}
