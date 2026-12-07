import { Component, inject, signal } from '@angular/core';
import { PortfolioStateService } from '../../services/portfolio-state.service';
import { PROFILE_LINKS, UI_COPY } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {
  readonly state = inject(PortfolioStateService);
  readonly copy = UI_COPY.nav;
  readonly brand = PROFILE_LINKS.shortBrand;
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
