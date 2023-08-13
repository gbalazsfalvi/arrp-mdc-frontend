import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Option } from 'src/app/shared/service/theme/option.model';
import { ThemeService } from 'src/app/shared/service/theme/theme.service';

@Component({
  selector: 'app-change-theme',
  templateUrl: './change-theme.component.html',
  styleUrls: ['./change-theme.component.scss']
})
export class ChangeThemeComponent {
  @Input() options: Array<Option> = [];
  @Output() themeChange: EventEmitter<string> = new EventEmitter<string>();

  constructor(private themeService: ThemeService) { }

  changeTheme(themeToSet: string) {
    this.themeChange.emit(themeToSet);
  }

}
