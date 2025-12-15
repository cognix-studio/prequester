#!/usr/bin/env node

/**
 * Test with actual API calls (requires valid credentials)
 */

import { spawn } from 'child_process';

console.log('🧪 Testing prequester with API calls...\n');

// Check if we have credentials
const hasGitHubToken = process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN !== 'test_token_will_fail_but_server_should_start';
const hasBitbucketCreds = process.env.BITBUCKET_USERNAME && process.env.BITBUCKET_APP_PASSWORD;

if (!hasGitHubToken && !hasBitbucketCreds) {
  console.log('⚠️  No valid credentials found.');
  console.log('Set GITHUB_TOKEN or BITBUCKET_USERNAME + BITBUCKET_APP_PASSWORD to test API calls.');
  console.log('This test will demonstrate the protocol but API calls will fail.\n');
}

// Use GitHub by default, or Bitbucket if GitHub token not available
const provider = hasGitHubToken ? 'github' : 'bitbucket';
process.env.GIT_PROVIDER = provider;

console.log(`Using ${provider} provider`);

const server = spawn('node', ['dist/server.js'], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: process.env
});

let requestId = 1;

function sendRequest(method, params = {}) {
  const request = {
    jsonrpc: '2.0',
    id: requestId++,
    method,
    params
  };
  
  console.log(`\n📤 Sending: ${method}`);
  console.log(JSON.stringify(request, null, 2));
  server.stdin.write(JSON.stringify(request) + '\n');
}

server.stderr.on('data', (data) => {
  const output = data.toString();
  if (output.includes('running on stdio')) {
    console.log('✅ Server started!\n');
    
    // Test sequence
    setTimeout(() => {
      console.log('='.repeat(50));
      console.log('Testing list_pull_requests on a public repo...');
      
      const repo = provider === 'github' 
        ? { owner: 'octocat', name: 'Hello-World' }
        : { owner: 'atlassian', name: 'localstack' };
      
      sendRequest('tools/call', {
        name: 'list_pull_requests',
        arguments: {
          repository: repo,
          state: 'all'
        }
      });
    }, 1000);
    
    setTimeout(() => {
      console.log('\n' + '='.repeat(50));
      console.log('Testing get_pull_request...');
      
      const repo = provider === 'github' 
        ? { owner: 'octocat', name: 'Hello-World' }
        : { owner: 'atlassian', name: 'localstack' };
      
      sendRequest('tools/call', {
        name: 'get_pull_request',
        arguments: {
          repository: repo,
          number: 1
        }
      });
    }, 3000);
  }
});

server.stdout.on('data', (data) => {
  const response = data.toString().trim();
  if (response) {
    try {
      const parsed = JSON.parse(response);
      console.log('\n📨 Response:');
      
      if (parsed.result) {
        if (Array.isArray(parsed.result)) {
          console.log(`✅ Got ${parsed.result.length} items`);
          if (parsed.result.length > 0) {
            console.log('First item:', JSON.stringify(parsed.result[0], null, 2));
          }
        } else {
          console.log(JSON.stringify(parsed.result, null, 2));
        }
      } else if (parsed.error) {
        console.log('❌ Error:', parsed.error.message);
      }
    } catch (e) {
      console.log('Raw response:', response);
    }
  }
});

server.on('error', (error) => {
  console.error('❌ Server error:', error);
});

// Cleanup after 10 seconds
setTimeout(() => {
  console.log('\n🏁 Test completed!');
  console.log('\nTo test with real credentials:');
  console.log('export GITHUB_TOKEN=your_token');
  console.log('# or');
  console.log('export BITBUCKET_USERNAME=your_username');
  console.log('export BITBUCKET_APP_PASSWORD=your_app_password');
  
  server.kill();
  process.exit(0);
}, 10000);