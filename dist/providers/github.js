import { Octokit } from '@octokit/rest';
export class GitHubProvider {
    octokit;
    constructor(token) {
        this.octokit = new Octokit({ auth: token });
    }
    async listPullRequests(repo, options = {}) {
        const { data } = await this.octokit.pulls.list({
            owner: repo.owner,
            repo: repo.name,
            state: options.state || 'open',
            base: options.base,
            head: options.head
        });
        return data.map(this.mapPullRequest);
    }
    async getPullRequest(repo, number) {
        const { data } = await this.octokit.pulls.get({
            owner: repo.owner,
            repo: repo.name,
            pull_number: number
        });
        return this.mapPullRequest(data);
    }
    async createPullRequest(repo, data) {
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
    async updatePullRequest(repo, number, data) {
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
    async mergePullRequest(repo, number, options = {}) {
        await this.octokit.pulls.merge({
            owner: repo.owner,
            repo: repo.name,
            pull_number: number,
            commit_title: options.commitTitle,
            commit_message: options.commitMessage,
            merge_method: options.mergeMethod
        });
    }
    async closePullRequest(repo, number) {
        await this.octokit.pulls.update({
            owner: repo.owner,
            repo: repo.name,
            pull_number: number,
            state: 'closed'
        });
    }
    async getReviews(repo, number) {
        const { data } = await this.octokit.pulls.listReviews({
            owner: repo.owner,
            repo: repo.name,
            pull_number: number
        });
        return data.map(review => ({
            id: review.id,
            author: review.user?.login || 'unknown',
            state: review.state.toLowerCase(),
            body: review.body || '',
            submittedAt: review.submitted_at || new Date().toISOString()
        }));
    }
    async addReview(repo, number, review) {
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
            state: data.state.toLowerCase(),
            body: data.body || '',
            submittedAt: data.submitted_at || new Date().toISOString()
        };
    }
    mapPullRequest(pr) {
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
            labels: pr.labels?.map((label) => label.name) || []
        };
    }
}
//# sourceMappingURL=github.js.map