import type { GitProvider, Repository, Review, ReviewData } from '../types/index.js';
export declare class ReviewService {
    private provider;
    constructor(provider: GitProvider);
    getReviews(repo: Repository, prNumber: number): Promise<Review[]>;
    addReview(repo: Repository, prNumber: number, review: ReviewData): Promise<Review>;
}
//# sourceMappingURL=review-service.d.ts.map