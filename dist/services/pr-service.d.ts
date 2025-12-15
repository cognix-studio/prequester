import type { GitProvider, Repository, PullRequest, CreatePRData, UpdatePRData, MergeOptions, ListPROptions } from '../types/index.js';
export declare class PullRequestService {
    private provider;
    constructor(provider: GitProvider);
    listPullRequests(repo: Repository, options?: ListPROptions): Promise<PullRequest[]>;
    getPullRequest(repo: Repository, number: number): Promise<PullRequest>;
    createPullRequest(repo: Repository, data: CreatePRData): Promise<PullRequest>;
    updatePullRequest(repo: Repository, number: number, data: UpdatePRData): Promise<PullRequest>;
    mergePullRequest(repo: Repository, number: number, options?: MergeOptions): Promise<void>;
    closePullRequest(repo: Repository, number: number): Promise<void>;
}
//# sourceMappingURL=pr-service.d.ts.map