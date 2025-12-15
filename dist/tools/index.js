import { z } from 'zod';
// Shared schemas
export const RepositorySchema = z.object({
    owner: z.string().describe('Repository owner/organization'),
    name: z.string().describe('Repository name')
});
export const ListPullRequestsSchema = z.object({
    repository: RepositorySchema,
    state: z.enum(['open', 'closed', 'all']).optional().describe('PR state filter'),
    author: z.string().optional().describe('Filter by author username'),
    base: z.string().optional().describe('Filter by base branch'),
    head: z.string().optional().describe('Filter by head branch')
});
export const GetPullRequestSchema = z.object({
    repository: RepositorySchema,
    number: z.number().describe('Pull request number')
});
export const CreatePullRequestSchema = z.object({
    repository: RepositorySchema,
    title: z.string().describe('Pull request title'),
    body: z.string().describe('Pull request description'),
    head: z.string().describe('Source branch name'),
    base: z.string().describe('Target branch name'),
    draft: z.boolean().optional().describe('Create as draft PR')
});
export const UpdatePullRequestSchema = z.object({
    repository: RepositorySchema,
    number: z.number().describe('Pull request number'),
    title: z.string().optional().describe('New title'),
    body: z.string().optional().describe('New description'),
    state: z.enum(['open', 'closed']).optional().describe('New state')
});
export const MergePullRequestSchema = z.object({
    repository: RepositorySchema,
    number: z.number().describe('Pull request number'),
    commitTitle: z.string().optional().describe('Merge commit title'),
    commitMessage: z.string().optional().describe('Merge commit message'),
    mergeMethod: z.enum(['merge', 'squash', 'rebase']).optional().describe('Merge method')
});
export const ClosePullRequestSchema = z.object({
    repository: RepositorySchema,
    number: z.number().describe('Pull request number')
});
export const GetReviewsSchema = z.object({
    repository: RepositorySchema,
    number: z.number().describe('Pull request number')
});
export const AddReviewSchema = z.object({
    repository: RepositorySchema,
    number: z.number().describe('Pull request number'),
    body: z.string().describe('Review comment body'),
    event: z.enum(['APPROVE', 'REQUEST_CHANGES', 'COMMENT']).describe('Review action'),
    comments: z.array(z.object({
        path: z.string().describe('File path'),
        line: z.number().describe('Line number'),
        body: z.string().describe('Comment text')
    })).optional().describe('Inline comments')
});
//# sourceMappingURL=index.js.map