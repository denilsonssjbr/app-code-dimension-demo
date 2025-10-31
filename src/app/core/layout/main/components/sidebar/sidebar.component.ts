import {Component, inject, input, output, signal} from '@angular/core';
import {MatListItem, MatNavList} from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import {ActivatedRoute, RouterLink} from '@angular/router';

import {Item, ITEMS} from '~/core/layout/main/components/sidebar/sidebar.mock';

@Component({
  selector: 'app-sidebar',
  imports: [
    MatNavList,
    MatListItem,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  public toggleMenu = output<void>();
  private readonly route = inject(ActivatedRoute);
  protected items = signal<Item[]>(ITEMS);

  update(id: string): void {
    this.items.update(items => {
      return items.map(i => {
        if (i.id !== id) {
          return i;
        }
        return {
          ...i,
          children: i.children ? {
            ...i.children,
            isActive: !i.children.isActive
          } : undefined,
        }
      });
    });
  }
}
