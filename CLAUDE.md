# 罪城生存指南｜GTA6 中文攻略 — 給 Claude 的工作說明

台灣站長經營的 GTA VI 繁體中文攻略站。Jekyll 靜態網站，由 GitHub Pages 從 `claude/sleepy-cerf-q7y9zr` 分支發布到 https://dasarbe.github.io/GTAVI-TOOL/ 。
所有對使用者的說明、文章、提交訊息都用**繁體中文（台灣用語）**。

## 專案結構

| 路徑 | 內容 |
|---|---|
| `_posts/` | 攻略文章（Markdown）。front matter：`layout: post`、`title`、`category_name`、`description`，更新時加 `updated: YYYY-MM-DD` |
| `_data/hidden_items.yml` | 隱藏武器與車輛地圖資料（欄位說明見檔案開頭註解） |
| `_data/areas.yml` | 地圖 8 大分區的多邊形 |
| `_data/settings.yml` | 最佳設定專區資料 |
| `_data/checklist.yml` | 進度清單（id 上線後不要改，玩家紀錄靠 id） |
| `assets/img/map/leonida-map.jpg` | Rockstar 官方 Leonida 地圖（2805×3840），座標系統原點左上角 |
| `hidden.html`、`settings.html`、`checklist.html`、`index.html`、`guides.html` | 主要頁面 |
| `editorial.md` | 編輯原則（對讀者公開的查證規則，下面的規則與它一致） |

站內連結一律用 `{{ '/路徑/' | relative_url }}`，**不要用 `post_url`**（GitHub Pages 的 Jekyll 3 與本機 Jekyll 4 行為不同）。

## 編輯原則（必須遵守）

1. **不編造**任何遊戲內容、數字、位置、任務名、按鍵、影片。查不到就寫「查無可靠資料」或乾脆不寫。
2. **查證標示**：2 個以上獨立來源一致＝已確認；1 個＝標「目前僅單一來源」；來源矛盾＝「各站說法不一」並列各說法。
3. **可用來源**：Rockstar 官方、主要遊戲媒體（IGN、PC Gamer、GamesRadar、Eurogamer、Dexerto、Insider Gaming、Engadget 等）、長期攻略資料庫（GTABase、PowerPyx）。
   **不可當依據**：內容農場、鏡像站、AI 生成站（例：gtaboom、tracker.gg、metaforge.app、*.pages.dev、u7buy、beatcopgame、stealthygaming）、上市前（2026-11-19 前）的傳聞。
4. **不整段複製**：事實用自己的話改寫，文末「## 參考來源」附原始網址。不要把別站的整個資料庫搬過來，挑選後整理。
5. **YouTube 影片**：只放搜尋結果裡實際存在、標題寫明該物品名稱的影片，並用 `https://www.youtube.com/oembed?url=...&format=json` 確認回 200（可嵌入）。
   找影片用 WebSearch（例如「GTA 6 <物品名> location」），不要用 curl 抓 YouTube 搜尋頁或帶任何偽裝的 User-Agent。
6. **網路存取**：只用一般方式讀取公開頁面。網站回 403 或擋自動讀取時就跳過，**不要偽裝 User-Agent 或用任何方式繞過封鎖**。
7. 不提供外掛、修改器、代刷等違反 Rockstar 使用條款的內容。

## 地圖座標規則

- 座標是官方地圖 `leonida-map.jpg` 上的像素 `x, y`。
- 定位方法：取得攻略站（如 GTABase 物品頁的 `/images/gta-6/maps/spots/...` 位置截圖）當**參考**，比對海岸線、道路等地形特徵，在官方地圖上找出對應點。只當參考，不複製對方座標資料。
- `approx: true` 代表尚未精準定位（只依文字描述放置）；精準對位後改成 `approx: false`。
- 新增項目後，用 `_data/areas.yml` 的多邊形確認它落在某一區（每點應剛好落在一區）。

## 每週例行更新流程（每週日）

1. `git pull`，確認在 `claude/sleepy-cerf-q7y9zr` 分支。
2. 搜尋上一次更新後的新資訊：遊戲更新檔與修正、新發現的隱藏物品／彩蛋／作弊碼、獎盃與任務列表、PC 版與 GTA Online 官方消息、新的設定建議。
3. **更新舊資料**：逐篇檢查 `_posts/`、`hidden_items.yml`、`settings.yml` 中「單一來源」「各站說法不一」「查無可靠資料」的內容，若已有更多來源就升級或更正，並在文章 front matter 加或改 `updated:`。
4. **新增內容**：新的隱藏物品依上面規則加入地圖（附精準座標、影片、來源）；有足夠素材的新主題可寫新文章（`_posts/YYYY-MM-DD-slug.md`）。
5. 驗證：`jekyll build` 無錯誤；檢查 `_site` 內所有 `/GTAVI-TOOL/` 開頭的 href 都存在；用 Playwright 開 `/hidden/`、`/settings/`、首頁確認沒有 JS 錯誤、大頭針數量正確。
6. 提交並推送到 `claude/sleepy-cerf-q7y9zr`（提交訊息用繁中，說明本週更新內容）。
7. 回報摘要：新增了什麼、更正了什麼、還查不到什麼。

## 本機開發

```bash
gem install jekyll jekyll-sitemap --no-document   # 若尚未安裝
jekyll build            # 輸出到 _site/
jekyll serve --port 4000  # 預覽 http://127.0.0.1:4000/GTAVI-TOOL/
```
Chromium 與 Playwright 已預裝，可直接 `require('playwright')`。
