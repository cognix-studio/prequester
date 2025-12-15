#!/usr/bin/env node

/**
 * Simple MCP client for testing prequester server
 * This simulates how an MCP client would interact with our server
 */

import { spawn } from 'child_process';
import { createInterface } from 'readline';

class MCPTestClient {
  constructor() {
    this.requestId = 1;
    this.server = null;
  }

  async startServer() {
    console.log('🚀 Starting prequester MCP server...');
    
    // Start the server process
    this.server = spawn('npm', ['run', 'dev'], {
      stdio: ['pipe', 'pipe', 'inherit'],
      env: {
        ...process.env,
        // Set test environment variables
        GIT_PROVIDER: process.env.GIT_PROVIDER || 'github',
        GITHUB_TOKEN: process.env.GITHUB_TOKEN || 'test_token',
        BITBUCKET_USERNAME: process.env.BITBUCKET_USERNAME || 'test_user',
        BITBUCKET_APP_PASSWORD: process.env.BITBUCKET_APP_PASSWORD || 'test_password'
      }
    });

    // Handle server output
    this.server.stdout.on('data', (data) => {
      const response = data.toString().trim();
      if (response) {
        try {
          const parsed = JSON.parse(response);
          console.log('📨 Server response:', JSON.stringify(parsed, null, 2));
        } catch (e) {
          console.log('📨 Server output:', response);
        }
      }
    });

    this.server.on('error', (error) => {
      console.error('❌ Server error:', error);
    });

    // Wait a bit for server to start
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  sendRequest(method, params = {}) {
    const request = {
      jsonrpc: '2.0',
      id: this.requestId++,
      method,
      params
    };

    console.log('📤 Sending request:', JSON.stringify(request, null, 2));
    this.server.stdin.write(JSON.stringify(request) + '\n');
  }

  async testListTools() {
    console.log('\n🔧 Testing list_tools...');
    this.sendRequest('tools/list');
  }

  async testListPullRequests() {
    console.log('\n📋 Testing list_pull_requests...');
    this.sendRequest('tools/call', {
      name: 'list_pull_requests',
      arguments: {
        repository: {
          owner: 'octocat',
          name: 'Hello-World'
        },
        state: 'open'
      }
    });
  }

  async testGetPullRequest() {
    console.log('\n📄 Testing get_pull_request...');
    this.sendRequest('tools/call', {
      name: 'get_pull_request',
      arguments: {
        repository: {
          owner: 'octocat',
          name: 'Hello-World'
        },
        number: 1
      }
    });
  }

  async runTests() {
    try {
      await this.startServer();
      
      console.log('\n🧪 Running MCP tests...\n');
      
      await this.testListTools();
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      await this.testListPullRequests();
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      await this.testGetPullRequest();
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('\n✅ Tests completed! Check the responses above.');
      console.log('💡 Note: API calls may fail without valid credentials, but the MCP protocol should work.');
      
    } catch (error) {
      console.error('❌ Test failed:', error);
    } finally {
      if (this.server) {
        this.server.kill();
      }
      process.exit(0);
    }
  }
}

// Run tests
const client = new MCPTestClient();
client.runTests();