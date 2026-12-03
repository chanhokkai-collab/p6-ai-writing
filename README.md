# 我的另一個人生：故事創作鷹架工作坊

專為香港小六學生在 iPad 上進行中文故事構思而設計的單頁網頁應用程式。

- `public/`：純前端（HTML + CSS + Vanilla JS），毋須編譯，所有內容以 localStorage 自動儲存。
- `netlify/server/index.mjs`：可選的「AI 寫作小導師」端點（`/api/tutor`），經 Netlify AI Gateway 連接 Gemini / OpenAI，毋須 API Key；伺服器強制加入防代寫規則。
- 預設使用內建規則引擎，離線或 AI 未能連線時亦可完整運作。
