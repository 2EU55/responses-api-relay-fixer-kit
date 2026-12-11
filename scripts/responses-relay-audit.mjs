#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '..', 'data', 'responses-relay-audit-2026-12-11.json');
const db = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const args = process.argv.slice(2);
const cmd = args[0] || 'summary';

function getArg(flag, fallback = '') {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

if (cmd === 'summary') {
  const s = db.telemetrySummary;
  console.log(`[Jvlang Relay Audit ${db.measuredAt}] Monitored: ${s.monitoredStations} | Online: ${s.onlineStations} (${s.onlineRatePercent}%) | Down >=3d Alert: ${s.consecutiveDown3dPlus} (${s.downAlertRatePercent}%)`);
  console.log(`OpenAI /v1/responses Incompatibility on New-API Relays: ~${s.estimatedNewApiResponsesIncompatiblePercent}%`);
  console.log(`Live Uptime Verification: https://jvlangai.com/alive`);
  console.log(`Commands: summary | patch --framework <vercel-ai-sdk|langgraph|pydantic-ai> | signature --base-url <url> | desktop --client <immersive-translate|raycast|obsidian-copilot|bob>`);
} else if (cmd === 'patch') {
  const fw = getArg('--framework', 'vercel-ai-sdk');
  const item = db.frameworkFixes.find(f => f.id === fw) || db.frameworkFixes[0];
  console.log(`# ${item.name} -> /v1/chat/completions Fallback Patch`);
  console.log(`# Fix: ${item.fixSummary}
`);
  console.log(item.snippet);
} else if (cmd === 'signature') {
  const baseUrl = getArg('--base-url', 'https://YOUR_RELAY_HOST').replace(/\/+$/, '');
  console.log(`# Claude Extended Thinking Cryptographic Signature Audit (Local Sanitized Curl)`);
  console.log(`# Checks whether your relay returns a valid Anthropic 'thinking' block with non-empty cryptographic 'signature'
`);
  console.log(`curl -sS "${baseUrl}/v1/messages" \\
  -H "x-api-key: $RELAY_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "content-type: application/json" \\
  -d '{"model":"claude-sonnet-4-6","max_tokens":1024,"thinking":{"type":"enabled","budget_tokens":512},"messages":[{"role":"user","content":"Compute 37*43 and return only the integer."}]}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8')); const t=(d.content||[]).find(b=>b.type==='thinking'); console.log({hasThinking:!!t, signatureLen:(t?.signature||'').length, model:d.model, pass: !!(t && (t.signature||'').length > 40)});"`);
} else if (cmd === 'desktop') {
  const client = getArg('--client', 'immersive-translate');
  const item = db.desktopClients.find(c => c.id === client) || db.desktopClients[0];
  console.log(`# ${item.name} Relay Endpoint Rule`);
  console.log(`Endpoint: ${item.endpointRule}`);
  console.log(`Headers : ${item.recommendedHeaders}`);
  console.log(`Pitfall : ${item.commonPitfall}`);
} else {
  console.error('Unknown command:', cmd);
  process.exit(1);
}
