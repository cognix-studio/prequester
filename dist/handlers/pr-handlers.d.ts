import type { PullRequestService } from '../services/pr-service.js';
import type { ReviewService } from '../services/review-service.js';
export declare class PullRequestHandlers {
    private prService;
    private reviewService;
    constructor(prService: PullRequestService, reviewService: ReviewService);
    listPullRequests(args: unknown): Promise<import("../types/index.js").PullRequest[]>;
    getPullRequest(args: unknown): Promise<import("../types/index.js").PullRequest>;
    createPullRequest(args: unknown): Promise<import("../types/index.js").PullRequest>;
    updatePullRequest(args: unknown): Promise<import("../types/index.js").PullRequest>;
    mergePullRequest(args: unknown): Promise<{
        success: boolean;
        message: string;
    }>;
    closePullRequest(args: unknown): Promise<{
        success: boolean;
        message: string;
    }>;
    getReviews(args: unknown): Promise<import("../types/index.js").Review[]>;
    addReview(args: unknown): Promise<import("../types/index.js").Review>;
}
//# sourceMappingURL=pr-handlers.d.ts.map