import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import anime from 'animejs/lib/anime.es.js';
import { CARDS } from '../../data/cards.data';
import { Card } from '../../models/card.model';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements AfterViewInit {
  @ViewChild('heroCards', { static: false }) heroCards!: ElementRef<HTMLDivElement>;
  @ViewChild('heroTitle', { static: false }) heroTitle!: ElementRef<HTMLDivElement>;

  /** 4 cartas em destaque (mais raras) */
  featured: Card[] = [...CARDS]
    .sort((a, b) => b.price - a.price)
    .slice(0, 4);

  /** 3 cartas para o hero (efeito leque) */
  heroDeck: Card[] = [
    CARDS.find(c => c.slug === 'dark-magician')!,
    CARDS.find(c => c.slug === 'blue-eyes-white-dragon')!,
    CARDS.find(c => c.slug === 'red-eyes-black-dragon')!
  ];

  ngAfterViewInit(): void {
    // Hero title — letras subindo
    anime({
      targets: this.heroTitle.nativeElement.querySelectorAll('.hero__title-line'),
      translateY: [60, 0],
      opacity: [0, 1],
      duration: 1000,
      delay: anime.stagger(150, { start: 200 }),
      easing: 'easeOutExpo'
    });

    anime({
      targets: this.heroTitle.nativeElement.querySelectorAll('.hero__sub, .hero__cta, .hero__meta'),
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(120, { start: 800 }),
      easing: 'easeOutExpo'
    });

    // Hero cards — efeito leque
    const cards = this.heroCards.nativeElement.querySelectorAll('.hero__card');
    anime({
      targets: cards,
      translateY: [200, 0],
      translateX: (_el: HTMLElement, i: number) => [0, (i - 1) * 90],
      rotate: (_el: HTMLElement, i: number) => [0, (i - 1) * 12],
      opacity: [0, 1],
      duration: 1400,
      delay: anime.stagger(180, { start: 600 }),
      easing: 'easeOutExpo'
    });

    // Scroll-trigger reveal das outras seções
    const reveals = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anime({
            targets: entry.target,
            translateY: [40, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutExpo'
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(el => io.observe(el));
  }

  formatBRL(v: number): string {
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
