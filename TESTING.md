# Testing Prequester MCP Server

## Quick Start Testing

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Copy the example environment file and configure it:
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Run Automated Tests
```bash
# Test with TypeScript compilation
npm run test:build

# Or test directly (faster for development)
npm run test
```

## Manual Testing Steps

### Step 1: Basic Server Startup
```bash
# Test if server starts without errors
npm run dev
```
You should see: `Prequester MCP server running on stdio`

### Step 2: Test MCP Protocol
The server communicates via JSON-RPC over stdio. Test with manual requests:

```bash
# In one terminal, start the server
npm run dev

# In another terminal, send test requests
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | npm run dev
```

### Step 3: Test with Real Credentials

**For GitHub:**
1. Create a personal access token at https://github.com/settings/tokens
2. Set environment variables:
```bash
export GIT_PROVIDER=github
export GITHUB_TOKEN=your_token_here
```

**For Bitbucket:**
1. Create an app password at https://bitbucket.org/account/settings/app-passwords/
2. Set environment variables:
```bash
export GIT_PROVIDER=bitbucket
export BITBUCKET_USERNAME=your_username
export BITBUCKET_APP_PASSWORD=your_app_password
```

### Step 4: Test Individual Tools

**List Pull Requests:**
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_pull_requests",
    "arguments": {
      "repository": {
        "owner": "your-username",
        "name": "your-repo"
      },
      "state": "open"
    }
  }
}
```

**Get Specific PR:**
```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "get_pull_request",
    "arguments": {
      "repository": {
        "owner": "your-username",
        "name": "your-repo"
      },
      "number": 1
    }
  }
}
```

## Integration Testing with MCP Clients

### Test with Kiro IDE
1. Add to your MCP configuration:
```json
{
  "mcpServers": {
    "prequester": {
      "command": "node",
      "args": ["path/to/prequester/dist/server.js"],
      "env": {
        "GIT_PROVIDER": "github",
        "GITHUB_TOKEN": "your_token"
      }
    }
  }
}
```

2. Restart Kiro and test the tools in chat

### Test with Claude Desktop
Add similar configuration to Claude's MCP settings and test the tools.

## Troubleshooting

### Common Issues

**"Cannot find module" errors:**
- Run `npm install` to ensure all dependencies are installed
- Check that you're using Node.js 18+

**Authentication errors:**
- Verify your tokens/credentials are correct
- Check token permissions (GitHub tokens need repo access)
- For Bitbucket, ensure app password has repository permissions

**API rate limits:**
- GitHub: 5000 requests/hour for authenticated users
- Bitbucket: 1000 requests/hour

**Provider-specific issues:**
- GitHub: Some repos may be private or not exist
- Bitbucket: PR numbers are actually PR IDs (different from GitHub)

### Debug Mode
Set environment variable for verbose logging:
```bash
export DEBUG=prequester:*
npm run dev
```

## Test Repositories

For safe testing, use these public repositories:
- GitHub: `octocat/Hello-World`
- Bitbucket: `atlassian/localstack` (if testing Bitbucket)

## Expected Responses

**Successful tool list:**
```json
{
  "tools": [
    {
      "name": "list_pull_requests",
      "description": "List pull requests in a repository",
      "inputSchema": { ... }
    }
  ]
}
```

**Successful PR list:**
```json
[
  {
    "id": 1,
    "number": 1,
    "title": "Test PR",
    "state": "open",
    "author": "username",
    ...
  }
]
```