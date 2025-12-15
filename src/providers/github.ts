import { Octokit } from '@octokit/rest';
import type {
  GitProvider,
  PullRequest,
  Review,
  Repository,
  ListPROptions,
  CreatePRData,
  UpdatePRData,
  MergeOptions,
  ReviewData
} from '../types/index.js';

export class GitHubProvider implements GitProvider {
  private octokit: Octokit;

  constructor(token: string) {
    this.octokit = new Octokit({ auth: token });
  }

  async listPullRequests(repo: Repository, options: ListPROptions = {}): Promise<PullRequest[]> {
    const { data } = await this.octokit.pulls.list({
      owner: repo.owner,
      repo: repo.name,
      state: options.state || 'open',
      base: options.base,
      head: options.head
    });

    return data.map(this.mapPullRequest);
  }

  async getPullRequest(repo: Repository, number: number): Promise<PullRequest> {
    const { data } = await this.octokit.pulls.get({
      owner: repo.owner,
      repo: repo.name,
      pull_number: number
    });

    return this.mapPullRequest(data);
  }

  async createPullRequest(repo: Repository, data: CreatePRData): Promise<PullRequest> {
    const { data: pr } = await this.octokit.pulls.create({
      owner: repo.owner,
      repo: repo.name,
      title: data.title,
      body: data.body,
      head: data.head,
      base: data.base,
      draft: data.draft
    });

    return this.mapPullRequest(pr);
  }

  async updatePullRequest(repo: Repository, number: number, data: UpdatePRData): Promise<PullRequest> {
    const { data: pr } = await this.octokit.pulls.update({
      owner: repo.owner,
      repo: repo.name,
      pull_number: number,
      title: data.title,
      body: data.body,
      state: data.state
    });

    return this.mapPullRequest(pr);
  }

  async mergePullRequest(repo: Repository, number: number, options: MergeOptions = {}): Promise<void> {
    await this.octokit.pulls.merge({
      owner: repo.owner,
      repo: repo.name,
      pull_number: number,
      commit_title: options.commitTitle,
      commit_message: options.commitMessage,
      merge_method: options.mergeMethod
    });
  }

  async closePullRequest(repo: Repository, number: number): Promise<void> {
    await this.octokit.pulls.update({
      owner: repo.owner,
      repo: repo.name,
      pull_number: number,
      state: 'closed'
    });
  }

  async getReviews(repo: Repository, number: number): Promise<Review[]> {
    const { data } = await this.octokit.pulls.listReviews({
      owner: repo.owner,
      repo: repo.name,
      pull_number: number
    });

    return data.map(review => ({
      id: review.id,
      author: review.user?.login || 'unknown',
      state: review.state.toLowerCase() as Review['state'],
      body: review.body || '',
      submittedAt: review.submitted_at || new Date().toISOString()
    }));
  }

  async addReview(repo: Repository, number: number, review: ReviewData): Promise<Review> {
    const { data } = await this.octokit.pulls.createReview({
      owner: repo.owner,
      repo: repo.name,
      pull_number: number,
      body: review.body,
      event: review.event,
      comments: review.comments
    });

    return {
      id: data.id,
      author: data.user?.login || 'unknown',
      state: data.state.toLowerCase() as Review['state'],
      body: data.body || '',
      submittedAt: data.submitted_at || new Date().toISOString()
    };
  }

  private mapPullRequest(pr: any): PullRequest {
    return {
      id: pr.id,
      number: pr.number,
      title: pr.title,
      description: pr.body || '',
      state: pr.merged ? 'merged' : pr.state,
      author: pr.user?.login || 'unknown',
      sourceBranch: pr.head.ref,
      targetBranch: pr.base.ref,
      url: pr.html_url,
      createdAt: pr.created_at,
      updatedAt: pr.updated_at,
      mergeable: pr.mergeable !== false,
      draft: pr.draft || false,
      labels: pr.labels?.map((label: any) => label.name) || []
    };
  }
}