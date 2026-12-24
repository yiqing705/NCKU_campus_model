# 成大校園漫遊模型

以國立成功大學台南校本部為範圍的可互動 3D 校園底圖。初版從 OpenStreetMap 校園邊界和建物足跡建模，保留原始 OSM ID、標籤、高度/樓層資料與 ODbL 來源資訊，讓每筆形狀可追查。

## 目前內容

- 依 NCKU 校園 relation 建立 8 個校園區域外框。
- 帶入 185 棟建物足跡、582 條道路/步道、45 塊綠地/水域和 41 筆 OSM 樹木位置。
- 建築量體依 OSM height 或 building:levels 拉高；缺少資料時用低可信度預設值，後續再以校方圖面和照片核對。
- 有樓層數的建物以每層窗帶做程序化立面細節；目前窗型是視覺輔助，尚未依各棟照片建模。OSM 樹木點位以樹幹和簇狀樹冠呈現。
- 滑鼠拖曳旋轉、滾輪縮放；選單可飛往有名稱的建物，切換建物標籤。步行模式使用較窄視角，WASD 移動、拖曳轉向、Shift 快走，建物外牆有碰撞緩衝，避免相機貼牆穿入。
- 步行時可選取具名建物按「進入建物」，或直接點建物；目前室內是空房粗模，只有地板與外牆，按「離開建物」返回外側。
- 步行模式連按兩下空白鍵切換創造模式飛行；WASD 水平移動，按住空白鍵上升、Shift 下降，再連按兩下空白鍵回到地面。

這是全校本部的第一版幾何底圖。OSM 足跡不保證完整或最新；窗帶是程序生成的示意，並非實際窗型。屋頂設備、道路高程、植栽與各棟立面仍需核對。之後會先用成大總務處 CAD 圖校正建築輪廓，再細化光復校區地標與立面。

## 執行

需要 Node.js 24 和 Chrome。首次安裝並建置：

```sh
npm ci
npm run dev
```

開啟本機預覽網址 `http://127.0.0.1:4173`。建置 Pages 發布內容及執行測試：

```sh
npm run build:pages
npm test
```

直接以 Chrome 開啟 `index.html` 可離線瀏覽；`npm run import:osm` 會重新讀取 OSM 並更新 `data/ncku-campus.json`。推送到 GitHub `main` 後，Pages 工作流程會建置、檢查並發布 `dist/`。

## 資料來源與授權

- 成大校方[校區系館分布圖](https://news-secr.ncku.edu.tw/p/412-1037-1384.php)和[總務處電子圖庫](https://main-oga.ncku.edu.tw/p/412-1060-11039.php?Lang=zh-tw)是建物名稱、CAD 幾何和後續校正的主要官方來源。
- 初版建物足跡、道路、綠地及樹木資料取自 [OpenStreetMap](https://www.openstreetmap.org/)，校園邊界使用 OSM relation 6038644。資料以 ODbL 1.0 提供，署名為 © OpenStreetMap contributors；詳見 [OpenStreetMap 著作權頁](https://www.openstreetmap.org/copyright)。
- 校方[校本部平面圖](https://main-oga.ncku.edu.tw/var/file/60/1060/img/1868/971171077.pdf)用於校區位置、方向與設施核對；示意圖不直接當作量測圖。

座標為以成大附近原點建立的本地公尺近似投影，X 向東、Z 向南。屋高缺值、建物形狀誤差和未標註設施都會影響寫實度；請先對照 CAD、公開照片與現場可見資訊再細化。
