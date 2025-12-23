# LUMIÈRE SPA 官網建置計畫 (Astro + React + Framer Motion)

本計畫旨在將 LUMIÈRE SPA 的設計原型轉換為高效能、動態豐富的現代化網站。

## 1. 專案初始化與環境設定 (Project Setup)

- [ ] **初始化 Astro 專案**
  - 使用 `npm create astro@latest` 建立新專案。
  - 選擇 Empty 或 Minimal 模板。
- [ ] **安裝整合套件 (Integrations)**
  - 安裝 React: `npx astro add react`
  - 安裝 TailwindCSS: `npx astro add tailwind`
- [ ] **安裝必要依賴 (Dependencies)**
  - `framer-motion`: 用於複雜動畫與轉場。
  - `lucide-react`: 用於圖示。
  - `clsx`, `tailwind-merge`: 用於 Class 合併管理 (Optional but recommended)。

## 2. 全域樣式與配置 (Global Styles & Config)

- [ ] **Tailwind 配置 (`tailwind.config.mjs`)**
  - 定義 PRD 指定色彩系統：
    - 背景: `#F2F0EB`, `#FAFAFA`
    - 文字: `#171717` (Neutral-900), `#737373` (Neutral-500)
    - 強調色: `#FB7185` (Rose-400)
  - 定義字體家族：
    - Headings: `Playfair Display`
    - Body: `Cormorant Garamond`
    - UI: System Sans
  - 定義邊框圓角 (Border Radius): `40px` (Desktop card).
- [ ] **字體引入**
  - 在 `Layout.astro` 或全域 CSS 中引入 Google Fonts (Playfair Display, Cormorant Garamond)。
- [ ] **基礎樣式 (`src/styles/global.css`)**
  - 設定網頁背景色 `#F2F0EB`。
  - 處理基礎 Reset。

## 3. 組件開發 (Component Development - React)

將 `doc/starter/code.md` 中的單一檔案拆解為模組化的 React 組件，並整合 `framer-motion` 動畫。

- [ ] **UI 基礎元件**
  - `Button`: 封裝通用按鈕樣式 (圓角、Hover 效果)。
  - `SectionWrapper`: 處理區塊間距與入場動畫。
- [ ] **導覽列 (Navbar)**
  - 實作 Desktop 懸浮玻璃選單。
  - 實作 Mobile 漢堡選單與全螢幕遮罩 (使用 AnimatePresence)。
- [ ] **首頁區塊 (Hero Section)**
  - 背景圖與遮罩處理。
  - 標題文字進場動畫 (Staggered fade-up)。
  - **BookingBar (Desktop)**: 懸浮預約搜尋列，需具備互動狀態。
- [ ] **內容區塊 (Content Sections)**
  - **PhilosophySection**: 實作 Zig-Zag 佈局與「畫中畫」圖片堆疊。
  - **TreatmentSection**: 實作圓形圖片遮罩與懸浮標籤 (Framer Motion hover effects)。
  - **StatsSection**: 雜誌風格排版，數字捲動動畫 (可使用 framer-motion 或簡易計數器)。
- [ ] **底部區塊**
  - **CTASection**: 非對稱式設計與背景圖。
  - **Footer**: 極簡版權與社群連結。
  - **MobileStickyBooking**: 手機版底部固定預約按鈕。

## 4. 頁面組裝 (Page Assembly - Astro)

- [ ] **主佈局 (`Layout.astro`)**
  - 實作「外層容器」邏輯：
    - Desktop: 帶有陰影與圓角 (`rounded-[40px]`) 的中央卡片設計。
    - Mobile: 滿版呈現。
- [ ] **首頁 (`index.astro`)**
  - 組合上述 React 組件。
  - 使用 `client:load` 或 `client:visible` 指令載入互動組件 (Navbar, BookingBar 等)。

## 5. 細節優化與效能 (Polish & Performance)

- [ ] **動畫微調**
  - 確保 Scroll-triggered animations (當滑動到區塊時才觸發動畫)。
  - 優化 Hover 互動的流暢度 (Spring physics)。
- [ ] **響應式檢查**
  - 確認所有區塊在 Desktop/Mobile 的佈局變換符合 PRD。
- [ ] **圖片優化**
  - 將 demo圖片替換為適當的佔位圖或優化後的 WebP 資源 (若是 Astro Image 則需調整配合 React)。

## 6. 最終驗收

- [ ] 檢查是否符合 PRD 視覺規範 (色彩、字體、間距)。
- [ ] 確認所有互動邏輯正常 (選單開關、預約按鈕)。
