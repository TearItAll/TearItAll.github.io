# 吳睿絜 JUI-CHIEH WU — Portfolio

網址：https://tearitall.github.io

## 檔案在哪裡

| 想改什麼 | 改哪個檔案 |
|---|---|
| 網站上的文字（中英文） | `js/i18n.js`，`en` 是英文、`zh` 是中文 |
| 專案連結、Email、新增專案卡片 | `index.html` |
| 顏色、字體大小 | `css/style.css` 最上面的 `:root` |
| 大頭照、專案截圖 | 放進 `images/`，再改 `index.html` 的 `src` |

## 要替換的 placeholder

在 `index.html` 搜尋 📷 和 🔗 就能找到所有位置：

- 📷 **大頭照**：照片存成 `images/profile.jpg`（正方形，約 600×600），把 `src="images/profile-placeholder.svg"` 改成 `src="images/profile.jpg"`
- 📷 **專案截圖**（3 張）：存成 `images/stockbridge.png`、`images/aura.png`、`images/capstone.png`（橫式 16:10，約 1200×750），各自改 `src`
- 🔗 **專案連結**：把 `href="#"` 換成真實網址
- 🔗 **畢業專題報告**：把 PDF 放進新資料夾 `files/`，連結改成 `href="files/capstone.pdf"`

## 修改後重新上傳

在這個資料夾開啟 PowerShell，依序執行：

```powershell
git add .
git commit -m "說明這次改了什麼"
git push
```

等 1～2 分鐘，重新整理網站就會看到更新（看不到的話按 Ctrl+F5 強制重新整理）。
