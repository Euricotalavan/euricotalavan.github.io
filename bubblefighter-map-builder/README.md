# 泡泡建造工具 · 靜態版本紀錄

公開網站含人工整理的版本摘要與社群版編輯器實際快照，不包含遊戲資源、私人診斷、電腦路徑或可執行檔。

## 更新
1. 編輯 `releases.json`，在陣列最前方新增版本。未知日期填 `null`，不要補猜。
2. `items.kind` 使用 `new`（新增）、`fix`（修正）、`change`（調整）。
3. 在 `limit` 寫清楚尚待驗證的事項，勿將離線測試當成遊戲驗收。
4. 執行 `python build.py`，將資料生成完整靜態 `index.html`。
5. 提交此目錄到 GitHub Pages 所在分支。網站不需要Node、套件、後端或API金鑰。

預覽：在 repository 根目錄執行 `python -m http.server 8768`，開啟 `/bubblefighter-map-builder/`。

首頁使用相對路徑，可搬到其他GitHub Pages repository或靜態主機。原站首頁未修改。
歷史摘要依保留的使用說明與驗證紀錄回溯，日期不完整的版本明確標記。

快照以基本積木示範。若要替換，請在 `snapshots/` 放入已去除個人資訊的畫面，更新 `releases.json` 的 `community.snapshots`（含尺寸與替代文字），再重新產生網站。

## 原創地圖導覽

[醒獅花燈街](maps/lantern-court/)、[雪鈴烘焙坊](maps/snowbell/) 和 [水源基地](maps/water-base/) 使用獨立的靜態 HTML、原創模型預覽、平面圖及共用的導覽樣式與互動。首頁入口隨 `build.py` 一起產生。請勿放入地圖包、原始工程、私人紀錄或本機路徑。
