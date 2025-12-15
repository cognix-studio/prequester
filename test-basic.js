#!/usr/bin/env node

/**
 * Basic test to verify the server starts and responds to list_tools
 */

import { spawn } from 'child_process';

console.log('🧪 Testing prequester MCP server...\n');

// Set test environment variables
process.env.GIT_PROVIDER = 'github';
process.env.GITHUB_TOKEN = 'test_token_will_fail_but_server_should_start';

console.log('1. Starting server...');
const server = spawn('node', ['dist/server.js'], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: process.env
});

let serverReady = false;

server.stderr.on('data', (data) => {
  const output = data.toString();
  console.log('Server stderr:', output);
  if (output.includes('running on stdio')) {
    serverReady = true;
    console.log('✅ Server started successfully!\n');
    
    console.log('2. Testing list_tools request...');
    const request = {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/list'
    };
    
    server.stdin.write(JSON.stringify(request) + '\n');
  }
});

server.stdout.on('data', (data) => {
  const response = data.toString().trim();
  if (response) {
    try {
      const parsed = JSON.parse(response);
      console.log('✅ Received valid JSON response:');
      console.log(JSON.stringify(parsed, null, 2));
      
      if (parsed.result && parsed.result.tools) {
        console.log(`\n✅ Found ${parsed.result.tools.length} tools:`);
        parsed.result.tools.forEach(tool => {
          console.log(`  - ${tool.name}: ${tool.description}`);
        });
      }
    } catch (e) {
      console.log('📨 Server response (not JSON):', response);
    }
  }
});

server.on('error', (error) => {
  console.error('❌ Server error:', error);
});

// Cleanup after 5 seconds
setTimeout(() => {
  console.log('\n🏁 Test completed!');
  server.kill();
  process.exit(0);
}, 5000);