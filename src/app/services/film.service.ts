import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Film, FilmFilter, FilmCreateRequest, FilmUpdateRequest, Category, Language, Actor } from '../models';

@Injectable({
  providedIn: 'root',
})
export class FilmService {
  private filmsSubject = new BehaviorSubject<Film[]>([]);
  public films$ = this.filmsSubject.asObservable();

  private mockFilms: Film[] = [
    {
      id: 1,
      title: 'The Cosmic Adventure',
      description: 'A thrilling journey through the galaxies discovering new worlds.',
      releaseYear: 2023,
      rating: 8.5,
      price: 4.99,
      posterUrl: 'https://images.unsplash.com/photo-1536599018102-c8fbe9b78b47?w=400&h=600&fit=crop',
      duration: 148,
      directors: ['James Cameron'],
      actors: [{ id: 1, name: 'Leonardo DiCaprio' }],
      categories: [{ id: 1, name: 'Science Fiction' }],
      languages: [{ id: 1, name: 'English' }],
    },
    {
      id: 2,
      title: 'Love in Paris',
      description: 'A romantic tale set in the city of lights.',
      releaseYear: 2022,
      rating: 7.2,
      price: 3.99,
      posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
      duration: 124,
      directors: ['Greta Gerwig'],
      actors: [{ id: 2, name: 'Emma Stone' }],
      categories: [{ id: 2, name: 'Romance' }],
      languages: [{ id: 1, name: 'English' }],
    },
    {
      id: 3,
      title: 'Dark Secrets',
      description: 'A psychological thriller that keeps you on the edge of your seat.',
      releaseYear: 2023,
      rating: 8.8,
      price: 5.99,
      posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
      duration: 132,
      directors: ['Christopher Nolan'],
      actors: [{ id: 3, name: 'Tom Hardy' }],
      categories: [{ id: 3, name: 'Thriller' }],
      languages: [{ id: 1, name: 'English' }],
    },
    {
      id: 4,
      title: 'Laugh Factory',
      description: 'A hilarious comedy that brings joy to the whole family.',
      releaseYear: 2023,
      rating: 7.9,
      price: 2.99,
      posterUrl: 'https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=400&h=600&fit=crop',
      duration: 98,
      directors: ['Taika Waititi'],
      actors: [{ id: 4, name: 'Ryan Reynolds' }],
      categories: [{ id: 4, name: 'Comedy' }],
      languages: [{ id: 1, name: 'English' }],
    },
    {
      id: 5,
      title: 'Epic Battle',
      description: 'An action-packed adventure with stunning visual effects.',
      releaseYear: 2024,
      rating: 8.3,
      price: 6.99,
      posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
      duration: 156,
      directors: ['Denis Villeneuve'],
      actors: [{ id: 5, name: 'Timothée Chalamet' }],
      categories: [{ id: 5, name: 'Action' }],
      languages: [{ id: 1, name: 'English' }],
    },
  ];

  constructor() {
    this.filmsSubject.next(this.mockFilms);
  }

  getFilms(filter?: FilmFilter): Observable<Film[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        let filtered = [...this.mockFilms];

        if (filter) {
          if (filter.title) {
            filtered = filtered.filter((f) =>
              f.title.toLowerCase().includes(filter.title!.toLowerCase())
            );
          }
          if (filter.minRating) {
            filtered = filtered.filter((f) => f.rating >= filter.minRating!);
          }
          if (filter.maxRating) {
            filtered = filtered.filter((f) => f.rating <= filter.maxRating!);
          }
          if (filter.minPrice !== undefined) {
            filtered = filtered.filter((f) => f.price >= filter.minPrice!);
          }
          if (filter.maxPrice !== undefined) {
            filtered = filtered.filter((f) => f.price <= filter.maxPrice!);
          }
          if (filter.year) {
            filtered = filtered.filter((f) => f.releaseYear === filter.year);
          }
        }

        this.filmsSubject.next(filtered);
        observer.next(filtered);
        observer.complete();
      }, 300);
    });
  }

  getFilmById(id: number): Observable<Film | undefined> {
    return new Observable((observer) => {
      setTimeout(() => {
        const film = this.mockFilms.find((f) => f.id === id);
        observer.next(film);
        observer.complete();
      }, 200);
    });
  }

  createFilm(request: FilmCreateRequest): Observable<Film> {
    return new Observable((observer) => {
      setTimeout(() => {
        const newFilm: Film = {
          id: Math.max(...this.mockFilms.map((f) => f.id)) + 1,
          ...request,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        this.mockFilms.push(newFilm);
        this.filmsSubject.next([...this.mockFilms]);
        observer.next(newFilm);
        observer.complete();
      }, 500);
    });
  }

  updateFilm(request: FilmUpdateRequest): Observable<Film> {
    return new Observable((observer) => {
      setTimeout(() => {
        const index = this.mockFilms.findIndex((f) => f.id === request.id);
        if (index !== -1) {
          this.mockFilms[index] = {
            ...this.mockFilms[index],
            ...request,
            updatedAt: new Date(),
          };
          this.filmsSubject.next([...this.mockFilms]);
          observer.next(this.mockFilms[index]);
        }
        observer.complete();
      }, 500);
    });
  }

  deleteFilm(id: number): Observable<void> {
    return new Observable((observer) => {
      setTimeout(() => {
        const index = this.mockFilms.findIndex((f) => f.id === id);
        if (index !== -1) {
          this.mockFilms.splice(index, 1);
          this.filmsSubject.next([...this.mockFilms]);
        }
        observer.complete();
      }, 300);
    });
  }

  getCategories(): Observable<Category[]> {
    return new Observable((observer) => {
      const categories: Category[] = [
        { id: 1, name: 'Science Fiction', description: 'Future-based stories' },
        { id: 2, name: 'Romance', description: 'Love stories' },
        { id: 3, name: 'Thriller', description: 'Suspenseful stories' },
        { id: 4, name: 'Comedy', description: 'Funny movies' },
        { id: 5, name: 'Action', description: 'Action-packed adventures' },
        { id: 6, name: 'Drama', description: 'Dramatic stories' },
        { id: 7, name: 'Horror', description: 'Scary movies' },
        { id: 8, name: 'Animation', description: 'Animated films' },
      ];
      observer.next(categories);
      observer.complete();
    });
  }

  getLanguages(): Observable<Language[]> {
    return new Observable((observer) => {
      const languages: Language[] = [
        { id: 1, name: 'English', code: 'en' },
        { id: 2, name: 'Spanish', code: 'es' },
        { id: 3, name: 'French', code: 'fr' },
        { id: 4, name: 'German', code: 'de' },
        { id: 5, name: 'Mandarin', code: 'zh' },
        { id: 6, name: 'Japanese', code: 'ja' },
        { id: 7, name: 'Hindi', code: 'hi' },
      ];
      observer.next(languages);
      observer.complete();
    });
  }

  getActors(): Observable<Actor[]> {
    return new Observable((observer) => {
      const actors: Actor[] = [
        { id: 1, name: 'Leonardo DiCaprio' },
        { id: 2, name: 'Emma Stone' },
        { id: 3, name: 'Tom Hardy' },
        { id: 4, name: 'Ryan Reynolds' },
        { id: 5, name: 'Timothée Chalamet' },
        { id: 6, name: 'Margot Robbie' },
        { id: 7, name: 'Christian Bale' },
      ];
      observer.next(actors);
      observer.complete();
    });
  }
}
