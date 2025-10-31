import {Component, computed, inject, input, output, signal} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton, MatMiniFabButton} from '@angular/material/button';
import { MatMenuModule} from '@angular/material/menu';
import {CustomIconComponent} from '~/shared/components/custom-icon/custom-icon.component';
import { AppThemeType, ThemeService } from '~/core/services/theme.service';
import {TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [
    MatToolbarModule,
    MatIcon,
    MatMiniFabButton,
    MatMenuModule,
    CustomIconComponent,
    TitleCasePipe,
    MatIconButton
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
    private readonly themeService = inject(ThemeService);
    public toggleMenu = output<void>();
    protected selectedTheme = computed(() => this.themeService.selectedTheme());
    protected themes = computed(() => this.themeService.getThemes());
    protected isDarkMode = signal<boolean>(false);

    protected onChangeMode(): void {
      this.isDarkMode.update(isDarkMode => !isDarkMode);
    }

    protected onToggleTheme(themeName: AppThemeType): void {
      this.themeService.onChangeTheme(themeName);
    }
}
