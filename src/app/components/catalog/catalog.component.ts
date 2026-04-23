import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import anime from 'animejs/lib/anime.es.js';
import { CARDS } from '../../data/cards.data';
import { Card, CardRarity, CardType } from '../../models/card.model';

type SortKey = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'rarity';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements AfterViewInit {
  @ViewChild('grid', { static: false }) gridEl!: ElementRef<HTMLDivElement>;

  readonly allCards: Card[] = CARDS;
  readonly types: CardType[] = [
    'Normal Monster','Effect Monster','Ritual Monster','Fusion Monster',
    'Synchro Monster','XYZ Monster','Spell Card','Trap Card'
  ];
  readonly rarities: CardRarity[] = ['Comum', 'Rara', 'Super Rara', 'Ultra Rara', 'Secret Rara'];

  // filtros
  search = '';
  selectedType: CardType | 'all' = 'all';
  selectedRarity: CardRarity | 'all' = 'all';
  maxPrice = 200;
  sort: SortKey = 'name-asc';

  selected: Card | null = null;

  ngAfterViewInit(): void {
    this.animateGrid();
  }

  get filtered(): Card[] {
    const q = this.search.trim().toLowerCase();
    let list = this.allCards.filter(c => {
      if (q && !c.name.toLowerCase().includes(q)) return false;
      if (this.selectedType !== 'all' && c.type !== this.selectedType) return false;
      if (this.selectedRarity !== 'all' && c.rarity !== this.selectedRarity) return false;
      if (c.price > this.maxPrice) return false;
      return true;
    });

    switch (this.sort) {
      case 'name-asc':   list = list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc':  list = list.sort((a, b) => b.name.localeCompare(a.name)); break;
      case 'price-asc':  list = list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = list.sort((a, b) => b.price - a.price); break;
      case 'rarity': {
        const order = this.rarities;
        list = list.sort((a, b) => order.indexOf(b.rarity) - order.indexOf(a.rarity));
        break;
      }
    }
    return list;
  }

  resetFilters() {
    this.search = '';
    this.selectedType = 'all';
    this.selectedRarity = 'all';
    this.maxPrice = 200;
    this.sort = 'name-asc';
    setTimeout(() => this.animateGrid(), 0);
  }

  onFiltersChanged() {
    setTimeout(() => this.animateGrid(), 0);
  }

  open(c: Card) { this.selected = c; }
  close() { this.selected = null; }

  formatBRL(v: number): string {
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  rarityClass(r: CardRarity): string {
    return 'rarity--' + r.toLowerCase().replace(/\s+/g, '-');
  }

  typeClass(t: CardType): string {
    return 'type--' + t.toLowerCase().replace(/\s+/g, '-');
  }

  whatsappLink(c: Card): string {
    const msg = `Olá! Tenho interesse na carta *${c.name}* (${c.rarity}) — ${this.formatBRL(c.price)}.`;
    return `https://wa.me/5511900000000?text=${encodeURIComponent(msg)}`;
  }

  private animateGrid() {
    if (!this.gridEl) return;
    const items = this.gridEl.nativeElement.querySelectorAll('.cat-card');
    if (!items.length) return;
    anime({
      targets: items,
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(40),
      easing: 'easeOutQuad'
    });
  }
}
