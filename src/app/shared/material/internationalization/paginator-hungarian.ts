import { MatPaginatorIntl } from '@angular/material/paginator';

const hunRangeLabel = (page: number, pageSize: number, length: number) => {
  const lengthStr = length.toString();


  const lastDigits = lengthStr.substring(lengthStr.length - 2);
  const lastThreeDigits = lengthStr.substring(lengthStr.length - 3);

  const findAffix = lastDigits === '3' ||
    lastDigits === '6' ||
    lastDigits === '8' ||
    lastDigits === '00' ||
    lastDigits === '20' ||
    lastDigits === '30' ||
    lastDigits === '60' ||
    lastDigits === '80';

  const isThousand = lastThreeDigits === '000';

  if (length === 0 || pageSize === 0) {
    return 'Nincs találat';
  }

  const startIndex = page * pageSize;

  const endIndex = startIndex < length ?
    Math.min(startIndex + pageSize, length) :
    startIndex + pageSize;
  if (findAffix && !isThousand) {
    return `${startIndex + 1} - ${endIndex} a ${length}-ból`;
  } else {
    return `${startIndex + 1} - ${endIndex} a ${length}-ből`;
  }
};


export function paginatorIntlFactory() {
  const paginatorIntl = new MatPaginatorIntl();
  paginatorIntl.itemsPerPageLabel = 'Találat oldalanként';
  paginatorIntl.nextPageLabel = 'Következő oldal';
  paginatorIntl.previousPageLabel = 'Előző oldal';
  paginatorIntl.firstPageLabel = 'Első oldal';
  paginatorIntl.lastPageLabel = 'Utolsó oldal';
  paginatorIntl.getRangeLabel = hunRangeLabel;
  return paginatorIntl;
}
