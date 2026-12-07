import { Component, computed, input, signal } from '@angular/core';
import { Language, ProjectSlide, ProjectVisualId } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-preview',
  standalone: true,
  templateUrl: './project-preview.html',
  styleUrl: './project-preview.css',
})
export class ProjectPreviewComponent {
  readonly projectId = input.required<ProjectVisualId>();
  readonly surfaceImage = input.required<string>();
  readonly slides = input<ProjectSlide[] | undefined>(undefined);
  readonly liveUrl = input<string | undefined>(undefined);
  readonly lang = input<Language>('es');

  readonly currentSlideIndex = signal(0);

  readonly activeSlide = computed(() => {
    const list = this.slides();
    if (!list || list.length === 0) return null;
    return list[this.currentSlideIndex() % list.length];
  });

  nextSlide(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const list = this.slides();
    if (!list || list.length <= 1) return;
    this.currentSlideIndex.update((i) => (i + 1) % list.length);
  }

  prevSlide(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const list = this.slides();
    if (!list || list.length <= 1) return;
    this.currentSlideIndex.update((i) => (i - 1 + list.length) % list.length);
  }

  selectSlide(index: number, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.currentSlideIndex.set(index);
  }
}
