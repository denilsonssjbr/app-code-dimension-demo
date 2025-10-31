import {Component, effect, inject, OnInit, signal, ViewChild} from '@angular/core';
import {MatSidenav, MatSidenavContainer, MatSidenavContent} from '@angular/material/sidenav';
import {RouterOutlet} from '@angular/router';

import {HeaderComponent} from './components/header/header.component';
import {SidebarComponent} from '~/core/layout/main/components/sidebar/sidebar.component';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {map, Observable, shareReplay} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {AppThemeType} from '~/core/services/theme.service';

@Component({
  selector: 'app-main',
  imports: [
    HeaderComponent,
    RouterOutlet,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    SidebarComponent,
    AsyncPipe
  ],
  templateUrl: './main.layout.html',
  styleUrl: './main.layout.scss'
})
export class MainLayout {
  protected isMobile = signal(false);
  protected isCollapsed = signal(false);

  private readonly breakpointObserver = inject(BreakpointObserver);
  private appThemeName = signal<AppThemeType>('system');
  @ViewChild(MatSidenav)
  sidenav!: MatSidenav;
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  private readonly observer = inject(BreakpointObserver);
  toggleMenu() {
    if(this.isMobile()){
      this.sidenav?.toggle();
      this.isCollapsed.set(false);
    } else {
      this.sidenav?.open();
      this.isCollapsed.update(isCollapsed => !isCollapsed);
    }
  }
}
