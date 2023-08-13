import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';


// Need create duplicate safe url to avoid multiple pipe directives error

@Pipe({
  name: 'safeurlfooter'
})
export class SafeurlFooterPipe implements PipeTransform {

  constructor(private domSanitizer: DomSanitizer) { }
  transform(value: any, prefix = '') {
    return this.domSanitizer.bypassSecurityTrustUrl(prefix + value);
  }

}
