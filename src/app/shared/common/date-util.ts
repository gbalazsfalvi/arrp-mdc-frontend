import { formatDate } from '@angular/common';
import * as moment from 'moment';
import { environment } from 'src/environments/environment';

const DATE_FORMAT = 'YYYY-MM-DDTHH:mm:ssZ';
export class DateUtil {
  static getFullDate(date: Date): string {
    throw new Error('Method not implemented.');
  }

  public static stringToDate(date: string): Date {
    const currentLanguage = localStorage.getItem('locale') || 'hu';
    moment.locale(currentLanguage);
    return moment(date, DATE_FORMAT).toDate();
  }

  public static numberToDate(date: number): Date {
    const currentLanguage = localStorage.getItem('locale') || 'hu';
    moment.locale(currentLanguage);
    return moment.utc(date).toDate();
  }
  public static utcToDate(date: Date): Date {
    if (!date) {
      return null;
    }
    const currentLanguage = localStorage.getItem('locale') || environment.defaultLanguage;
    moment.locale(currentLanguage);
    return moment.utc(date).toDate();
  }
  public static dateToString(date: Date): string {
    return date.toISOString();
  }

  public static getDate(date) {
    if (date) {
      const currentLanguage = localStorage.getItem('locale');
      if (currentLanguage === 'hu') {
        return formatDate(date, 'yyyy.MM.dd', 'en');
      } else if (currentLanguage === 'sr_rs') {
        return formatDate(date, 'dd.MM.yyyy', 'en');
      } else {
        return formatDate(date, 'dd/MM/yyyy', 'en');
      }
    }
  }

  static getFullDateTime(date: Date): string {
    if (date) {
      const currentLanguage = localStorage.getItem('locale');
      if (currentLanguage === 'hu') {
        return formatDate(date, 'yyyy.MM.dd HH:mm:ss', 'en');
      } else if (currentLanguage === 'sr_rs') {
        return formatDate(date, 'dd.MM.yyyy HH:mm:ss', 'en');
      } else {
        return formatDate(date, 'dd/MM/yyyy HH:mm:ss', 'en');
      }
    }
  }


  public static dateToMoment(date: Date) {
    const currentLanguage = localStorage.getItem('locale') || 'hu';
    moment.locale(currentLanguage);
    return moment(date);
  }

  public static truncateDate(date: Date) {
    date.setMilliseconds(0);
    date.setSeconds(0);
    date.setMinutes(0);
    date.setHours(0);
    return date;
  }

  public static maximizeDate(date: Date) {
    date.setSeconds(59);
    date.setMinutes(59);
    date.setHours(23);
    return date;
  }

  public static getDateAsLocalizedString(date) {
    if (date) {
      const currentLanguage = localStorage.getItem('locale') || 'sr';
      if (currentLanguage === 'hu') {
        return formatDate(date, 'yyyy.MM.dd', 'en');
      } else if (currentLanguage === 'sr') {
        return formatDate(date, 'dd.MM.yyyy', 'en');
      } else if (currentLanguage === 'en') {
        return formatDate(date, 'dd/MM/yyyy', 'en');
      }
    }
  }

  public static getDateAsSerbianString(date) {
    return formatDate(date, 'dd.MM.yyyy', 'en');
  }
}
