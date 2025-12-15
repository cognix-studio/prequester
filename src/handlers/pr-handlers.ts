import type { PullRequestService } from '../services/pr-service.js';
import type { ReviewService } from '../services/review-service.js';
import {
  ListPullRequestsSchema,
  GetPullRequestSchema,
  CreatePullRequestSchema,
  UpdatePullRequestSchema,
  MergePullRequestSchema,
  ClosePullRequestSchema,
  GetReviewsSchema,
  AddReviewSchema
} from '../tools/index.js';

export class PullRequestHandlers {
  constructor(
    private prService: PullRequestService,
    private reviewService: ReviewService
  ) {}

  async listPullRequests(args: unknown) {
    const { repository, ...options } = ListPullRequestsSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    return this.prService.listPullRequests(fullRepo, options);
  }

  async getPullRequest(args: unknown) {
    const { repository, number } = GetPullRequestSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    return this.prService.getPullRequest(fullRepo, number);
  }

  async createPullRequest(args: unknown) {
    const { repository, ...data } = CreatePullRequestSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    return this.prService.createPullRequest(fullRepo, data);
  }

  async updatePullRequest(args: unknown) {
    const { repository, number, ...data } = UpdatePullRequestSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    return this.prService.updatePullRequest(fullRepo, number, data);
  }

  async mergePullRequest(args: unknown) {
    const { repository, number, ...options } = MergePullRequestSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    await this.prService.mergePullRequest(fullRepo, number, options);
    return { success: true, message: `Pull request #${number} merged successfully` };
  }

  async closePullRequest(args: unknown) {
    const { repository, number } = ClosePullRequestSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    await this.prService.closePullRequest(fullRepo, number);
    return { success: true, message: `Pull request #${number} closed successfully` };
  }

  async getReviews(args: unknown) {
    const { repository, number } = GetReviewsSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    return this.reviewService.getReviews(fullRepo, number);
  }

  async addReview(args: unknown) {
    const { repository, number, ...reviewData } = AddReviewSchema.parse(args);
    const fullRepo = { ...repository, fullName: `${repository.owner}/${repository.name}` };
    return this.reviewService.addReview(fullRepo, number, reviewData);
  }
}