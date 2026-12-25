import { Book } from './task1-types';
import { BookCatalog } from './task6-classes';

export class Wishlist {
  private favoriteIds: string[] = [];

  constructor(favoriteIds: string[] = []) {
    this.favoriteIds = [...favoriteIds];
  }

  toggle(id: string): void {
    const index = this.favoriteIds.indexOf(id);
    if (index === -1) {
      this.favoriteIds.push(id);
    } else {
      this.favoriteIds.splice(index, 1);
    }
  }

  has(id: string): boolean {
    return this.favoriteIds.includes(id);
  }

  getFavorites(catalog: BookCatalog): Book[] {
    return catalog.getBooks().filter(book => this.favoriteIds.includes(book.id));
  }

  getFavoriteIds(): string[] {
    return [...this.favoriteIds];
  }

  get count(): number {
    return this.favoriteIds.length;
  }
}