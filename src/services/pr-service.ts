import type { GitProvider, Repository, PullRequest, CreatePRData, UpdatePRData, MergeOptions, ListPROptions } from '../types/index.js';

export class PullRequestService {
  constructor(private provider: GitProvider) {}

  async listPullRequests(repo: Repository, options?: ListPROptions): Promise<PullRequest[]> {
    return this.provider.listPullRequests(repo, options);
  }

  async getPullRequest(repo: Repository, number: number): Promise<PullRequest> {
    return this.provider.getPullRequest(repo, number);
  }

  async createPullRequest(repo: Repository, data: CreatePRData): Promise<PullRequest> {
    return this.provider.createPullRequest(repo, data);
  }

  async updatePullRequest(repo: Repository, number: number, data: UpdatePRData): Promise<PullRequest> {
    return this.provider.updatePullRequest(repo, number, data);
  }

  async mergePullRequest(repo: Repository, number: number, options?: MergeOptions): Promise<void> {
    return this.provider.mergePullRequest(repo, number, options);
  }

  async closePullRequest(repo: Repository, number: number): Promise<void> {
    return this.provider.closePullRequest(repo, number);
  }
}