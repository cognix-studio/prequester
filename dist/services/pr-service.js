export class PullRequestService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    async listPullRequests(repo, options) {
        return this.provider.listPullRequests(repo, options);
    }
    async getPullRequest(repo, number) {
        return this.provider.getPullRequest(repo, number);
    }
    async createPullRequest(repo, data) {
        return this.provider.createPullRequest(repo, data);
    }
    async updatePullRequest(repo, number, data) {
        return this.provider.updatePullRequest(repo, number, data);
    }
    async mergePullRequest(repo, number, options) {
        return this.provider.mergePullRequest(repo, number, options);
    }
    async closePullRequest(repo, number) {
        return this.provider.closePullRequest(repo, number);
    }
}
//# sourceMappingURL=pr-service.js.map