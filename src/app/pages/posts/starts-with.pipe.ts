import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'startsWith' })
export class StartsWithPipe implements PipeTransform {
  transform(items: any[], searchText: string): any[] {
    if (!items) return [];
    if (!searchText) return items;
    searchText = searchText.toLowerCase();

    return items.filter(item => item.title.toLowerCase().startsWith(searchText));
  }
}
