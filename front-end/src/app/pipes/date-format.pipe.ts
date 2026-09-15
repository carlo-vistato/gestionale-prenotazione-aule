import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'dateFormat'
})
/*
export class DateFormatPipe implements PipeTransform {

  transform(value: any, format: string = 'MMM d, y, h:mm:ss a'): any {
    if (!value) return value;

    let datePipe = new DatePipe('en-US');
    value = datePipe.transform(value, format);
    return value;
  }
}
*/
export class DateFormatPipe extends DatePipe implements PipeTransform {
  
  override transform(value: any, format: any): any {
     return super.transform(value, format);
  }
}