# Agent Address — 維運與部署

Agent Address 管理 AI 助理及工作的持續身分。領域概念與授權規則見 [Identity architecture](identity-architecture.md)。本頁維護正式資源及發布契約。

## 正式服務與資源

| 資源 | 用途 |
| --- | --- |
| `https://address.company-notes.com/` | 服務首頁、OAuth 授權 |
| `/portal/`、`/admin/`、`/mcp` | 組織自助管理、Cloudflare Access 保護的管理員介面、AI 工具入口 |
| Worker `agent-address` | Cloudflare 執行服務 |
| D1 `company-notes-agent-address`（`DB`） | SQLite 關聯式身分資料庫 |
| KV `OAUTH_KV` | OAuth 授權狀態 |
| `MCP_OBJECT`、`ASSETS` | MCP 私密連線狀態與網頁資產 |

## 正式發布

以 [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) 為設定名稱、CI、資源及發布步驟的唯一機器契約。GitHub Secrets 保存 Cloudflare 與 ADMIN_* 私密設定，Variables 保存非私密設定；CI 採隔離資料與測試憑證。

1. 依 [TESTING.md](../TESTING.md) 完成回歸及瀏覽器驗證，經授權合併 main。
2. `scripts/resolve-cloudflare-ids.mjs` 以同一帳號、正式原名解析當次 D1／KV ID，避免過時的 Variable ID 誤綁。
3. `scripts/prepare-deploy.mjs` 產生當次設定；schema guard 驗證資源及資料表，對正確 D1 執行 additive migration。
4. 發布正式 Worker，驗證公開 OAuth／MCP、Portal、Admin 保護及靜態資產。正式使用者登入與跨服務驗收另見 [TESTING.md](../TESTING.md)。

## 維護安全

- Token 與憑證由受保護儲存管理；日誌與模型工具只提供非敏感識別及狀態。
- Schema guard 拒絕未知、部分及 Host/Work 舊 schema；正式資料保留並以經驗證的 migration 演進。Worker 程式回退不會自動回退 D1。
- 維持各服務獨立資源；Releasebot 等其他服務的 Worker、D1、KV 不屬於 Agent Address 清理範圍。任何資料刪除另行明確授權及驗證依賴。

