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
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateTrainersRequest } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { TrainersService } from 'src/app/shared/service/trainers/trainers.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent extends BaseComponent implements OnInit {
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
  });
  adminList = [];
  filteredOptions: Observable<Admin[]>;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: TrainersService,
    private adminService: AdminService,
    private userService: UserService,

    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private proTrainerservice: AdminProfileService,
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
  myControl = new FormControl(Validators.required());

  title = 'angular-template-ckeditor5-classic';
  //public Editor = ClassicEditor;
  public onReady(editor: any) {
    console.log("CKEditor5 Angular Component is ready to use!", editor);
  }
  public onChange({ editor }: ChangeEvent) {
    const data = editor;
    console.log(data);
  }

  displayFn(user): string {
    return user.name;
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  ngOnInit(): void {
    this.editor = new Editor();
    this.breadcrumbItemList = [
      { name: 'Dokumentumok', path: '/trainers', translate: true },
      { name: 'Új dokumentum', path: '/trainers/create', translate: true },
    ];
    const jobs = ['police', 'fbi', 'swatty', 'noose', 'sheriff', 'streetpatrol', 'county', 'sahp', 'doa', 'rangers', 'cia', 'aca', 'atf', 'cirmi', 'honweed', 'luxierend', 'dehalkarend', 'csajszirend', 'geryrend', 'torriorend', 'patrikrend'];

    this.userService.refreshByJobs(jobs).subscribe(resp => {


      this.userService.getAll().forEach(a => {


        this.adminList.push({ name: a.firstName + ' ' + a.lastName + ' (' + a.job + ')', value: a.idToShow })
      })
      this.filteredOptions = this.myControl.valueChanges.pipe(
        startWith(''),
        map(value => {
          const name = typeof value === 'string' ? value : value?.name;
          return name ? this._filter(name as string) : this.adminList.slice();
        }),
      );
    });



    /* this.service.statistics().subscribe((resp) => {
      this.currentNumber = resp.currentNumber;
      this.allNumber = resp.allNumber;
      this.allPlayers = resp.userList;
      this.allPlayersList = JSON.parse(this.allPlayers)
      this.dataSource.data = this.allPlayersList;

    }); */
  }

  private _filter(name: string): User[] {
    const filterValue = name.toLowerCase();

    return this.adminList.filter(option => option.name.toLowerCase().includes(filterValue));
  }
  testButton() {

    const request: CreateTrainersRequest = {
      createTrainers: {
        job: this.proTrainerservice.getJob(),
        createdBy: this.proTrainerservice.getUsername(),
        title: this.adminFormGroup.get('title').value ? this.adminFormGroup.get('title').value : null,
        description: this.form.get('editorContent').value ? this.form.get('editorContent').value : null,
        policeman: this.myControl.value.value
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
