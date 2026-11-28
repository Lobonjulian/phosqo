export interface Testimonial {
  readonly id: string;
  readonly rating: 1 | 2 | 3 | 4 | 5;
  readonly quote: string;
  readonly author: string;
  readonly city: string;
  readonly avatar?: string;
}
