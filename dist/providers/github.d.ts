import type { GitProvider, PullRequest, Review, Repository, ListPROptions, CreatePRData, UpdatePRData, MergeOptions, ReviewData } from '../types/index.js';
export declare class GitHubProvider implements GitProvider {
    private octokit;
    constructor(token: string);
    listPullRequests(repo: Repository, options?: ListPROptions): Promise<PullRequest[]>;
    getPullRequest(repo: Repository, number: number): Promise<PullRequest>;
    createPullRequest(repo: Repository, data: CreatePRData): Promise<PullRequest>;
    updatePullRequest(repo: Repository, number: number, data: UpdatePRData): Promise<PullRequest>;
    mergePullRequest(repo: Repository, number: number, options?: MergeOptions): Promise<void>;
    closePullRequest(repo: Repository, number: number): Promise<void>;
    getReviews(repo: Repository, number: number): Promise<Review[]>;
    addReview(repo: Repository, number: number, review: ReviewData): Promise<Review>;
    private mapPullRequest;
}
//# sourceMappingURL=github.d.ts.map