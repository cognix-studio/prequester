import axios, { AxiosInstance } from 'axios';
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

export class BitbucketProvider implements GitProvider {
  private api: AxiosInstance;

  constructor(username: string, appPassword: string) {
    this.api = axios.create({
      baseURL: 'https://api.bitbucket.org/2.0',
      auth: {
        username,
        password: appPassword
      },
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
  }

  async listPullRequests(repo: Repository, options: ListPROptions = {}): Promise<PullRequest[]> {
    const params: any = {};
    
    if (options.state) {
      params.state = options.state === 'all' ? undefined : options.state.toUpperCase();
    }
    
    if (options.author) {
      params.q = `author.username="${options.author}"`;
    }

    const { data } = await this.api.get(
      `/repositories/${repo.owner}/${repo.name}/pullrequests`,
      { params }
    );

    return data.values.map(this.mapPullRequest);
  }

  async getPullRequest(repo: Repository, number: number): Promise<PullRequest> {
    const { data } = await this.api.get(
      `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}`
    );

    return this.mapPullRequest(data);
  }

  async createPullRequest(repo: Repository, data: CreatePRData): Promise<PullRequest> {
    const payload = {
      title: data.title,
      description: data.body,
      source: {
        branch: {
          name: data.head
        }
      },
      destination: {
        branch: {
          name: data.base
        }
      }
    };

    const { data: pr } = await this.api.post(
      `/repositories/${repo.owner}/${repo.name}/pullrequests`,
      payload
    );

    return this.mapPullRequest(pr);
  }

  async updatePullRequest(repo: Repository, number: number, data: UpdatePRData): Promise<PullRequest> {
    const payload: any = {};
    
    if (data.title) payload.title = data.title;
    if (data.body) payload.description = data.body;
    if (data.state) payload.state = data.state.toUpperCase();

    const { data: pr } = await this.api.put(
      `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}`,
      payload
    );

    return this.mapPullRequest(pr);
  }

  async mergePullRequest(repo: Repository, number: number, options: MergeOptions = {}): Promise<void> {
    const payload: any = {};
    
    if (options.commitMessage) {
      payload.message = options.commitMessage;
    }
    
    // Bitbucket merge strategies: merge_commit, squash, fast_forward
    if (options.mergeMethod) {
      const strategyMap = {
        'merge': 'merge_commit',
        'squash': 'squash',
        'rebase': 'fast_forward'
      };
      payload.merge_strategy = strategyMap[options.mergeMethod] || 'merge_commit';
    }

    await this.api.post(
      `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}/merge`,
      payload
    );
  }

  async closePullRequest(repo: Repository, number: number): Promise<void> {
    await this.api.post(
      `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}/decline`
    );
  }

  async getReviews(repo: Repository, number: number): Promise<Review[]> {
    // Bitbucket doesn't have a direct reviews endpoint like GitHub
    // We'll get participants and their approval status
    const { data } = await this.api.get(
      `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}`
    );

    const reviews: Review[] = [];
    
    if (data.participants) {
      for (const participant of data.participants) {
        if (participant.approved !== undefined) {
          reviews.push({
            id: Math.random(), // Bitbucket doesn't provide review IDs
            author: participant.user.username,
            state: participant.approved ? 'approved' : 'commented',
            body: '', // Bitbucket doesn't store review body in participants
            submittedAt: new Date().toISOString()
          });
        }
      }
    }

    return reviews;
  }

  async addReview(repo: Repository, number: number, review: ReviewData): Promise<Review> {
    // Bitbucket handles reviews differently - we'll approve/request changes
    if (review.event === 'APPROVE') {
      await this.api.put(
        `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}/approve`
      );
    } else if (review.event === 'REQUEST_CHANGES') {
      // Bitbucket doesn't have explicit "request changes" - we'll add a comment
      await this.api.post(
        `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}/comments`,
        { content: { raw: review.body } }
      );
    }

    // Add general comment if provided
    if (review.body) {
      await this.api.post(
        `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}/comments`,
        { content: { raw: review.body } }
      );
    }

    // Add inline comments if provided
    if (review.comments) {
      for (const comment of review.comments) {
        await this.api.post(
          `/repositories/${repo.owner}/${repo.name}/pullrequests/${number}/comments`,
          {
            content: { raw: comment.body },
            inline: {
              path: comment.path,
              to: comment.line
            }
          }
        );
      }
    }

    return {
      id: Math.random(),
      author: 'current_user', // Would need to get current user info
      state: review.event === 'APPROVE' ? 'approved' : 'commented',
      body: review.body,
      submittedAt: new Date().toISOString()
    };
  }

  private mapPullRequest(pr: any): PullRequest {
    return {
      id: pr.id,
      number: pr.id, // Bitbucket uses ID as the PR number
      title: pr.title,
      description: pr.description || '',
      state: pr.state?.toLowerCase() === 'merged' ? 'merged' : 
             pr.state?.toLowerCase() === 'declined' ? 'closed' : 'open',
      author: pr.author?.username || 'unknown',
      sourceBranch: pr.source?.branch?.name || '',
      targetBranch: pr.destination?.branch?.name || '',
      url: pr.links?.html?.href || '',
      createdAt: pr.created_on,
      updatedAt: pr.updated_on,
      mergeable: pr.state !== 'DECLINED',
      draft: false, // Bitbucket doesn't have draft PRs in the same way
      labels: [] // Bitbucket doesn't have labels on PRs by default
    };
  }
}