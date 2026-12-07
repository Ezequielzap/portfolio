import { AfterViewInit, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { ProjectPreviewComponent } from './components/project-preview/project-preview';
import {
  HERO_DISCIPLINES,
  PROFILE_LINKS,
  ProjectCategory,
  STACK_GROUPS,
  UI_COPY,
} from './data/portfolio.data';
import { PortfolioStateService } from './services/portfolio-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, ProjectPreviewComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  readonly state = inject(PortfolioStateService);
  readonly copy = UI_COPY;
  readonly profile = PROFILE_LINKS;
  readonly stackGroups = STACK_GROUPS;
  readonly categories: ProjectCategory[] = ['all', 'fullstack', 'frontend', 'mobile'];
  readonly currentYear = new Date().getFullYear();

  readonly disciplineIndex = signal(0);
  readonly activeDiscipline = computed(
    () => HERO_DISCIPLINES[this.state.lang()][this.disciplineIndex()],
  );
  readonly prevDiscipline = computed(() => {
    const list = HERO_DISCIPLINES[this.state.lang()];
    return list[(this.disciplineIndex() - 1 + list.length) % list.length];
  });
  readonly nextDiscipline = computed(() => {
    const list = HERO_DISCIPLINES[this.state.lang()];
    return list[(this.disciplineIndex() + 1) % list.length];
  });

  private disciplineTimer: ReturnType<typeof setInterval> | null = null;
  private revealObserver: IntersectionObserver | null = null;

  ngAfterViewInit(): void {
    this.disciplineTimer = setInterval(() => {
      this.disciplineIndex.update((i) => (i + 1) % HERO_DISCIPLINES.es.length);
    }, 3000);

    if (typeof IntersectionObserver !== 'undefined') {
      this.revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('reveal-pending');
              entry.target.classList.add('is-visible');
              this.revealObserver?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.01, rootMargin: '0px 0px 80px 0px' },
      );

      document.querySelectorAll('.reveal').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
          el.classList.add('reveal-pending');
          this.revealObserver?.observe(el);
        } else {
          el.classList.add('is-visible');
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.disciplineTimer) clearInterval(this.disciplineTimer);
    if (this.revealObserver) this.revealObserver.disconnect();
  }
}
