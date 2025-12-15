export interface PullRequest {
    id: number;
    number: number;
    title: string;
    description: string;
    state: 'open' | 'closed' | 'merged';
    author: string;
    sourceBranch: string;
    targetBranch: string;
    url: string;
    createdAt: string;
    updatedAt: string;
    mergeable: boolean;
    draft: boolean;
    labels: string[];
}
export interface Review {
    id: number;
    author: string;
    state: 'approved' | 'changes_requested' | 'commented';
    body: string;
    submittedAt: string;
}
export interface PullRequestComment {
    id: number;
    author: string;
    body: string;
    createdAt: string;
    path?: string;
    line?: number;
}
export interface Repository {
    owner: string;
    name: string;
    fullName: string;
}
export interface GitProvider {
    listPullRequests(repo: Repository, options?: ListPROptions): Promise<PullRequest[]>;
    getPullRequest(repo: Repository, number: number): Promise<PullRequest>;
    createPullRequest(repo: Repository, data: CreatePRData): Promise<PullRequest>;
    updatePullRequest(repo: Repository, number: number, data: UpdatePRData): Promise<PullRequest>;
    mergePullRequest(repo: Repository, number: number, options?: MergeOptions): Promise<void>;
    closePullRequest(repo: Repository, number: number): Promise<void>;
    getReviews(repo: Repository, number: number): Promise<Review[]>;
    addReview(repo: Repository, number: number, review: ReviewData): Promise<Review>;
}
export interface ListPROptions {
    state?: 'open' | 'closed' | 'all';
    author?: string;
    base?: string;
    head?: string;
}
export interface CreatePRData {
    title: string;
    body: string;
    head: string;
    base: string;
    draft?: boolean;
}
export interface UpdatePRData {
    title?: string;
    body?: string;
    state?: 'open' | 'closed';
}
export interface MergeOptions {
    commitTitle?: string;
    commitMessage?: string;
    mergeMethod?: 'merge' | 'squash' | 'rebase';
}
export interface ReviewData {
    body: string;
    event: 'APPROVE' | 'REQUEST_CHANGES' | 'COMMENT';
    comments?: Array<{
        path: string;
        line: number;
        body: string;
    }>;
}
//# sourceMappingURL=index.d.ts.map