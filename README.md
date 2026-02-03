# 📋 企劃網頁上架 SOP

Plustek Marketing 企劃網頁上架標準作業流程 Checklist

## 🚀 部署到 Vercel

1. 將此專案上傳到 GitHub
2. 到 [Vercel](https://vercel.com) 用 GitHub 登入
3. Import 此專案
4. 點擊 Deploy

## 💻 本地開發

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 建置生產版本
npm run build
```

## 📁 專案結構

```
plustek-sop/
├── index.html          # HTML 入口
├── package.json        # 專案配置
├── vite.config.js      # Vite 設定
├── tailwind.config.js  # Tailwind CSS 設定
├── postcss.config.js   # PostCSS 設定
└── src/
    ├── main.jsx        # React 入口
    ├── index.css       # 全域樣式
    └── App.jsx         # 主要組件
```

---
Last Updated: 2025
