import {computed, effect, Injectable, Signal, signal} from '@angular/core';

export interface AppTheme {
  name: AppThemeType;
  icon: string;
}

export type AppThemeType = 'light' | 'dark' | 'system';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly currentThemeType = signal<AppThemeType>('system');
  private readonly themes = signal<AppTheme[]>([
    {
      name: "dark",
      icon: "dark_mode"
    },
    {
      name: "light",
      icon: "light_mode"
    },
    {
      name: "system",
      icon: "desktop_windows"
    }
  ]);

  selectedTheme= computed<AppTheme>(() => {
    return this.themes().find(theme => theme.name === this.currentThemeType()) as AppTheme;
  });
  public getThemes(): AppTheme[] {
    return this.themes();
  }

  public onChangeTheme(themeName: AppThemeType) {
    this.currentThemeType.set(themeName);
  }

  setSystemTheme = effect(() => {
    document.body.style.colorScheme = this.currentThemeType() === 'system' ? 'light dark' : this.currentThemeType();
  });
}
