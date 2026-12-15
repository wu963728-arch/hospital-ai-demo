# 醫療現場 AI 小工具示範集

教學用示範網站，內含各職類的小工具範例。

- 純靜態網站（HTML / CSS / JavaScript），不需要建置步驟。
- 所有內容皆為**虛構資料**，請勿輸入姓名、病歷號等可辨識資訊。
- 資料只存在使用者目前的瀏覽器（localStorage），不會傳送到任何伺服器。
- 內容僅供課堂展示，不代表任何診療指引。

## 版本

| 版本 | 內容 |
|---|---|
| v1.0 | 護理師、職能治療師、醫師、跨職類共通，共 10 個示範 |
| v2.0 | 新增心理師（情緒溫度計、呼吸放鬆引導）與社工（社會資源速查、出院準備需求檢核），共 14 個示範 |

## 本機預覽

```bash
python3 -m http.server 8000
```

打開 http://localhost:8000

## 部署到 Vercel

在 Vercel 匯入此 GitHub repo，Framework Preset 選 **Other**，Build Command 與 Output Directory 留空即可。之後每次推送到 main，Vercel 會自動重新部署。
