# Prequester

A production-ready MCP (Model Context Protocol) server for managing pull requests across multiple Git providers. Built with TypeScript and designed for seamless integration with MCP clients like Kiro IDE and Claude Desktop.

## 🚀 Features

- **Multi-Provider Support**: GitHub and Bitbucket with unified interface
- **Complete PR Management**: List, create, update, merge, and close pull requests
- **Review System**: Add reviews, approvals, and comments
- **Type-Safe**: Full TypeScript implementation with Zod validation
- **MCP Compliant**: Follows Model Context Protocol specifications
- **Extensible Architecture**: Easy to add new Git providers

## 📦 Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd prequester
npm install
```

2. **Build the project:**
```bash
npm run build
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file or set environment variables:

**For GitHub:**
```bash
GIT_PROVIDER=github
GITHUB_TOKEN=your_github_personal_access_token
```

**For Bitbucket:**
```bash
GIT_PROVIDER=bitbucket
BITBUCKET_USERNAME=your_bitbucket_username
BITBUCKET_APP_PASSWORD=your_bitbucket_app_password
```

### Getting Credentials

**GitHub Personal Access Token:**
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token with `repo` scope
3. Copy the token to your environment

**Bitbucket App Password:**
1. Go to Bitbucket Settings → App passwords
2. Create new app password with `Repositories: Read/Write` permissions
3. Use your username and app password

## 🧪 Testing

### Quick Test (No credentials required)
```bash
npm run test
```
Validates MCP protocol and tool registration.

### API Integration Test (Requires credentials)
```bash
# Set your credentials first
export GITHUB_TOKEN=your_token
npm run test:api
```

### Development Mode
```bash
npm run dev
```

## 🔧 Available MCP Tools

| Tool | Description | Parameters |
|------|-------------|------------|
| `list_pull_requests` | List PRs with filtering options | `repository`, `state`, `author`, `base`, `head` |
| `get_pull_request` | Get detailed PR information | `repository`, `number` |
| `create_pull_request` | Create a new pull request | `repository`, `title`, `body`, `head`, `base`, `draft` |
| `merge_pull_request` | Merge PR with merge options | `repository`, `number`, `mergeMethod` |
| `add_review` | Submit PR review/approval | `repository`, `number`, `body`, `event` |

### Example Tool Usage

**List Open Pull Requests:**
```json
{
  "name": "list_pull_requests",
  "arguments": {
    "repository": {
      "owner": "octocat",
      "name": "Hello-World"
    },
    "state": "open"
  }
}
```

**Create Pull Request:**
```json
{
  "name": "create_pull_request",
  "arguments": {
    "repository": {
      "owner": "your-username",
      "name": "your-repo"
    },
    "title": "Add new feature",
    "body": "This PR adds a new feature",
    "head": "feature-branch",
    "base": "main"
  }
}
```

## 🔌 MCP Client Integration

### Kiro IDE Configuration

Add to your MCP configuration file:

```json
{
  "mcpServers": {
    "prequester": {
      "command": "node",
      "args": ["/path/to/prequester/dist/server.js"],
      "env": {
        "GIT_PROVIDER": "github",
        "GITHUB_TOKEN": "your_token_here"
      }
    }
  }
}
```

### Claude Desktop Configuration

Add to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "prequester": {
      "command": "node",
      "args": ["/path/to/prequester/dist/server.js"],
      "env": {
        "GIT_PROVIDER": "github",
        "GITHUB_TOKEN": "your_token_here"
      }
    }
  }
}
```

## 🏗️ Architecture

```
src/
├── server.ts              # MCP server entry point
├── types/index.ts         # TypeScript interfaces
├── providers/             # Git provider implementations
│   ├── index.ts          # Provider factory
│   ├── github.ts         # GitHub API integration
│   └── bitbucket.ts      # Bitbucket API integration
├── services/              # Business logic services
│   ├── pr-service.ts     # Pull request operations
│   └── review-service.ts # Review management
├── handlers/              # MCP request handlers
│   └── pr-handlers.ts    # Tool implementation
└── tools/index.ts         # Zod validation schemas
```

## 🔄 Provider Differences

### GitHub
- **Authentication**: Personal Access Tokens
- **Features**: Full support for draft PRs, labels, detailed reviews
- **API**: GitHub REST API v4
- **Rate Limits**: 5,000 requests/hour (authenticated)

### Bitbucket
- **Authentication**: Username + App Password
- **Features**: Adapted for Bitbucket's approval-based review system
- **API**: Bitbucket REST API v2.0
- **Rate Limits**: 1,000 requests/hour
- **Notes**: 
  - PR numbers are PR IDs
  - No draft PR concept
  - Reviews work as approvals/comments

## 🚀 Development

### Adding New Providers

1. Create new provider class implementing `GitProvider` interface
2. Add to provider factory in `src/providers/index.ts`
3. Update environment variable handling in `src/server.ts`

### Running Tests

```bash
# Protocol validation
npm run test

# API integration (requires credentials)
npm run test:api

# Build and test
npm run test:build
```

### Scripts

- `npm run build` - Compile TypeScript
- `npm run dev` - Development mode with hot reload
- `npm run start` - Production mode
- `npm run test` - Basic protocol test
- `npm run test:api` - API integration test

## 📚 Documentation

- [TESTING.md](./TESTING.md) - Comprehensive testing guide
- [.env.example](./.env.example) - Environment configuration template

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Troubleshooting

### Common Issues

**"Cannot find module" errors:**
- Run `npm install` to install dependencies
- Ensure Node.js version 18+ is installed

**Authentication failures:**
- Verify token/credentials are correct
- Check token permissions (GitHub needs `repo` scope)
- Ensure app password has repository permissions (Bitbucket)

**Rate limiting:**
- GitHub: 5,000 requests/hour for authenticated users
- Bitbucket: 1,000 requests/hour
- Consider implementing request caching for high-volume usage

**MCP client connection issues:**
- Verify the server path in MCP configuration
- Check environment variables are properly set
- Ensure the server builds without errors (`npm run build`)

For more detailed troubleshooting, see [TESTING.md](./TESTING.md).