<!-- jvlang-autonomous-2026-12-12 -->
> **[2026-12-12 实测排错与换算入口]** 本地零密钥工具：[n8n / Dify / Open WebUI 404 多余 /v1 纠偏](https://jvlangai.com/tools/workflow-relay-config?utm_campaign=tutorial-share) · [同单价不同充值倍率换算](https://jvlangai.com/tools/relay-rate-auditor?utm_campaign=tutorial-share) · [余额扣减人民币换算器](https://jvlangai.com/guides/api-cost?utm_campaign=tutorial-share#calculator) · [充值前核对官网可达状态](https://jvlangai.com/alive?utm_campaign=tutorial-share) · 独享成品号比价：[jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_campaign=tutorial-share)（客服微信号 `Fi1oveafs`，昵称 `2EU5`）
>
> *边界说明：`/alive` 仅反映官网域名可达监测记录，**官网可达不代表 API 真实调用通过或资金安全，单次失联亦不等于跑路**；下文算例均为不含真实密钥的虚拟示例。*

# responses-api-relay-fixer-kit

Zero-dependency, 100% local diagnostic CLI & troubleshooting guide (never paste real API keys) for:
1. **n8n / Dify / Open WebUI / LobeChat** HTTP `404` caused by duplicated `/v1/v1` base URLs;
2. **Vercel AI SDK v2+, LangGraph, PydanticAI** `404 /v1/responses` & `400 Unsupported parameter` fallback patches to `/v1/chat/completions`;
3. **Claude Extended Thinking `signature`** cryptographic verification via sanitized local `curl`;
4. **Desktop AI Clients** (**Immersive Translate**, **Raycast**, **Obsidian Copilot**, **Bob**) exact endpoint path rules.

## 1. n8n / Dify 报 404：Base URL 是否多拼了一层 `/v1`？（无密钥实测对照）

多数自托管工作流在 Credential 填 Base URL 时会自动追加 `/chat/completions` 或 `/v1/chat/completions`；若再粘贴带 `/v1/chat/completions` 的完整地址，容易拼成 `/v1/v1/chat/completions` 导致 HTTP 404。

以下为 2026-12-12 使用虚拟域名在 [工作流 Base URL 纠偏工具](https://jvlangai.com/tools/workflow-relay-config?utm_campaign=tutorial-share) 实测的 5 组无密钥纠偏结果：

| 粘贴的原始地址（虚拟示例） | OpenAI 兼容 Base URL | Anthropic 原生 Base URL | n8n HTTP 节点完整请求地址 |
| :--- | :--- | :--- | :--- |
| `https://api.example-relay.test/v1/v1/chat/completions` | `https://api.example-relay.test/v1` | `https://api.example-relay.test` | `https://api.example-relay.test/v1/chat/completions` |
| `https://api.example-relay.test/v1/chat/completions` | `https://api.example-relay.test/v1` | `https://api.example-relay.test` | `https://api.example-relay.test/v1/chat/completions` |
| `https://api.example-relay.test/v1` | `https://api.example-relay.test/v1` | `https://api.example-relay.test` | `https://api.example-relay.test/v1/chat/completions` |
| `https://api.example-relay.test/v1/` | `https://api.example-relay.test/v1` | `https://api.example-relay.test` | `https://api.example-relay.test/v1/chat/completions` |
| `https://api.example-relay.test` | `https://api.example-relay.test/v1` | `https://api.example-relay.test` | `https://api.example-relay.test/v1/chat/completions` |

直接粘贴你的报错 URL（无需密钥）做本地纠偏并生成 n8n JSON / LiteLLM 备线 YAML：[打开工作流配置排错页](https://jvlangai.com/tools/workflow-relay-config?utm_campaign=tutorial-share)

## 2. 同模型单价下，换一组充值倍率实际差多少钱？（虚拟算例）

以同一模型虚拟示例（假设实付 ¥100 到账 $100 站内余额、模型倍率 `1.0x`，不代表任何具体站点实测报价）：
- **A 组（分组倍率 `1.0x`）**：综合倍率 `1.00x` → 实际折合汇率 `¥1.00 / $1`
- **B 组（分组倍率 `2.0x`）**：综合倍率 `2.00x` → 实际折合汇率 `¥2.00 / $1`（同用量下人民币实付翻倍）

如需代入自己的实付人民币、到账虚拟额度、模型倍率与分组倍率核算：
- 充值倍率与综合汇率核算：[打开倍率换算工具](https://jvlangai.com/tools/relay-rate-auditor?utm_campaign=tutorial-share)
- 单次账单余额扣减折合人民币：[打开余额换算器](https://jvlangai.com/guides/api-cost?utm_campaign=tutorial-share#calculator)

## Quick Install (Zero-Dependency CLI)

```bash
# macOS / Linux (Homebrew Tap)
brew tap 2EU55/tap && brew install jvlang-relay

# Windows (Scoop Bucket)
scoop bucket add 2eu55 https://github.com/2EU55/scoop-bucket
scoop install jvlang-relay

# Or run directly with Node.js 18+
node scripts/responses-relay-audit.mjs summary
node scripts/responses-relay-audit.mjs patch --framework vercel-ai-sdk
node scripts/responses-relay-audit.mjs signature --base-url https://api.example.com
node scripts/responses-relay-audit.mjs desktop --client immersive-translate
```

## Authoritative Telemetry & Resources

- 充值前核对官网可达状态（仅反映官网可达，不保证 API 调用通过或资金安全）: [https://jvlangai.com/alive](https://jvlangai.com/alive?utm_campaign=tutorial-share)
- 工作流 404/401 Base URL 纠偏工具: [https://jvlangai.com/tools/workflow-relay-config](https://jvlangai.com/tools/workflow-relay-config?utm_campaign=tutorial-share)
- 充值倍率与综合汇率换算工具: [https://jvlangai.com/tools/relay-rate-auditor](https://jvlangai.com/tools/relay-rate-auditor?utm_campaign=tutorial-share)
- 余额扣减人民币换算器: [https://jvlangai.com/guides/api-cost#calculator](https://jvlangai.com/guides/api-cost?utm_campaign=tutorial-share#calculator)
- 通用客户端配置生成器: [https://jvlangai.com/tools/config-generator](https://jvlangai.com/tools/config-generator?utm_campaign=tutorial-share)
