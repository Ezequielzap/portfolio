import { Injectable, computed, effect, signal } from '@angular/core';
import {
  Language,
  PROFILE_LINKS,
  PROJECTS,
  ProjectCategory,
  ThemeMode,
} from '../data/portfolio.data';

@Injectable({
  providedIn: 'root',
})
export class PortfolioStateService {
  readonly lang = signal<Language>(this.readInitialLang());
  readonly theme = signal<ThemeMode>(this.readInitialTheme());
  readonly activeCategory = signal<ProjectCategory>('all');
  readonly copiedEmail = signal<boolean>(false);

  readonly filteredProjects = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === cat);
  });

  readonly activeCvUrl = computed(() =>
    this.lang() === 'es' ? PROFILE_LINKS.cvEs : PROFILE_LINKS.cvEn,
  );

  readonly alternateCvUrl = computed(() =>
    this.lang() === 'es' ? PROFILE_LINKS.cvEn : PROFILE_LINKS.cvEs,
  );

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const currentTheme = this.theme();
      document.documentElement.setAttribute('data-theme', currentTheme);
      try {
        localStorage.setItem('hz_portfolio_theme', currentTheme);
      } catch {
        // Ignorar en entornos restringidos
      }
    });

    effect(() => {
      const currentLang = this.lang();
      document.documentElement.setAttribute('lang', currentLang);
      try {
        localStorage.setItem('hz_portfolio_lang', currentLang);
      } catch {
        // Ignorar en entornos restringidos
      }
    });
  }

  setLang(lang: Language): void {
    this.lang.set(lang);
  }

  toggleTheme(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  setCategory(category: ProjectCategory): void {
    this.activeCategory.set(category);
  }

  async copyEmailToClipboard(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      this.copiedEmail.set(true);
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => this.copiedEmail.set(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE_LINKS.email}`;
    }
  }

  private readInitialTheme(): ThemeMode {
    try {
      const saved = localStorage.getItem('hz_portfolio_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // fallback
    }
    return 'dark';
  }

  private readInitialLang(): Language {
    try {
      const saved = localStorage.getItem('hz_portfolio_lang');
      if (saved === 'en' || saved === 'es') return saved;
    } catch {
      // fallback
    }
    return 'es';
  }
}
