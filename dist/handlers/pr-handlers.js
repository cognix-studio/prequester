import { ListPullRequestsSchema, GetPullRequestSchema, CreatePullRequestSchema, UpdatePullRequestSchema, MergePullRequestSchema, ClosePullRequestSchema, GetReviewsSchema, AddReviewSchema } from '../tools/index.js';
export class PullRequestHandlers {
    prService;
    reviewService;
    constructor(prService, reviewService) {
        this.prService = prService;
        this.reviewService = reviewService;
    }
    async listPullRequests(args) {
        const { repository, ...options } = ListPullRequestsSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        return this.prService.listPullRequests(fullRepo, options);
    }
    async getPullRequest(args) {
        const { repository, number } = GetPullRequestSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        return this.prService.getPullRequest(fullRepo, number);
    }
    async createPullRequest(args) {
        const { repository, ...data } = CreatePullRequestSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        return this.prService.createPullRequest(fullRepo, data);
    }
    async updatePullRequest(args) {
        const { repository, number, ...data } = UpdatePullRequestSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        return this.prService.updatePullRequest(fullRepo, number, data);
    }
    async mergePullRequest(args) {
        const { repository, number, ...options } = MergePullRequestSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        await this.prService.mergePullRequest(fullRepo, number, options);
        return { success: true, message: `Pull request #${number} merged successfully` };
    }
    async closePullRequest(args) {
        const { repository, number } = ClosePullRequestSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        await this.prService.closePullRequest(fullRepo, number);
        return { success: true, message: `Pull request #${number} closed successfully` };
    }
    async getReviews(args) {
        const { repository, number } = GetReviewsSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        return this.reviewService.getReviews(fullRepo, number);
    }
    async addReview(args) {
        const { repository, number, ...reviewData } = AddReviewSchema.parse(args);
        const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
        return this.reviewService.addReview(fullRepo, number, reviewData);
    }
}
//# sourceMappingURL=pr-handlers.js.map