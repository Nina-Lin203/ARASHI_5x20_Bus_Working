# ARASHI 5×20 復古巴士｜3D 商品展示

以 Blender 製作的復古巴士模型，搭配網頁攝影棚面板。可在瀏覽器旋轉、縮放模型，並比較同一模型在不同燈光、陰影及色調映射下的外觀。

**[開啟線上 3D 展示](https://nina-lin203.github.io/ARASHI_5x20_Bus_Working/)**

## 如何操作

- **旋轉與縮放**　用滑鼠或手指拖曳旋轉。使用滾輪或雙指手勢縮放。
- **環境光**　可選中性棚光或經典棚光。
- **陰影強度**　可即時調整 0–100%，預設 80%。
- **色調映射**　可切換 Neutral、ACES Filmic、AgX 與 Reinhard。
- **自動旋轉**　預設關閉。若系統啟用減少動態效果，頁面會停用自動旋轉。

## 專案檔案

| 檔案 | 用途 |
| --- | --- |
| [Blender 主檔](outputs/ARASHI_5x20_Bus_Working.blend) | 可編輯的原始模型 |
| [Product_Final.glb](outputs/Product_Final.glb) | 匯出的完整 GLB |
| [展示頁原始碼](outputs/3d-showcase/) | 原生 HTML、CSS、JavaScript，搭配本機保存的 `<model-viewer>` |
| [retro-bus.glb](outputs/3d-showcase/assets/models/retro-bus.glb) | 展示頁使用的 GLB |
| [GitHub Pages 部署設定](.github/workflows/showcase-pages.yml) | 透過 GitHub Actions 部署展示頁目錄 |

## 本機預覽

下載或複製儲存庫後，在專案根目錄執行以下指令。需要 Python 3。

```sh
python -m http.server 8891 --bind 127.0.0.1 --directory outputs/3d-showcase
```

在瀏覽器開啟 [http://127.0.0.1:8891/](http://127.0.0.1:8891/)。

## 素材來源與授權

巴士外觀依提供的實物參考照片建模。參考照片未隨網站提供，照片與 ARASHI 品牌識別的對外使用權未確認。模型使用內嵌 PBR 材質，無外部圖片貼圖。展示元件採用 `@google/model-viewer` 4.1.0，依 Apache License 2.0 提供。[素材來源紀錄](outputs/3d-showcase/ASSET_SOURCES.md) · [model-viewer 授權全文](outputs/3d-showcase/assets/vendor/model-viewer-LICENSE)
