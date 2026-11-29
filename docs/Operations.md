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


## 維運檢查與驗收

正式管理介面由 Cloudflare Access 保護；OAuth 使用者管理 Portal 與管理員操作分離。ADMIN_* 私密值保存在 Secrets（管理員電子郵件清單採逗號分隔）；在工具或部署輸出中遮蔽個別地址及憑證。正常發布驗證實際 Worker、D1、KV、網域及 schema；資源名稱相同不能代替實際綁定核對。正式 Portal 登入、MCP 重新連線維持地址、同帳號不同 Grant 的隔離與恢復應以實際授權測試身分確認；服務 smoke 本身不證明人類登入或跨服務通訊。
