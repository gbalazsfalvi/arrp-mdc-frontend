import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';


import { ActiveCheckControllerService } from './api/activeCheckController.service';
import { AdminControllerService } from './api/adminController.service';
import { AuthAdminControllerService } from './api/authAdminController.service';
import { BankControllerService } from './api/bankController.service';
import { BanlistControllerService } from './api/banlistController.service';
import { CarsControllerService } from './api/carsController.service';
import { CarshopControllerService } from './api/carshopController.service';
import { ClientApiControllerService } from './api/clientApiController.service';
import { DutyControllerService } from './api/dutyController.service';
import { FilesControllerService } from './api/filesController.service';
import { InterventionControllerService } from './api/interventionController.service';
import { InventoryControllerService } from './api/inventoryController.service';
import { JobgradesControllerService } from './api/jobgradesController.service';
import { JobsControllerService } from './api/jobsController.service';
import { LanguageControllerService } from './api/languageController.service';
import { ProjectControllerService } from './api/projectController.service';
import { ProjectDetailsControllerService } from './api/projectDetailsController.service';
import { TrainerControllerService } from './api/trainerController.service';
import { UserControllerService } from './api/userController.service';

@NgModule({
  imports:      [],
  declarations: [],
  exports:      [],
  providers: []
})
export class ApiModule {
    public static forRoot(configurationFactory: () => Configuration): ModuleWithProviders<ApiModule> {
        return {
            ngModule: ApiModule,
            providers: [ { provide: Configuration, useFactory: configurationFactory } ]
        };
    }

    constructor( @Optional() @SkipSelf() parentModule: ApiModule,
                 @Optional() http: HttpClient) {
        if (parentModule) {
            throw new Error('ApiModule is already loaded. Import in your base AppModule only.');
        }
        if (!http) {
            throw new Error('You need to import the HttpClientModule in your AppModule! \n' +
            'See also https://github.com/angular/angular/issues/20575');
        }
    }
}
