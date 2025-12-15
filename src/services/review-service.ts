import type { GitProvider, Repository, Review, ReviewData } from '../types/index.js';

export class ReviewService {
  constructor(private provider: GitProvider) {}

  async getReviews(repo: Repository, prNumber: number): Promise<Review[]> {
    return this.provider.getReviews(repo, prNumber);
  }

  async addReview(repo: Repository, prNumber: number, review: ReviewData): Promise<Review> {
    return this.provider.addReview(repo, prNumber, review);
  }
}