#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { createProvider } from './providers/index.js';
import { PullRequestService } from './services/pr-service.js';
import { ReviewService } from './services/review-service.js';
import { PullRequestHandlers } from './handlers/pr-handlers.js';
class PrequesterServer {
    server;
    handlers;
    constructor() {
        this.server = new Server({
            name: 'prequester',
            version: '1.0.0',
        }, {
            capabilities: {
                tools: {},
            },
        });
        // Initialize services
        const provider = this.createGitProvider();
        const prService = new PullRequestService(provider);
        const reviewService = new ReviewService(provider);
        this.handlers = new PullRequestHandlers(prService, reviewService);
        this.setupHandlers();
    }
    createGitProvider() {
        const providerType = (process.env.GIT_PROVIDER || 'github');
        const config = {
            type: providerType,
            credentials: {}
        };
        if (providerType === 'github') {
            const token = process.env.GITHUB_TOKEN;
            if (!token) {
                throw new Error('GITHUB_TOKEN environment variable is required for GitHub provider');
            }
            config.credentials.github = { token };
        }
        else if (providerType === 'bitbucket') {
            const username = process.env.BITBUCKET_USERNAME;
            const appPassword = process.env.BITBUCKET_APP_PASSWORD;
            if (!username || !appPassword) {
                throw new Error('BITBUCKET_USERNAME and BITBUCKET_APP_PASSWORD environment variables are required for Bitbucket provider');
            }
            config.credentials.bitbucket = { username, appPassword };
        }
        return createProvider(config);
    }
    setupHandlers() {
        this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
            tools: [
                {
                    name: 'list_pull_requests',
                    description: 'List pull requests in a repository',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            repository: {
                                type: 'object',
                                properties: {
                                    owner: { type: 'string', description: 'Repository owner' },
                                    name: { type: 'string', description: 'Repository name' }
                                },
                                required: ['owner', 'name']
                            },
                            state: { type: 'string', enum: ['open', 'closed', 'all'], description: 'PR state filter' },
                            author: { type: 'string', description: 'Filter by author' },
                            base: { type: 'string', description: 'Filter by base branch' },
                            head: { type: 'string', description: 'Filter by head branch' }
                        },
                        required: ['repository']
                    }
                },
                {
                    name: 'get_pull_request',
                    description: 'Get detailed information about a specific pull request',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            repository: {
                                type: 'object',
                                properties: {
                                    owner: { type: 'string' },
                                    name: { type: 'string' }
                                },
                                required: ['owner', 'name']
                            },
                            number: { type: 'number', description: 'Pull request number' }
                        },
                        required: ['repository', 'number']
                    }
                },
                {
                    name: 'create_pull_request',
                    description: 'Create a new pull request',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            repository: {
                                type: 'object',
                                properties: {
                                    owner: { type: 'string' },
                                    name: { type: 'string' }
                                },
                                required: ['owner', 'name']
                            },
                            title: { type: 'string', description: 'PR title' },
                            body: { type: 'string', description: 'PR description' },
                            head: { type: 'string', description: 'Source branch' },
                            base: { type: 'string', description: 'Target branch' },
                            draft: { type: 'boolean', description: 'Create as draft' }
                        },
                        required: ['repository', 'title', 'body', 'head', 'base']
                    }
                },
                {
                    name: 'merge_pull_request',
                    description: 'Merge a pull request',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            repository: {
                                type: 'object',
                                properties: {
                                    owner: { type: 'string' },
                                    name: { type: 'string' }
                                },
                                required: ['owner', 'name']
                            },
                            number: { type: 'number', description: 'Pull request number' },
                            mergeMethod: { type: 'string', enum: ['merge', 'squash', 'rebase'] }
                        },
                        required: ['repository', 'number']
                    }
                },
                {
                    name: 'add_review',
                    description: 'Add a review to a pull request',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            repository: {
                                type: 'object',
                                properties: {
                                    owner: { type: 'string' },
                                    name: { type: 'string' }
                                },
                                required: ['owner', 'name']
                            },
                            number: { type: 'number', description: 'Pull request number' },
                            body: { type: 'string', description: 'Review comment' },
                            event: { type: 'string', enum: ['APPROVE', 'REQUEST_CHANGES', 'COMMENT'] }
                        },
                        required: ['repository', 'number', 'body', 'event']
                    }
                }
            ]
        }));
        this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            try {
                let result;
                switch (name) {
                    case 'list_pull_requests':
                        result = await this.handlers.listPullRequests(args);
                        break;
                    case 'get_pull_request':
                        result = await this.handlers.getPullRequest(args);
                        break;
                    case 'create_pull_request':
                        result = await this.handlers.createPullRequest(args);
                        break;
                    case 'merge_pull_request':
                        result = await this.handlers.mergePullRequest(args);
                        break;
                    case 'add_review':
                        result = await this.handlers.addReview(args);
                        break;
                    default:
                        throw new Error(`Unknown tool: ${name}`);
                }
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2)
                        }
                    ]
                };
            }
            catch (error) {
                return {
                    content: [
                        {
                            type: 'text',
                            text: `Error: ${error instanceof Error ? error.message : String(error)}`
                        }
                    ],
                    isError: true
                };
            }
        });
    }
    async run() {
        const transport = new StdioServerTransport();
        await this.server.connect(transport);
        console.error('Prequester MCP server running on stdio');
    }
}
const server = new PrequesterServer();
server.run().catch(console.error);
//# sourceMappingURL=server.js.map