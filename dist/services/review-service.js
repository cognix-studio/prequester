export class ReviewService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    async getReviews(repo, prNumber) {
        return this.provider.getReviews(repo, prNumber);
    }
    async addReview(repo, prNumber, review) {
        return this.provider.addReview(repo, prNumber, review);
    }
}
//# sourceMappingURL=review-service.js.map