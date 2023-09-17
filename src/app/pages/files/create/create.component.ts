import { Component, OnInit, SecurityContext, ViewChild, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { CreateFilesRequest, CreateInterventionRequest } from 'src/app/shared/openapi';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { InterventionService } from 'src/app/shared/service/intervention/intervention.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { regexConstants } from 'src/app/shared/validators/regex.constants';
import { Editor, Toolbar, Validators } from 'ngx-editor';
import jsonDoc from './doc';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ChangeEvent } from '@ckeditor/ckeditor5-angular';
import { UserService } from 'src/app/shared/service/user/user.service';
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { FilesService } from 'src/app/shared/service/files/files.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class CreateComponent extends BaseComponent implements OnInit {
  editordoc = jsonDoc;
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

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: FilesService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private profileService: AdminProfileService,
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
    /* this.service.statistics().subscribe((resp) => {
      this.currentNumber = resp.currentNumber;
      this.allNumber = resp.allNumber;
      this.allPlayers = resp.userList;
      this.allPlayersList = JSON.parse(this.allPlayers)
      this.dataSource.data = this.allPlayersList;

    }); */
  }


  testButton() {
    console.log(this.adminFormGroup.get('code').value);

    console.log(this.form.get('editorContent').value);
    const request: CreateFilesRequest = {
      createFiles: {
        job: this.profileService.getJob(),
        policeman: this.profileService.getUsername(),
        secret: this.adminFormGroup.get('secret')?.value,
        title: this.adminFormGroup.get('title').value ? this.adminFormGroup.get('title').value : null,
        description: this.form.get('editorContent').value ? this.form.get('editorContent').value : null,
        secretCode: this.adminFormGroup.get('code')?.value ? this.adminFormGroup.get('code')?.value : null

      }
    };
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response) => {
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
    this.router.navigate(['../'], { relativeTo: this.route });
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
