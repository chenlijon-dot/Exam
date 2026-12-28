# 國中線上題庫 Exam

> 專案狀態、資料架構、教材資料庫、題庫與工作流程的主要索引。
>
> 後續新增科目、學期、單元、小節、教材照片、canonical 教材知識庫、自編題、各校段考、歷屆試題、AI curriculum 或網站功能時，請同步更新本 README。
>
> 最後更新：2026-09-21

---

# 1. 專案定位

本專案不是單純收藏考卷，而是逐步建立一套可以長期擴充的國中學習平台：

```text
國中教材知識庫
+ 線上章節題庫
+ 各校段考
+ 正式歷屆試題
+ 作答與錯題紀錄
+ 英文單字記憶
+ AI 學習診斷
```

目前整體資料流：

```text
原始教材／講義／正式試卷／各校考卷
        ↓
Google Drive
原始 evidence／教材辨識檔／canonical 教材知識庫
        ↓
課程 catalog／章節／課次／concept mapping
        ↓
GitHub Exam
自編題 + 各校段考題 + 正式歷屆題 + 網站程式
        ↓
GitHub Pages
線上作答／錯題複習／教材 reference
        ↓
localStorage 作答暫存
        ↓
Firebase Authentication + Firestore
個人學習歷程／英文單字學習狀態
        ↓
Firebase AI Logic
AI 翻譯、判題與學習診斷
```

Private `chenlijon-dot/Exam-Record` 仍保留既有 GitHub 同步、machine-readable curriculum 與舊 AI workflow 的相容用途，但**已不是目前個人學習歷程的主要 authority**。目前學習歷程以 Firebase 架構為準，詳見 `LEARNING_HISTORY_FIREBASE.md`。

核心原則：

- Google Drive 保存原始教材、試卷 evidence 與 canonical 教材知識庫。
- GitHub `chenlijon-dot/Exam` 保存網站程式、catalog 與真正可作答的公開結構化題庫。
- Firebase Authentication / Firestore 保存目前使用中的登入身分與個人學習歷程。
- Firebase AI Logic 是目前前端 AI 分析的主要直接路徑；舊 Exam-Record AI workflow 僅保留相容性。
- Private `Exam-Record` 不再視為一般學生學習紀錄的唯一或主要資料庫。
- 正式歷屆題保留原卷題序與原始選項。
- 各校段考保留 provenance，再拆回真正對應章節／小節。
- 所有資料以可追溯、可重新核對、可長期維護為優先。
- **先找 authority，再修改 authority；能修改正式資料來源，就不要新增 runtime patch。**

---

# 2. 目前網站主入口

首頁正式品牌：

```text
國中全科學習題庫
章節練習・各校段考・歷屆試題
作者：Chris醫師
版本：YYYY-MM-DD HH:MM
```

首頁版本由 GitHub Pages deployment 以 `Asia/Taipei` 時區產生，用來辨識目前瀏覽器實際載入的部署版本。

主入口：

```text
國中全科學習題庫
│
├─ 國文
├─ 英文
├─ 數學
├─ 

### 自然七上 Unit 4／4-4 正式題庫（2026-11-14）

- 4-4〈人體的循環系統〉自編題庫已建立於 `chapter-bank/science/7-1/unit-04/section-04/`：簡易 `easy.json` 20 題、中等 `medium.json` 30 題（填充式四選一）、困難 `hard.json` 50 題，共 100 題。
- 題目以教材 p.223～233 為依據，涵蓋體／肺循環、淋巴回流、三道防線、發炎吞噬作用、B／T 細胞、初／次級免疫、主／被動免疫及過敏反應。全部為自編題，非原書或學校原題。
- 正式題設 `questionId`、`revision:1`、`conceptIds`、四選一、解答及詳解，標示 `sourceType:practice-generated` 與 `lifecycle:active`。
- `exam-science-unit4-4.js` 共用既有測驗引擎、百分比計分及作答歷程；`exam-navigation-fix.js` 載入模組，`exam-catalog.js` 啟用 4-4 入口。
- GitHub 遠端 JSON／程式檔可回讀，已完成題數、ID 唯一性、選項與答案完整性檢查。網站瀏覽器實際交卷、Firebase 寫回與 Pages 部署仍需實測，題目內容尚未經教師逐題獨立審核。

### 自然七上 Unit 4／4-3 正式題庫（2026-11-14）

- 4-3〈人體心血管系統的組成〉自編題庫已接入 `chapter-bank/science/7-1/unit-04/section-03/`：`easy.json` 20 題、`medium.json` 30 題（挖空四選一）、`hard.json` 50 題，共 100 題。
- 每題具有永久 `questionId`、`revision: 1`、四個選項、答案、詳解、`conceptIds`，並標示 `sourceType: practice-generated`；來源為第 202～213 頁教材整理，非學校原卷或官方答案。
- 正式載入器 `exam-science-unit4-3.js` 沿用 4-1／4-2 的 `activeQuestions` 過濾、百分比計分、共同 `startExam` 引擎與學習歷程；`exam-navigation-fix.js` 已載入模組，`exam-catalog.js` 已開啟 4-3 節點。
- 已進行遠端逐檔回讀、100 題 ID 唯一性與欄位完整性檢查；**瀏覽器端實際交卷、Firebase 讀寫與 Pages 部署尚待實測**。自編題仍建議教師獨立抽查內容。

### 自然七上 Unit 3 進度（2026-09-29）

- 3-1〈食物和養分〉已建立新無敵自然自修題庫：整批 census 50 題，其中 30 題具有正式答案 authority 並已啟用作答，20 題等待後續正式解答頁，保留於 `pendingQuestions`。
- 17 張作答必要題圖／表格已轉為 production WebP 並完成 GitHub remote read-back。
- 來源頁中的 STEP1 Q2 實際考點屬 3-2〈酵素的作用〉，已分流保存為 3-2 pending；3-2～3-4 尚未啟用題庫。
- Unit 3 runtime 已建立並僅啟用 3-1，自編題與各校題庫仍保持待建立。
自然
├─ 社會
└─ 歷屆考題
```

社會科依現行國中課本結構再分為：

```text
社會
├─ 地理
├─ 歷史
└─ 公民
```

目前全站學習功能包含：

```text
Google 登入
我的學習歷程
作答紀錄
錯題複習
Firebase 雲端同步
AI 學習分析
GitHub 同步設定（舊同步／相容用途）
```

GitHub Token 已不是 Firebase 學習歷程或 Firebase AI Logic 的必要條件。

README 的「最後更新」是文件維護日期；首頁「版本」是 deployment 時間，兩者分開管理。

---

# 3. 題目來源分類

系統題目必須區分來源：

```text
1. practice-generated
   自編題，依教材／講義／canonical curriculum 建立

2. official-past-exam
   基測／教育會考等正式歷屆試題

3. school-exam
   各校段考、模擬考、複習卷等
```

三種來源不可混為一種，也不可因後續整理而丟失 provenance。

---

# 4. 資料與服務架構

目前系統不再以單純「三層」描述，而是分成四個主要 responsibility：

```text
Google Drive
→ 原始教材照片／PDF／講義
→ 正式試卷來源
→ 各校段考與答案卷
→ 教材辨識檔
→ canonical 教材知識庫
→ 長期 reference authority

GitHub: chenlijon-dot/Exam
→ 網站程式
→ curriculum catalog
→ reference JSON
→ 自編章節題庫
→ 各校段考拆題後題庫
→ 正式歷屆試題 JSON
→ 網站必要 assets
→ GitHub Pages deployment

Firebase
→ Google Authentication
→ users/{uid}/attempts
→ vocabularyProgress
→ vocabularyState
→ 學生／管理者學習歷程
→ Firebase AI Logic
→ App Check / Firestore Rules

GitHub Private: chenlijon-dot/Exam-Record
→ 既有 GitHub 同步相容資料
→ machine-readable curriculum
→ 舊 AI request/result workflow
→ 尚未完全退場的私有輔助資料
```

一句話：

```text
Drive       = 原始證據與教材長期記憶
GitHub Exam = 網站、catalog 與正式可作答題庫
Firebase    = 現行登入、個人學習歷程、單字狀態與主要 AI 服務
Exam-Record = 私有相容／輔助層，不再是現行學習歷程主 authority
```

各層不得互相取代：

- GitHub JSON 是可作答資料，不取代原始教材 evidence。
- Firebase attempt 是學習結果，不取代題目來源與教材 authority。
- Exam-Record 的舊同步資料不得反向覆蓋 Firebase 現行學習歷程。
- Runtime UI patch 不應成為 curriculum readiness 的長期 authority。

---

# 5. Authority 與證據優先順序

## 5.1 題目／教材內容

若不同來源內容衝突：

```text
正式官方原始資料／原卷
→ 同來源原始 PDF／影像
→ canonical 整理
→ GitHub 題庫資料
→ 模型記憶
```

如果較舊掃描檔字跡模糊，而可取得更高 authority 的官方原始影像，應以官方原始影像為準。

## 5.2 答案

答案 authority：

```text
官方答案／原校答案卷
→ 教育單位正式答案
→ 同來源正式答案頁
→ 可追溯可靠二手整理
→ 模型自行解題只作最後輔助與 QA
```

模型不得為了讓答案看起來合理而擅自改原題。

## 5.3 已驗證的代表案例

- `94-2` 數學 Q27：詳解 QA 發現原轉錄式與官方選項不一致，最後由清楚原題影像確認分母為 `6、3、2`，再修正題目與詳解。
- `95-1` 數學 Q19：模糊來源曾被判成 `AO＝PQ`；使用者提供大考中心原始試題影像後，確認正式原題為 `AP＝PQ`。目前題庫與詳解皆以此官方原始影像為準。

這兩個案例是後續「遇到矛盾回到原始 evidence」的標準範例。

---

# 6. GitHub-first / Remote-first 工作方式

本專案目前最重要的 repository authority：

```text
GitHub: chenlijon-dot/Exam
branch: main
```

本機工作副本：

```text
E:\Exam
```

**`origin/main` 才是 authority，本機不是 authority。**

一般文字檔優先直接透過 GitHub 修改：

```text
README
JSON
JavaScript
HTML
CSS
其他純文字設定
```

只有下列工作優先回本機：

- PNG / JPG binary asset
- PDF
- 裁圖
- 旋轉／壓縮／格式轉換
- 大量 binary 批次處理
- 需要本機實際預覽的工作
- connector 無法可靠完成的工作

## 6.1 新一批本機 binary 工作的標準開始方式

在沒有未發布 tracked 工作時：

```powershell
git status
git fetch origin main
git checkout main
git reset --hard origin/main
```

再開始處理圖片／PDF。

注意：

- `reset --hard origin/main` 只適合「開始新批次、tracked 工作乾淨」時使用。
- 若本機已經有剛完成但尚未 push 的 commit，不要 reset 掉；應先 `fetch + rebase`。
- 無關的 untracked `.bak`、暫存檔不可順手 commit。

## 6.2 完成一批本機 binary 工作後

```powershell
git add <本批目標檔案>
git commit -m "..."
git fetch origin main
git rebase origin/main
git push origin main
```

由於可能同時有其他對話／工作流更新 GitHub，push 前一定再 fetch + rebase。

如果 push 被拒絕：

```powershell
git fetch origin main
git rebase origin/main
git push origin main
```

最多針對 race condition 自動重試一次；若發生真正 conflict，停止並人工判讀，不亂解 conflict。

## 6.3 Push 後必做 remote read-back

不能只看到 `git push` 成功就結束。

至少確認：

```text
遠端 commit 存在
目標檔案存在
JSON 路徑正確
圖片數量正確
imagePending 等暫存旗標已清除
UI 實際指向最新資料
```

---

# 7. Google Drive 可變更範圍（強制規則）

本專案對 Google Drive 的唯一可寫入／可變更範圍：

```text
D:\我的雲端硬碟\國中教材參考資料
```

只有此資料夾及其子路徑可：

```text
新增
修改
重新命名
移動
整理目錄
刪除
建立／更新 canonical 教材知識庫
```

其他 Google Drive 路徑一律視為唯讀，即使帳號有存取權也不得變更；除非使用者針對特定路徑另有明確指示。

---

# 8. Canonical 教材資料庫規則

教材資料庫統一沿用已驗證的 canonical 模式：

```text
使用者提供教材照片／PDF／講義
        ↓
確認科目、年級學期、單元／課次、小節
        ↓
原始資料分類保存
        ↓
建立／更新該小節唯一 canonical 教材知識庫
        ↓
整理核心概念、考點、迷思、題型、concept ID
        ↓
作為自編題、段考拆題與 AI curriculum 的共同依據
```

同一小節／同一課原則上維持一份主 canonical，不要每收到新資料就建立互相重疊的新文件。

標準目錄：

```text
國中教材參考資料/
└─ <科目>/
   └─ <年級學期>/
      └─ <單元／課次>/
         └─ <小節>/
            ├─ 原始資料/
            └─ 整理資料/
               └─ <科目>_<年級>_<小節>_教材知識庫
```

跨小節綜合資料可另建 `單元X_綜合複習`，不要硬塞進單一小節。

Canonical 至少保存：

```text
基本資料
來源資料
正式教材內容
核心概念
考試重點
常見迷思
題型
concept ID 候選
來源影像
```

---

# 9. 教材與試卷影像規則

原始圖片是 evidence，處理原則是「保留原始內容」。

允許：

```text
旋轉翻正
必要透視校正
裁掉少量無關背景
適度亮度／對比調整
檔名整理
頁碼整理
```

不應：

```text
AI 重新生成整頁教材
AI 改寫圖片中的文字
AI 重畫正式試題圖形取代原圖
刪除原始手寫痕跡後再稱為原始 evidence
```

學生／老師手寫答案只能視為補充線索，不能直接當官方答案。

---

# 10. 各校段考 SOP

各校段考：

```text
題目卷 = 原始 evidence
答案卷 = 答案 authority
```

標準流程：

```text
1. 取得題目卷與答案卷
2. 核對學校／年度／學期／段考次別／年級／科目
3. 整卷 census
4. 一題一題判讀真正章節
5. 建立逐題分類索引
6. 保留原題號與 provenance
7. 圖題保留原始圖像
8. 答案以原校答案卷優先
9. 拆題寫入對應 chapter-bank
10. 網站實際作答測試
11. 更新 README
```

無法確定章節時標記：

```text
unknown
```

不要硬猜。

校內段考拆題後應保留：

```text
sourceType: school-exam
school
year / schoolYear
semester
examName
subject
originalQuestionNumber
sourcePage
sourceFile
chapterTags
conceptIds
answerVerified
```

---

# 11. 正式歷屆考題基本原則

正式基測／會考與各校段考不同：

```text
正式基測／會考
→ 保留整張考卷
→ 保留原始題序
→ 保留原始選項
→ 可整卷作答

各校段考
→ 原卷留 Drive
→ 逐題拆解
→ 掛回 chapter／section／concept
```

歷屆考題路徑：

```text
BCT:
past-exams/bct/<year>/<first|second>/<subject>.json

CAP:
past-exams/cap/<year>/<subject>.json
```

歷屆資料預設：

```json
"preserveOptionOrder": true,
"analysisEligible": false
```

每題原始選項固定：

```json
"fixedOptions": true
```

答案 `a` 採零起算：

```text
0 = A
1 = B
2 = C
3 = D
```

歷史正式考題不得因網站隨機選項功能而改變原始選項順序。

---

# 12. 正式歷屆考題製作流程（現行標準）

這是目前基測數學 90～96 年實作後整理出的正式 SOP。

## 12.1 Stage A：先找 authority 原卷

```text
1. 找原始 PDF／官方影像
2. 確認制度、年度、次別、科目
3. 確認總頁數
4. 確認題目頁與答案頁位置
5. 做整卷 census
```

若有多個版本：

```text
官方原始影像 > 清楚原始 PDF > 二手掃描／轉檔
```

## 12.2 Stage B：先做文字層，不先卡在圖片

第一輪先建立：

```text
題號
題幹
四個原始選項
官方答案
metadata
```

圖題先標：

```json
"imagePending": true
```

必要時使用：

```json
"optionImagePending": true
```

這一輪的目標是先讓整份試卷文字骨架完整，不要因一張圖卡住整批工作。

## 12.3 Stage C：判讀有疑義時立即跳出，不死磕

若遇到：

```text
字太糊
分數／根號／上下標無法確定
圖中文字看不清
題幹與圖不一致
原題與答案表看起來矛盾
算完沒有任何選項符合
```

不要一直反覆猜到逾時。

直接把該題掛起，其他清楚題目繼續。

回報格式建議：

```text
【需要人工判讀】
95-1 Q19
目前讀到：AO＝PQ
問題：圖中沒有 O 點
可能：AP＝PQ
需要使用者確認原始來源
```

使用者可提供更清楚照片／官方版本後再回補。

這是強制工作原則：**單題疑義不得拖垮整批匯入。**

## 12.4 Stage D：答案核對

答案應優先取自原卷正式答案表／官方答案。

建立完成後至少檢查：

```text
題數與答案數相同
每題 a 介於 0～3
原始選項順序未變
答案表題號無錯位
```

## 12.5 Stage E：原卷圖像 assets

圖形題一律優先裁原卷：

```text
幾何圖
座標圖
統計圖
表格
圖形選項
題組共用圖
```

不要用 AI 重畫「看起來差不多」的版本。

### 12.5.1 目前優先做法：本機手動框選裁圖工具

目前歷屆 PDF 圖題優先使用本機的 **Image / PDF Crop Annotator** 手動框選，不再把「由 ChatGPT 反覆估座標裁圖」當成主要流程。

標準操作：

```text
開啟原始 PDF
→ 逐頁檢視
→ Ctrl + 滾輪放大／縮小
→ 必要時 Ctrl + 左鍵拖曳平移
→ 左鍵框選真正需要的題圖
→ 輸入題號／標籤
→ 批次裁切
→ 產生 <原 PDF 檔名>_cropped/
→ 同時產生 crop_manifest.txt
```

工具的框選座標保存於原始影像／PDF 頁面座標系，不會因單純縮放或平移而改變；PDF 裁切時會依框選當下的放大倍率重新由 PDF 頁面渲染。因此遇到細小字、座標軸、角度標記時，可先放大再框選，以取得較高解析度輸出。

PDF 模式的輸出資料夾慣例：

```text
<原 PDF 所在資料夾>/
├─ 96年第一次數學科.pdf
└─ 96年第一次數學科_cropped/
   ├─ ...q2.png
   ├─ ...q10-1.png
   ├─ ...q10-2.png
   └─ crop_manifest.txt
```

`crop_manifest.txt` 必須保留，作為這批裁圖的 provenance／操作紀錄。至少可追蹤：

```text
原始 PDF
原始頁碼
裁切標籤
裁切座標
裁切尺寸
PDF 輸出倍率
輸出檔案路徑
成功／失敗狀態
批次時間
```

### 12.5.2 圖片標籤與多圖判讀

框選時直接用題號作標籤，例如：

```text
q2
q9
q18
```

同一題若需要拆成多張，可使用：

```text
q10-1
q10-2

q29-1
q29-2
```

目前實務慣例通常是：

```text
-1 → 題目主圖
-2 → 第二張補充圖；常見情況是圖形選項
```

但 **`-1 / -2` 本身不是固定語意**。匯入 GitHub 前仍須同時查看原題、裁圖內容與 `crop_manifest.txt`，再決定應映射成：

```text
image
optionImage
images:[...]
題組共用圖
```

例如 `96-1`：

```text
Q10-1 → 題目主圖
Q10-2 → 四個圖形選項
Q29-1 → 題目主圖
Q29-2 → 四個圖形選項
```

### 12.5.3 Drive → GitHub assets

圖片儲存總原則：

```text
原始完整 evidence        → Google Drive
人工裁切結果 + manifest → Google Drive
網站必要裁圖            → GitHub assets
題庫 JSON               → 只記錄相對路徑
網頁                    → <img src="...">
```

正式教材圖、考題圖、地圖、幾何圖、表格、照片等，**禁止以 Base64 / data URL 內嵌進 JSON、JS 或 HTML**。這類圖片一律使用真正的 image file；例外只限極小型純 UI icon。

GitHub 建議位置：

```text
past-exams/bct/<year>/<session>/assets/<subject>/
```

從 Drive 匯入 GitHub 時可把來源裁圖重新命名為較有語意的 asset 名稱，但不能改變圖的內容。例如：

```text
96年第一次數學科_p003_q19.png
→ q19-parallelogram-arcs.png
```

單圖：

```json
"image": "past-exams/.../q19-centroid-geometry.png"
```

題目主圖 + 圖形選項：

```json
"image": "past-exams/.../q10-kite-main.png",
"optionImage": "past-exams/.../q10-options.png"
```

一題多張一般題圖：

```json
"images": [
  "past-exams/.../q32-1.png",
  "past-exams/.../q32-2.png"
]
```

圖片應搭配：

```json
"imageAlt": "..."
```

`95-1 Q32` 已正式驗證 `images:[...]` 多圖格式；`96-1 Q10 / Q29` 則已驗證 `image + optionImage` 的「題圖／圖形選項分離」流程。
## 12.6 Stage F：圖片匯入後清理

目前建議先以 `crop_manifest.txt` 做一次裁圖 census，確認「哪些題有圖、每題幾張、各張用途」，再寫入 JSON。不要只靠檔名字尾猜用途。

當圖檔已進 GitHub：

```text
imagePending → 移除
optionImagePending → 移除
sourceNote → 更新為附圖已完成
```

並 remote read-back 驗證：

```text
實際 PNG 數量
JSON 引用路徑
多圖順序
pending marker = 0
```

## 12.7 Stage G：逐題詳解，同時做第二輪 QA

每份完成文字與圖片後建立 companion：

```text
math-explanations.json
```

建議格式：

```json
{
  "schemaVersion": 1,
  "examKey": "bct-95-first-math",
  "sourceType": "derived-explanation",
  "note": "本檔詳解依原題、原卷附圖與答案表逐題推導整理；並非逐字轉錄官方解析。",
  "answerOverrides": {},
  "explanations": {
    "1": "...",
    "2": "..."
  }
}
```

重要：

- 詳解是學習用衍生內容，不冒充官方解析。
- 每題應真的推導，不只寫「答案 A」。
- 詳解製作同時是 QA 層。
- 推導答案若與官方答案／選項不一致，先回頭查原題，不得硬寫成官方答案。
- 若來源真的有疑義，記錄 verification note 或請使用者人工判讀。

`94-2 Q27` 就是靠詳解 QA 抓到轉錄問題；因此「逐題詳解」也是正式品質檢查流程的一部分。

## 12.8 Stage H：UI 掛載

完成一個歷屆批次後，在 `exam-past-exams.js` 接上：

```text
年度
→ 次別
→ 科目卡片
→ math.json
→ math-explanations.json
```

只有真正已建立的資料才標示「已收錄」。

尚未完成的次別／科目保持：

```text
待匯入 / disabled
```

## 12.9 Stage I：最終遠端驗證

至少確認：

```text
GitHub main 有最新 commit
math.json 可讀
explanations 可讀
assets 全部存在
圖片路徑有效
多圖格式有效
UI path 正確
題數正確
pending marker = 0
```

最後才把該批次標為完成並更新 README。

---

# 13. 題組與圖形 JSON 慣例

題組：

```json
"introLabel": "第28～29題題組",
"intro": "..."
```

單張題圖：

```json
"imageAlt": "第19題...",
"image": "past-exams/.../q19-figure.png"
```

多張題圖：

```json
"imageAlt": "第32題...",
"images": [
  "past-exams/.../q32-1.png",
  "past-exams/.../q32-2.png"
]
```

圖形選項可使用既有 option image 欄位；若尚未裁圖，可先保留 pending marker。

`sourceNote` 應記錄：

```text
原始檔名稱
頁面範圍
答案來源
附圖是否完成
特殊人工驗證／來源修正
```

---

# 14. 數學歷屆題命名與品質規則

圖片檔名應盡量有語意，不只使用流水號：

```text
q03-market-share-line-chart.png
q19-centroid-geometry.png
q27-rectangular-paper-arrangement.png
```

若一題拆多圖：

```text
q32-1.png
q32-2.png
```

品質原則：

- 裁圖以原卷可讀性為優先。
- 不要把答案或下一題無關文字一起裁入。
- 表格、座標軸、點名、角度等解題必要資訊不能被切掉。
- 有疑義時先保留較寬範圍，不要裁過頭。
- 圖片不是 decoration，而是題目 evidence 的一部分。

---

# 15. 目前正式基測數學進度

目前 GitHub `main` 已建置：

```text
90-1 數學：32 題
90-2 數學：31 題
91-1 數學：31 題
91-2 數學：31 題
92-1 數學：31 題
92-2 數學：31 題
93-1 數學：32 題
93-2 數學：32 題
94-1 數學：33 題
94-2 數學：33 題
95-1 數學：33 題
95-2 數學：33 題
96-1 數學：33 題
96-2 數學：33 題
97-1 數學：34 題
97-2 數學：34 題
98-1 數學：34 題
98-2 數學：34 題
99-1 數學：34 題
99-2 數學：34 題
```

90～96 各年度第一次、第二次數學皆已完成；97-1、97-2、98-1、98-2、99-1、99-2 也皆已建立完整文字、官方答案、永久 `questionId` / `revision: 1`、原卷裁圖、逐題詳解，並完成第二輪 QA 與歷屆 UI 掛載。已上線共 20 份數學考卷、653 題。

95-1 目前完整鏈：

```text
原卷
→ 33 題文字
→ 官方答案
→ 15 題需要附圖
→ 16 張 PNG（Q32 拆兩張）
→ Q19 大考中心原始影像驗證 AP＝PQ
→ 33 題逐題詳解
→ 第二輪 QA
→ UI 掛載
```

95-2 目前完整鏈：

```text
原卷
→ 33 題文字
→ 官方答案
→ 19 個圖題／題組
→ 20 張 PNG（Q5 題圖＋選項圖分開；Q30～31 共用題組圖）
→ imagePending / optionImagePending = 0
→ 33 題逐題詳解
→ 第二輪 QA
→ 詳解 companion schema 校正為網站 loader 可讀格式
→ UI 掛載
```

95 年度第一次、第二次数學科目前皆已完成。

96-1 目前完整鏈：

```text
原卷
→ 33 題文字
→ 官方答案
→ 使用 Image / PDF Crop Annotator 人工框選
→ Google Drive 96年第一次數學科_cropped/
→ crop_manifest.txt
→ 14 個圖題
→ 16 張 PNG
→ Q10、Q29 各拆成題目主圖 + 圖形選項
→ GitHub assets
→ imagePending / optionImagePending = 0
→ 33 題逐題詳解
→ 第二輪 QA
→ UI 掛載
```

96-2 目前已完成 33 題、官方答案、原卷附圖、逐題詳解與 UI 掛載；截至 2026-09-21，90～96 年第一次、第二次數學共 449 題皆已建立永久 `questionId` 與 `revision: 1`。

97-1 目前進度：

```text
原卷
→ 34 題文字
→ 官方答案
→ 永久 questionId + revision: 1
→ Google Drive 97年第一次數學科_cropped/
→ crop_manifest.txt
→ 18 個圖題
→ 19 張 PNG
→ Q30 拆成題目長條圖 + 四個盒狀圖選項
→ GitHub assets
→ imagePending / optionImagePending = 0
→ 34 題逐題詳解
→ 第二輪 QA
→ UI 掛載
```

因此目前已掛入歷屆 UI 的基測數學共 653 題。

97-2 目前完整鏈：

```text
原卷
→ 34 題文字
→ 官方答案
→ 永久 questionId + revision: 1
→ Google Drive 97年第二次數學科_cropped/
→ crop_manifest.txt
→ 17 張 PNG
→ 15 題 image
→ Q27、Q29 使用 optionImage
→ imagePending / optionImagePending = 0
→ 34 題逐題詳解
→ 第二輪 QA
→ UI 掛載
```

98-1 目前完整鏈：

```text
RAW：原卷 8 頁 + cropped 15 張 PNG
→ STAGING：34 題文字骨架 + 官方答案 + 圖題 mapping
→ 批次核發永久 questionId + revision: 1
→ 12 題 image + 3 題 optionImage（Q12 同時具 image + optionImage）
→ imagePending / optionImagePending = 0
→ 34 題逐題詳解
→ 第二輪 QA
→ ACTIVE promotion
→ UI 掛載
```

98-2 目前完整鏈：

```text
Stage 1：34 題文字骨架 + 官方答案 + expectedImages mapping
→ Stage 2：使用者以 PowerShell 5.1 上傳 18 張 PNG
→ remote read-back 18 / 18
→ 17 個圖題；16 題 image + 2 題 optionImage（Q22 同時具 image + optionImage）
→ 第二輪 QA
→ 34 題逐題詳解
→ 批次核發永久 questionId + revision: 1
→ preserveOptionOrder = true
→ 回溯相容
→ ACTIVE promotion
→ UI 掛載
```

99-1 目前完整鏈：

```text
Stage 1：34 題文字骨架 + 官方答案 + expectedImages mapping
→ Stage 2：使用者以 PowerShell 5.1 上傳 17 張 PNG
→ remote read-back 17 / 17
→ 15 個圖題；13 題 image + Q9、Q20 各 image + optionImage
→ Q10 pending 回原卷解除
→ 第二輪 QA
→ 34 題逐題詳解
→ 批次核發永久 questionId + revision: 1
→ preserveOptionOrder = true
→ 回溯相容
→ ACTIVE promotion
→ UI 掛載
```

99-2 目前完整鏈：

```text
Stage 1：34 題文字骨架 + 官方答案 + expectedImages mapping
→ Stage 2：使用者以 PowerShell 5.1 上傳 20 張 PNG
→ remote read-back 20 / 20
→ 18 個圖題；Q13、Q29 各 image + optionImage；Q11、Q30 使用 optionImage
→ Q27 pending 回原卷解除
→ 第二輪 QA
→ 34 題逐題詳解
→ 批次核發永久 questionId + revision: 1
→ preserveOptionOrder = true
→ 回溯相容
→ ACTIVE promotion
→ UI 掛載
```


---

# 16. 國文 catalog authority

國文七年級上學期目前以：

```text
115 學年度康軒版國文第一冊
```

作為課次 catalog authority。

主要課次：

```text
第一課　夏夜
第二課　生之歌選
  ├─ 一顆珍珠
  └─ 手的故事
第三課　吃冰的滋味
語文天地一　標點符號使用法
第四課　差不多先生傳
第五課　論語選
第六課　那默默的一群
語文天地二　閱讀策略與資料檢索
第七課　兒時記趣
第八課　紙船印象
第九課　下雨天，真好
第十課　鬧元宵
自學一　善用時間的方法
自學二　拄柺杖的小男孩
自學三　曹操掉下去了
```

出版社版本或學年度改變時，要先核對新實體教材目錄，不直接沿用舊 catalog。

截至 2026-09-23，國文第一冊自編題庫已完成並正式納入永久題目 identity 治理：

```text
第一課〈夏夜〉             簡易／中等／困難
第二課〈生之歌選〉         簡易／中等／困難
第三課〈吃冰的滋味〉       簡易／中等／困難
語文天地一〈標點符號使用法〉 簡易／中等／困難
第四課〈差不多先生傳〉     簡易／中等／困難，各 20 題
第五課〈論語選〉             簡易 30 題／中等 50 題／困難 80 題（合計 160 題）
第六課〈那默默的一群〉     簡易／中等／困難，各 20 題
```

第四～六課三份正式自編題分別位於：

```text
chapter-bank/chinese/7-1/lesson-04/practice-easy.json
chapter-bank/chinese/7-1/lesson-04/practice-medium.json
chapter-bank/chinese/7-1/lesson-04/practice-hard.json

chapter-bank/chinese/7-1/lesson-05/practice-easy.json
chapter-bank/chinese/7-1/lesson-05/practice-medium.json
chapter-bank/chinese/7-1/lesson-05/practice-hard.json

chapter-bank/chinese/7-1/lesson-06/practice-easy.json
chapter-bank/chinese/7-1/lesson-06/practice-medium.json
chapter-bank/chinese/7-1/lesson-06/practice-hard.json
```

第四～六課題目 authority 均為各課 Google Drive canonical 教材知識庫；正式自編題使用 `sourceType: practice-generated`、永久 `questionId`、`revision: 1`、`conceptIds` 與 canonical option identity 相容的可洗牌選項模型。顯示題號 `number` 不作歷史 identity。第五課另保留既有 school-exam sidecar，與 practice-generated 題庫分離。 2026-11-04 題庫擴充採保留原有 60 題 questionId/revision 並新增 100 題方式完成；新增考點含形音義、文言虛詞、三則比較、情境理解與跨章推論，參照 12 校第二次段考命題方向，不將自編題冒充原校真題。第六課目前 canonical 尚未完整列出逐條字音字形／注釋，因此本批自編題不自行補造未有教材 evidence 的字詞考點。

---

2026-11-26：第七課〈兒時記趣〉自編題庫新增簡易 20／中等 30／困難 50 題，共 100 題，採百分比計分、永久 questionId 與 revision: 1。資料位於 `chapter-bank/chinese/7-1/lesson-07/practice-{easy,medium,hard}.json`，透過 `exam-chinese-school.js` 載入；參考教材與三校段考命題方向，自編與真題分離。

2026-12-20：第八課〈紙船印象〉、第九課〈下雨天，真好〉講義題庫各新增 55 題（國字注音 10／語文練習 5／綜合測驗 33／閱讀測驗 7），為講義實力驗收站原題，非自編題、非各校段考題。資料位於 `chapter-bank/chinese/7-1/lesson-08/lecture-{zhuyin,language,comprehensive,reading}.json` 與 `lesson-09/` 同名檔案，透過 `exam-chinese-school.js` 載入，可分段作答或一次作答全部 55 題；國字注音填寫題與語文練習非選擇題改為選擇形式並逐題標示 `adaptedForWeb`。答案為依課文與題意推導之解析（`answerVerified: false`、`aiInferredAnswer: true`），非出版社官方答案卷。

2026-12-28：自學三〈曹操掉下去了〉講義題庫新增 35 題（綜合測驗 30／閱讀測驗 5），為講義實力驗收站原題（p.108–113），非自編題、非各校段考題，全部為標準四選一、無格式轉換。資料位於 `chapter-bank/chinese/7-1/self-03/lecture-{comprehensive,reading}.json`，透過 `exam-chinese-school.js` 載入，可分段作答或一次作答全部 35 題。答案為依課文與題意推導之解析（`answerVerified: false`、`aiInferredAnswer: true`），非出版社官方答案卷；綜合第 5 題列命題疑義，詳解已註明。

# 17. 自然七上 chapter tree

目前 authority 章節樹：

```text
單元 1　生命現象與科學探究
├─ 1-1 生命現象和生物圈
├─ 1-2 科學方法
└─ 1-3 認識實驗室

單元 2　生物體的構造
├─ 2-1 生物體的基本構造
├─ 2-2 細胞的形態和構造
├─ 2-3 有關生命的物質
└─ 2-4 從細胞到生物體

單元 3　生物體內的營養
單元 4　生物體內的運輸作用
單元 5　生物體內的協調作用
單元 6　生物體內的恆定性
跨科主題　尺度的認識與應用
```

尚未提供教材內容的小節可以先建立 catalog，但不自行猜教材內容。

目前 `1-2 科學方法` 已有各校題庫；`1-3 認識實驗室` 已建立簡易／中等／困難練習題與各校題庫。教材、題庫 readiness 應以實際 `chapter-bank` 與對應 catalog 為準。

---

## 17A. 自然科目前檔案結構與題庫定位

自然科目前實際上線資料集中在七年級上學期，接手自然科工作時，應先從 runtime loader 反查實際路徑，不要只依檔名猜測 readiness。

目前主要 runtime：

```text
exam-science-life.js    → 單元 1／1-1
exam-science-banks.js   → 單元 1／1-2
exam-science-lab.js     → 單元 1／1-3
exam-science-unit2.js   → 單元 2／2-1、2-2、2-3、2-4＋單元一～單元二學力診斷評量
```

### 17A.1 單元 1：生命現象與科學探究

目前資料結構：

```text
chapter-bank/science/7-1/unit-01/
├─ section-01/                    # 1-1 生命現象和生物圈
│  ├─ easy.json                   # 目前 0 題
│  ├─ medium.json                 # 目前 0 題
│  ├─ hard.json                   # 目前 0 題
│  ├─ school-exams.json           # 目前 0 題
│  └─ self-study.json             # 27 題；自修原始題
│
├─ section-02/                    # 1-2 科學方法
│  ├─ school-exams.json           # 4 題
│  └─ self-study.json             # 36 題；自修原始題
│
└─ section-03/                    # 1-3 認識實驗室
   ├─ easy.json                   # 20 題
   ├─ medium.json                 # 20 題
   ├─ hard.json                   # 20 題
   ├─ school-exams.json           # 6 題
   └─ self-study.json             # 38 題；自修原始題
```

**1-2 是目前的特殊結構。** 簡易／中等／困難各 20 題，共 60 題，仍直接存在網站根目錄 `index.html` 的 `const banks = {...}` 中，由 `exam-science-banks.js` 透過既有 `banks.easy / medium / hard` 啟動。它們目前不是 `section-02/easy.json`、`medium.json`、`hard.json`；不要因看到這三個 JSON 不存在就誤判 1-2 沒有三級題庫。

目前單元 1 正式題數：

```text
1-1： 27
1-2：100 = 60 三級題 + 4 各校題 + 36 自修題
1-3：104 = 60 三級題 + 6 各校題 + 38 自修題
合計：231
```

以上 231 題截至 2026-09-21 均已建立永久 `questionId` 與 `revision: 1`。其中 1-2 的 60 題雖位於 `index.html`，仍屬正式固定題目，同樣使用永久 question identity。

### 17A.2 單元 2：生物體的構造

目前已建立 runtime 的小節為 2-1、2-2、2-3、2-4，並在 2-4 下方建立「學力測驗（單元一～單元二）」：

```text
chapter-bank/science/7-1/unit-02/
├─ section-01/                    # 2-1 生物體的基本構造
│  └─ self-study.json             # 20 題；自修原始題
├─ section-02/                    # 2-2 細胞的形態和構造
│  └─ self-study.json             # 52 題；自修原始題
├─ section-03/                    # 2-3 有關生命的物質
│  └─ self-study.json             # 33 題；自修原始題
├─ section-04/                    # 2-4 從細胞到生物體
│  └─ self-study.json             # 46 題；自修原始題
└─ assessment-u01-u02/
   ├─ assessment.json             # 第1次學力診斷評量，25 題
   └─ assets/                     # 6 張原題裁圖
```

單元 2 四節自修正式題數為 **151 題**：2-1 共 20 題、2-2 共 52 題、2-3 共 33 題、2-4 共 46 題。

「第1次 學力診斷評量｜單元一～單元二」另有 **25 題**，依圖片考題高速三階段流程完成：
```text
Stage 1：25 題文字骨架 + 解答篇 p.370 正式答案 + 6 題 image pending
→ Stage 2：使用者以 PowerShell 5.1 上傳 6 張裁圖
→ remote read-back 6 / 6
→ Stage 3：Q5、Q21 接 optionImage；Q9、Q12、Q18、Q20 接 image
→ imagePending / optionImagePending = 0
→ 25 題逐題詳解
→ 第二輪 QA
→ 批次核發永久 questionId + revision: 1
→ lifecycle = active
→ 回溯相容
→ UI 正式掛載
```

此評量使用穩定 `examKey = science-7-1-assessment-u01-u02`；歷史作答以 `examKey + questionId` 回溯，不依顯示題序。

### 17A.3 自修原始題的定位

自然科的 `self-study.json` 是正式題庫來源之一，不是暫存檔或 reference。已匯入並進入正式 `questions[]` 的自修原始題，應與自編三級題、各校段考題一樣納入永久 identity、作答紀錄與後續 Question Registry。

目前已處理：

```text
1-1 self-study：27 題
1-2 self-study：36 題
1-3 self-study：38 題
2-1 self-study：20 題
2-2 self-study：52 題
2-3 self-study：33 題
2-4 self-study：46 題
合計：252 題
```

若題目含原始圖片，圖片 asset 與題目 provenance 應保留；建立 `questionId` 時只增加 identity metadata，不改寫題目、選項、答案或圖片對應。

### 17A.4 目前自然科 questionId 進度

截至 2026-09-22：

```text
單元 1：231 題完成
單元 2 四節自修：151 題完成
單元一～二學力診斷評量：25 題完成
-----------------
目前合計：407 題完成永久 question identity
```

空的 `questions[]` 不發 `questionId`。後續新增正式題目時直接發新 ID；既有 ID 不因排序、搬檔、增加新題或 catalog 調整而重新編號。

# 18. 社會七上 chapter tree

目前 authority 章節樹來自 2026-09-19 使用者提供的國一上學期社會課本第一冊實體目錄照片；出版社／學年度／版次尚待封面或版權頁確認。

網站與教材分類採：

```text
社會
├─ 地理
├─ 歷史
└─ 公民
```

七年級上學期第一冊：

```text
地理｜臺灣的環境（上）
├─ 第1章 認識位置與地圖（p.8）
├─ 第2章 世界中的臺灣（p.22）
├─ 問題探究 立足臺灣、連結世界（p.32）
├─ 第3章 地形（p.34）
├─ 第4章 海岸與島嶼（p.48）
├─ 問題探究 從高山高麗菜看臺灣山地的開發與影響（p.58）
├─ 第5章 天氣與氣候（p.60）
├─ 第6章 水文（p.76）
└─ 問題探究 颱風與生活（p.88）

歷史｜臺灣的歷史（上）
├─ 導言 歷史的基礎概念、歷史熱身操（p.92）
├─ 第1章 史前臺灣與原住民文化（p.96）
├─ 第2章 大航海時代各方勢力的競逐（p.106）
├─ 歷史探查 外國人眼中的臺灣（p.116）
├─ 第3章 大航海時代臺灣原住民與外來者（p.118）
├─ 第4章 清帝國統治政策的變遷（p.126）
├─ 歷史探查 面對臺灣——從被動到積極的清帝國（p.138）
├─ 第5章 清帝國時期農商業的發展（p.140）
├─ 第6章 清帝國時期社會文化的變遷（p.150）
├─ 歷史探查 開港通商前後的臺灣社會（p.160）
└─ 臺灣歷史人物調查（p.162）

公民｜公民身分及社群
├─ 第1章 公民與公民德性（p.166）
├─ 第2章 人性尊嚴與人權保障（p.174）
├─ 第3章 家庭生活（p.184）
├─ 第4章 變遷中的家庭（p.194）
├─ 第5章 學生權利與校園生活（p.204）
├─ 第6章 部落與公民參與（p.216）
├─ 資料活動 如何進行田野觀察（p.226）
└─ 附錄 圖片來源（p.228）
```

冊末另有附件 1「經緯線地球模型組」（p.236）與附件 2「台鐵北迴操作模型組」。附件不列入正式章節樹。

完整 catalog authority：`curriculum-catalog/social-7-1.md`。

尚未提供教材內容的章節可以先建立 catalog，但不自行猜課本內容；收到課本／講義後再依教材整理 SOP 建立 Drive 原始 evidence、教材辨識檔與 canonical 教材知識庫。

目前歷史第2章〈大航海時代各方勢力的競逐〉已完成第一輪教材建置：

```text
教材頁次：p.106～117
小節：
├─ 2-1 大航海時代的到來
├─ 2-2 各方勢力在臺灣的競逐
├─ 課後閱讀 熱蘭遮城與大員市鎮
├─ 歷史漫談 第2章回顧
└─ 歷史探查 外國人眼中的臺灣

已完成：
原始教材照片 12 張歸檔
→ 教材辨識檔
→ canonical 教材知識庫
→ 核心概念／考點／迷思／題型
→ concept ID 候選

已完成題庫：
歷史第2章〈大航海時代各方勢力的競逐〉：簡易／中等／困難各 20 題，共 60 題，已接入 GitHub Pages 題庫系統

待完成：
圖像／地圖／史料判讀題
各校段考 chapter mapping
```

目前地理第1章〈認識位置與地圖〉已完成第一輪教材建置：

```text
教材頁次：p.6～21
小節：
├─ 1-1 如何表示位置
├─ 1-2 經緯線網格
├─ 1-3 位置與生活的關聯
└─ 1-4 如何閱讀地圖

已完成：
原始教材照片歸檔
→ 教材辨識檔
→ canonical 教材知識庫
→ 核心概念／考點／迷思／題型
→ concept ID 候選

已完成題庫：
地理第1章〈認識位置與地圖〉：簡易／中等／困難各 10 題
地理第2章〈世界中的臺灣〉：簡易／中等／困難各 20 題

待完成：
出版社／學年度／版次確認
圖像型題目與地圖判讀題擴充
各校段考 chapter mapping
machine-readable curriculum 同步
```


## 18.1 社會科目前正式題庫檔案結構

社會科網站入口固定採「社會 → 地理／歷史／公民」三分支。正式固定題庫目前集中在：

```text
chapter-bank/social/7-1/
├─ geography/
├─ history/
└─ civics/
```

runtime authority 為 `exam-social-banks.js`。接手社會科題庫時，應先從其中的 chapter registry 反查實際 `path`，不要只依 catalog 章節存在與否推定題庫已上線。

目前三級題庫檔名統一使用：

```text
practice-easy.json
practice-medium.json
practice-hard.json
```

### 18.1.1 地理

目前正式上線第 1～4 章：

```text
chapter-bank/social/7-1/geography/
├─ chapter-01/                    # 第1章 認識位置與地圖
│  ├─ practice-easy.json          # 10 題
│  ├─ practice-medium.json        # 10 題
│  └─ practice-hard.json          # 10 題
├─ chapter-02/                    # 第2章 世界中的臺灣
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
├─ chapter-03/                    # 第3章 地形
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
├─ chapter-04/                    # 第4章 海岸與島嶼
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
└─ chapter-05/                    # 第5章 天氣與氣候（講義題庫，非三級自編）
   ├─ reference.json              # 講義重點整理（p.40–42，8 sections）
   ├─ lecture-basic.json          # 講義基礎實力題 17 題
   ├─ lecture-advanced.json       # 講義精熟思考題 20 題
   └─ lecture-literacy.json       # 講義素養 UP 題組 5 題
```

目前地理三級自編正式題庫共 **210 題**；第 5 章〈天氣與氣候〉另建講義原題題庫 **42 題**（基礎17＋精熟20＋素養5，附 WebP 圖，答案依講義推導、非官方答案卷）與教材參考資料，已接入網站。第 6 章〈水文〉仍存在於正式 chapter tree，尚未建立題庫。

### 18.1.2 歷史

目前正式上線第 1～3 章：

```text
chapter-bank/social/7-1/history/
├─ chapter-01/                    # 第1章 史前臺灣與原住民文化
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
├─ chapter-02/                    # 第2章 大航海時代各方勢力的競逐
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
└─ chapter-03/                    # 第3章 大航海時代臺灣原住民與外來者
   ├─ practice-easy.json          # 20 題
   ├─ practice-medium.json        # 20 題
   └─ practice-hard.json          # 20 題
```

目前歷史正式題庫共 **180 題**。第 4～6 章目前尚未建立並接入正式三級題庫。

### 18.1.3 公民

目前正式上線第 1～3 章：

```text
chapter-bank/social/7-1/civics/
├─ chapter-01/                    # 第1章 公民與公民德性
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
├─ chapter-02/                    # 第2章 人性尊嚴與人權保障
│  ├─ practice-easy.json          # 20 題
│  ├─ practice-medium.json        # 20 題
│  └─ practice-hard.json          # 20 題
└─ chapter-03/                    # 第3章 家庭生活
   ├─ practice-easy.json          # 20 題
   ├─ practice-medium.json        # 20 題
   └─ practice-hard.json          # 20 題
```

目前公民正式題庫共 **180 題**。第 4～6 章目前尚未建立並接入正式三級題庫。

### 18.1.4 題庫 identity 進度

截至 2026-09-21，目前正式上線的社會科固定題庫已全部完成永久 question identity：

```text
地理：210 題
歷史：180 題
公民：180 題
-------------
合計：570 題
```

以上 570 題均已有永久 `questionId` 與 `revision: 1`。既有 `questionId` 不因新增題目、排序、搬移檔案或 catalog 調整而重新編號。

目前上述 runtime 題庫中沒有另外接入 `school-exams.json` 或 `self-study.json` sidecar。未來若匯入各校段考、自修原始題或其他正式固定題型，只要進入正式 `questions[]`，就應依相同治理規則發新的永久 `questionId`；不要與既有三級題重新編號。

`reference.json`、教材 canonical、課本原始 evidence 與題庫 `questions[]` 的角色不同；reference／教材資料本身不因本次 question identity migration 而轉成正式作答題目。

---

# 18A. 英文資料結構與定位

英文目前有三條不同資料主線，**不要把七上章節題庫、GEPT 閱讀題、GEPT 字彙資料庫混在一起**。接手英文工作時，先依下列結構定位資料。

## 18A.1 七年級上學期章節題庫

七上 catalog authority：

```text
curriculum-catalog/english-7-1.md
```

目前正式可作答的章節題庫為 Lesson 1、Lesson 2；每課簡易／中等／困難各 15 題，共 45 題／課、90 題。實際檔名是 `easy.json / medium.json / hard.json`，**不是** `practice-easy.json` 等名稱。

```text
chapter-bank/english/7-1/
├─ get-ready/
│  └─ reference.json
├─ lesson-01/
│  ├─ reference.json
│  ├─ easy.json
│  ├─ medium.json
│  └─ hard.json
└─ lesson-02/
   ├─ reference.json
   ├─ easy.json
   ├─ medium.json
   └─ hard.json
```

前端 registry / runtime authority 在：

```text
exam-catalog.js
```

其中 `ENGLISH_7_1_LESSONS` 直接記錄 `referencePath` 與各 difficulty bank path。找不到英文七上題庫時，**先讀 `exam-catalog.js`，不要猜路徑或檔名**。

目前 Lesson 1、Lesson 2 共 90 題已建立永久 `questionId` 與 `revision: 1`；後續新增 Lesson 3～6、Review 或其他固定正式題庫時，依正式題目 identity 規則發新 `questionId`，既有 ID 不重編。

## 18A.2 GEPT 閱讀題庫

GEPT Reading 是**固定正式題目**，資料模型與一般正式題庫相同，因此每題使用永久 `questionId`。

目前 GitHub 已上線第一～第五回：

```text
chapter-bank/english/gept/elementary/reading/
├─ round-01.json             35 題
├─ round-02.json             26 題
├─ round-02-q07-15.json       9 題
├─ round-03.json             35 題
├─ round-04.json             35 題
├─ round-05.json             35 題
├─ round-06.json             35 題
├─ round-07.json             35 題
├─ round-08.json             35 題
├─ round-09.json             35 題
├─ round-10.json             35 題
├─ round-11.json             35 題
└─ round-12.json             35 題
```

第二回因既有資料結構拆成主檔 26 題＋補充檔 9 題，合計仍為 35 題。以上共 175 題已建立永久 `questionId` 與 `revision: 1`。

GEPT Reading runtime registry：

```text
exam-english-gept.js
```

目前第一～十二回均已建立正式 JSON 並在 registry 中為 `ready: true`；第十～十二回答案均已依原書解答頁正式核對。

## 18A.3 GEPT 初級字彙資料庫：特殊例外

GEPT Vocabulary **不是固定靜態題庫**。題目由字庫動態產生，因此不要替每次生成的 10／20／50／100 題建立永久 `questionId`。

字彙 canonical authority 在 Google Drive / Google Sheet，而不是 GitHub chapter-bank。主要來源：

```text
GEPT_beginner_vocabulary_master
Spreadsheet ID: 1ontnUCuHdV68ngqNi6D1HXJOj3vmxiegsFGjfKVLSrE
Worksheet: Vocabulary
```

主要欄位：

```text
id
word
word_norm
part_of_speech
chinese
note
level
academic_vocab
source_page
```

目前約 2397 source rows、2216 distinct `word_norm`。既有 source `id` 已被前端／服務層作為 `vocabId` identity 使用；**不得因排序、整理或新增字彙而重新編號**，也不要改成 timestamp questionId。

字彙系統 identity 分工：

```text
vocabId
→ 字彙 record 的長期 identity
→ Firebase vocabularyProgress 文件識別的一部分

wordNorm
→ 同一英文單字的語意／曝光統計單位
→ vocabularyState exposure / targetCount

questionId
→ 不用於每次動態生成的 GEPT Vocabulary 題目
```

目前 Firebase progress key 維持：

```text
gept-elementary:{vocabId}
```

前端相容邏輯可接受 `item.vocabId ?? item.id`。未規劃 Firestore migration 前，**不要修改既有 progress key 或重編 vocabId**。

相關 authority / runtime：

```text
ENGLISH_Database.MD
LEARNING_HISTORY_FIREBASE.md
exam-english-vocabulary-simple.js
```

因此英文題目 identity 的快速判斷是：

```text
英文七上固定章節題 → questionId
GEPT Reading 固定閱讀題 → questionId
GEPT Vocabulary 動態生字題 → vocabId，不發永久 questionId
```

---

# 19. 學習歷程與 AI 診斷

現行學習歷程 authority：

```text
LEARNING_HISTORY_FIREBASE.md
```

一般測驗：

```text
Google 登入
→ Firebase Authentication
→ 本機 examRecords.v1
→ firebase-firestore-sync.js
→ Firestore users/{uid}/attempts/*
→ 我的學習歷程／管理學員歷程
```

英文單字記憶：

```text
vocabularyProgress
+
vocabularyState/gept-elementary-markov
```

目前前端 AI 主要使用：

```text
firebase-ai-direct.js
firebase-english-ai-direct.js
→ Firebase AI Logic
→ App Check 保護
```

`exam-gpt-analysis.js` 仍保留透過 Private `Exam-Record` 建立 request/result 的舊流程，因此目前屬於**相容／legacy path**；新功能原則上不要再依賴 GitHub Token 才能使用 AI。

AI 診斷原則：

- 依教材、題目與實際錯題證據分析。
- 不可因一題錯誤就擴張成「整章都不熟」。
- 題目內容與答案仍回到原始 evidence／canonical／正式答案 authority。
- AI 結果是學習輔助，不反向成為教材或正式答案 authority。
- 修改 Firebase schema 前，先更新 `LEARNING_HISTORY_FIREBASE.md` 並確認舊資料相容性。

---

# 20. GitHub 主要結構與文件 authority

主要文件：

```text
Exam/
├─ README.md
├─ EXAM_WORKFLOW.md
├─ TEXTBOOK_COLLECTION_WORKFLOW.md
├─ ENGLISH_Database.MD
├─ LEARNING_HISTORY_FIREBASE.md
├─ Android學生機設計.MD
│
├─ curriculum-catalog/
│  ├─ chinese-7-1.md
│  ├─ english-7-1.md
│  ├─ math-7-1.md
│  ├─ science-7-1.md
│  └─ social-7-1.md
│
├─ chapter-bank/
├─ past-exams/
├─ assets/
├─ index.html
├─ exam-*.js
├─ firebase-*.js
└─ .github/workflows/
```

文件角色：

| 文件 | Authority / 用途 |
|---|---|
| `README.md` | 全專案大原則、大架構、authority map、目前總狀態 |
| `EXAM_WORKFLOW.md` | 所有科目各校段考／公開題庫共同母 SOP |
| `TEXTBOOK_COLLECTION_WORKFLOW.md` | 課本、講義、教材照片與 Drive canonical 母 SOP |
| `ENGLISH_Database.MD` | 英文 GEPT 閱讀／字彙資料庫現況與 authority |
| `LEARNING_HISTORY_FIREBASE.md` | 現行 Firebase 登入、學習歷程、單字狀態與維護 authority |
| `docs/superpowers/specs/2026-09-21-question-bank-governance-design.md` | 正式題庫永久 `questionId`、append-only、revision、正式化／退役治理 authority |
| `docs/superpowers/specs/2026-09-21-question-history-recall-design.md` | 固定題／GEPT 作答歷史、回溯與 history-domain 規格 authority |
| `Android學生機設計.MD` | Student Exam Android App、SM-T220 裝置與系統層 runbook |
| `MATH_DIAGRAM_SYSTEM.md` | 自有數學繪圖系統、diagram schema、renderer、3D 教材式投影與 roadmap 的專門 authority |
| `curriculum-catalog/*.md` | 各科實體教材章節／課次 catalog authority |
| 有日期的 collection MD | 當次教材收集 snapshot，不作為 live status 的最高 authority |

`CHINESE_SCHOOL_EXAM_WORKFLOW.md` 已不再是目前 repository 文件；國文與其他科的段考共同規則統一由 `EXAM_WORKFLOW.md` 管理。

程式主要資料區：

```text
chapter-bank/
→ 各科章節自編題／各校題／reference

past-exams/
→ 正式歷屆試題與必要原卷 assets

curriculum-catalog/
→ 課程樹與教材定位

firebase-*.js
→ Authentication / Firestore / AI / account / admin learning

exam-*.js
→ 題庫 runtime / catalog / navigation / records / subject modules
```

詳細題數與某章是否 ready，優先讀實際資料檔與該科 catalog；README 不作為每一個動態題數的唯一 authority。

---

# 21. 版權與 provenance

- 使用者提供的課本／講義可保存私人 Drive 作個人學習參考。
- 原始教材與完整段考卷以私人 Drive 保存為主。
- 「網路上可下載」不代表可無限制公開重製。
- 公開 GitHub 保存網站需要的結構化題庫與必要 assets。
- 來源權利或重製條件不清楚時採保守方式。
- 題目結構化後仍保留 provenance。
- 題意有疑義時回到原卷／原教材，不靠模型記憶自行補字。

---

# 22. 安全規則

## GitHub Token

- 不寫入 repository。
- 不寫入 README。
- 不貼到對話。
- 僅供仍需 GitHub 私有資料操作的相容功能使用。
- 不得把 GitHub Token 當成 Firebase 登入、Firestore 學習歷程或 Firebase AI Logic 的必要條件。
- 若使用 fine-grained PAT，權限維持最小化。

## Firebase / AI

- 不把真正的私密服務端 secret 寫入公開 repository。
- Firebase Web config 本身不是服務端密鑰；真正的存取限制由 Firestore Security Rules、Authentication、App Check 與後端規則負責。
- 目前 AI 主要透過 Firebase AI Logic；不得為了方便把私人 Gemini server key 直接寫進公開 JavaScript。
- 舊 Exam-Record / GitHub Actions AI workflow 若仍使用 secret，secret 必須留在 private repository / Actions Secrets。

## Google Drive

- README 不紀錄 Google 帳號 token、私人 folder ID 或分享憑證。
- Drive 教材與段考原始資料預設視為私人參考資料。
- Google Drive 的修改範圍仍受第 7 節強制限制。

## 公開 operational identifier

公開文件若記錄 email、Apps Script endpoint、Firebase project identifier 或其他 operational identifier，必須是刻意公開且不構成權限憑證；不必要者不應留在 README。

---

# 23. 新資料進來時的標準判斷

```text
這是教材？
→ TEXTBOOK_COLLECTION_WORKFLOW
→ Drive evidence / 辨識檔 / canonical
→ 必要時更新 curriculum-catalog

這是各校段考？
→ EXAM_WORKFLOW
→ 原卷／答案留 Drive
→ census
→ 分類索引
→ chapter-bank

這是正式基測／會考？
→ 保留整卷
→ past-exams
→ 文字層
→ 原卷圖片
→ 詳解 QA
→ UI

這是英文 GEPT／字彙資料？
→ ENGLISH_Database.MD
→ 依各自 authority 流程處理

這是新自編題／新匯入題，準備納入正式題庫？
→ 先讀本節 23.1
→ 再讀 question-bank-governance-design.md
→ 通過正式題目 Definition of Done 後才可標為 active

這是學生作答／學習歷程？
→ LEARNING_HISTORY_FIREBASE.md
→ Firebase Authentication / Firestore

這是 Student Exam 平板／Kiosk／SM-T220？
→ Android學生機設計.MD
```

Private `Exam-Record` 只在既有相容流程或明確需要 private GitHub 資料時使用；不要再把所有學生資料預設導向 Exam-Record。

不要把不同資料模型混在一起。

---

## 23.0 圖片考題高速建置：三階段標準流程

圖片型考題的正式生產流程固定為三步。目標是把「辨識」「binary 上傳」「正式題庫收尾」拆開，避免同一題在每一階段反覆停頓。

### 第 1 階段：辨識圖片 → 文字檔 → 題目骨架

使用者提供題目圖片；若題目有附圖，使用者會盡量先切成獨立圖片區塊。

ChatGPT 第一輪只做：

```text
讀取整批題目圖片
↓
辨識題號／題幹／選項／可見答案
↓
整理成文字檔
↓
直接建立題目骨架
↓
為需要附圖的題目記錄預期圖片檔名／標籤
```

題目骨架可先包含：

```text
number / originalQuestionNumber
q
o[]
a（來源清楚時）
source/provenance 基本資訊
imageLabel / expectedImageName（有圖題）
```

這一階段的原則：

- 整批連續辨識，不逐題停下做正式 QA。
- 模糊處直接標 `[待人工確認]`。
- 不要求先完成詳解。
- 不要求先建立 `questionId / revision`。
- 不做 runtime / Pages deploy。
- 不要求 ChatGPT 搬運 binary 圖片。
- 題目已經先「做成可接圖的題目骨架」，不是只留下散亂 OCR 文字。

### 第 2 階段：使用者用 PowerShell 5.1 上傳已切割題圖

需要附圖的題目，由使用者自行準備／切割好圖片。

ChatGPT 的工作是：

```text
依本批實際路徑
→ 給 PowerShell 5.1 指令
→ 指定來源圖片資料夾
→ 指定 E:\Exam 對應 assets 目錄
→ Copy-Item
→ git add / commit / fetch / rebase / push
```

使用者執行 PS5.1，把 binary 圖片直接送到 GitHub。

原則：

- 圖片 binary 不經聊天／connector 來回搬運。
- 使用既有 `E:\Exam` 本機 repository。
- 上傳前後保留圖片檔名與題號對應。
- Push 前依本專案 Git 規則 `fetch + rebase`，避免覆蓋其他工作。
- Push 完後由 ChatGPT 做 GitHub remote read-back，確認圖片實際存在。

標準 PS5.1 任務形式由 ChatGPT 依當批路徑產生，例如：

```powershell
$repo = "E:\Exam"
$src  = "<本批裁圖資料夾>"
$dst  = Join-Path $repo "<GitHub assets 相對目錄>"

New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item (Join-Path $src "*.png") $dst -Force

Set-Location $repo
git fetch origin main
git checkout main
git rebase origin/main
git add "<GitHub assets 相對目錄>"
git commit -m "<本批圖片 commit>"
git fetch origin main
git rebase origin/main
git push origin main
```

實際執行時，ChatGPT 應替換成當批真實路徑與檔名，不要求使用者自己猜。

### 第 3 階段：接圖 → 詳解 → 正式題庫 → 回溯相容 → 上線

圖片確認已在 GitHub 後，ChatGPT 一次完成正式收尾：

```text
remote read-back 圖片
↓
題目骨架接上 image / optionImage / images
↓
核對題幹／選項／答案
↓
製作逐題詳解
↓
補正式 provenance / chapter mapping
↓
批次核發永久 questionId
↓
revision = 1
↓
套用 canonical option identity / preserveOptionOrder 規則
↓
確認與現行作答歷史／回溯功能相容
↓
寫入正式 chapter-bank / past-exams
↓
runtime 接線
↓
QA
↓
GitHub Pages 上線
```

這一階段才套用第 23.1 節 Definition of Done 與 question-bank governance spec。

若少數題目仍有疑義：

```text
清楚題 → 正式上線
疑義題 → pending
```

不得讓少數 pending 題拖住整批正式題。

### 三階段的工作分工

```text
第 1 階段
ChatGPT 主導
→ 圖片辨識 + 文字檔 + 題目骨架

第 2 階段
使用者執行
→ ChatGPT 提供 PS5.1
→ 使用者把已裁題圖直接推上 GitHub

第 3 階段
ChatGPT 主導
→ 接圖 + 詳解 + questionId/revision + 回溯規則 + 正式上線
```

這是圖片考題的預設高速建置模式。除非使用者另有指示，不再把 questionId、詳解、runtime、deploy 前移到第 1 階段。

---

## 23.1 新正式題目納入硬規則（Definition of Done）

本節是**未來所有正式題庫的共同入口規則**。

不論題目來自：

```text
AI 自編
人工自編
教材轉題
各校段考
正式歷屆
外部公開題庫
批次匯入
```

只要最後要成為網站上的「正式固定題」，都必須遵守同一套治理方式。

完整 identity / revision 設計 authority：

```text
docs/superpowers/specs/2026-09-21-question-bank-governance-design.md
```

### 23.1.1 先分類來源，再建立題目

正式題目先確定：

```text
practice-generated
official-past-exam
school-exam
```

不得先把題目塞進 bank，之後才回頭猜來源。

其中：

```text
practice-generated
→ 必須依教材 evidence / canonical / curriculum 建立
→ AI 不得脫離教材 authority 自由補內容

school-exam
→ 原卷與答案 authority 保留
→ school / year / exam / originalQuestionNumber 等 provenance 不得丟失

official-past-exam
→ 原卷題序、原始選項、官方答案、原圖 asset 均保留
```

### 23.1.2 draft / test 不等於正式題

AI 或工具生成的新題，預設只能視為：

```text
draft
或
test
```

只有經過 QA 並明確 promotion 後，才成為：

```text
active
```

一旦成為 active 正式題，就進入永久 identity 與 append-only 管理。

### 23.1.3 正式固定題必須有永久 identity

每一題 active 的正式靜態題都必須有：

```text
questionId: string
revision: integer
```

新題第一次正式納入：

```text
revision = 1
```

目前 `questionId` 建議格式：

```text
YYMMDDHHmmssSSS
```

產生 ID 前必須先查 repository authority，避免重複。

禁止把下列欄位當永久 identity：

```text
number
originalQuestionNumber
陣列 index
畫面順序
章節內第幾題
```

### 23.1.4 正式題庫一律 append-only

active 後：

```text
新增題目
→ append

新增題目後
→ 不重編既有 questionId

搬章節／換顯示順序／被另一份考卷重用
→ questionId 不變

既有正式題
→ 不可偷偷換成另一題
```

修正同一題的：

```text
錯字
詳解
metadata
已查證的答案修正
同一題的非實質內容修訂
```

保留同一個 `questionId`，並提高 `revision`。

若修改後已經變成**實質不同的新題目**：

```text
舊題保留／retire
+
新題取得新的 questionId
```

不得用舊 ID 覆蓋成新題。

### 23.1.5 選項 identity 與洗牌規則

題庫來源中的選項順序是 canonical presentation。

自編練習題允許 runtime 洗牌，但必須保留 canonical option identity，讓：

```text
selectedCanonicalIndex
correctCanonicalIndex
```

可以跨不同 A/B/C/D 顯示位置正確追蹤。

各校段考／正式歷屆原則上：

```text
preserveOptionOrder = true
```

保留原卷選項順序。

### 23.1.6 正式納入前的最低 QA gate

一題要從 draft / test 升格 active，至少確認：

```text
[ ] sourceType 已確定
[ ] authority / provenance 可追溯
[ ] 題幹完整
[ ] 選項完整（若為選擇題）
[ ] 正確答案已核對
[ ] explanation / 詳解已完成必要 QA
[ ] 圖片／表格／diagram asset 已完成或有明確 pending 狀態
[ ] questionId 已核發且全 repo 唯一
[ ] revision 已設定
[ ] chapter / lesson / section 定位正確
[ ] conceptIds 能可靠建立時已建立；不能可靠建立時不亂猜
[ ] source schema 可被正式 loader 讀取
[ ] UI 實際可作答
[ ] GitHub remote read-back 已確認
```

其中任何 blocking 項目未完成：

> **不得因為「題目看起來可以做」就直接視為正式題。**

### 23.1.7 新題與既有歷史必須相容

正式題一旦建立 history，就必須維持：

```text
questionId
+
questionRevision
```

可回溯。

因此未來新增題目：

- 不得讓舊 attempt 因重編題號而指到另一題。
- 不得把 display `number` 當歷史 identity。
- 不得因加入新題就重算舊題的永久 ID。
- 修訂題目時必須讓舊 attempt 仍能知道學生當時看到的是哪個 revision。

學習歷程的實際保存與回溯規則以：

```text
LEARNING_HISTORY_FIREBASE.md
docs/superpowers/specs/2026-09-21-question-history-recall-design.md
```

為 authority。

### 23.1.8 GEPT Vocabulary 是明確例外

GEPT Vocabulary 是動態生成系統，永久 learning-item identity 已經是：

```text
vocabId
```

因此：

```text
不要為每次動態出現的字彙題製造 questionId
```

整份歷史考卷回溯使用：

```text
historyDomain = vocabulary
vocabularyItems[] session snapshot
```

但長期單字統計 authority 仍是：

```text
vocabId
vocabularyProgress
vocabularyState
```

### 23.1.9 未來 AI／批次工具也必須遵守同一規則

自動生成工具可以：

```text
產生 draft
補 metadata
建議 concept
協助 QA
批次建立候選題
```

但不得因為是自動化就跳過 promotion gate。

標準流程固定為：

```text
authority / evidence
↓
draft / test
↓
QA
↓
永久 questionId + revision
↓
active 正式題
↓
append-only 維護
↓
作答歷史可長期回溯
```

這是後續擴充全科題庫時的預設規則；除非 README 或更高 authority 明確修訂，否則新題一律依此方式建立。

---

# 24. 新對話／接手規則

新的 ChatGPT 對話繼續本專案時：

1. 先讀 GitHub `main` 的 `README.md`，掌握大原則與 authority map。
2. 再依任務讀對應專門文件：
   - 教材：`TEXTBOOK_COLLECTION_WORKFLOW.md`
   - 各校段考：`EXAM_WORKFLOW.md`
   - 英文 GEPT／字彙：`ENGLISH_Database.MD`
   - 學習歷程／Firebase：`LEARNING_HISTORY_FIREBASE.md`
   - 正式題目建立／questionId／revision：`docs/superpowers/specs/2026-09-21-question-bank-governance-design.md`
   - 題目歷史／回溯：`docs/superpowers/specs/2026-09-21-question-history-recall-design.md`
   - Android 學生機：`Android學生機設計.MD`
   - 數學繪圖系統：`MATH_DIAGRAM_SYSTEM.md`
   - 各科課程樹：`curriculum-catalog/*.md`
3. 再讀 GitHub `main` 的實際最新程式與資料；文件若與程式／資料不一致，先確認真正 authority，再修文件。
4. 不要從舊對話印象直接假設 repository 狀態。
5. 涉及教材時，先查 Drive 對應 canonical。
6. 涉及正式歷屆題時，遵守第 11～15 節。
7. 涉及圖片／PDF 大量輸入時，先依第 23.0 節完成 RAW → STAGING；只有明確要正式納入題庫時，才進第 23.1 節。
9. 涉及任何新正式固定題建立／匯入／AI 生成／promotion 時，必須遵守第 23.1 節與 question-bank governance spec；未通過 Definition of Done 不得標為 active。
10. 正式題目遇到模糊／矛盾時立即標記並請使用者協助，不要陷入長時間判讀。
8. 對單一疑問題可暫停，但其他清楚題目繼續處理。
11. 文字／JSON／JS／HTML／CSS 預設 GitHub-first。
12. Binary／PDF／裁圖才回本機，且必須 remote-first。
13. 本機工作完成後 push 前再 `fetch + rebase`，防止其他工作同時更新 `main`。
14. Push 後 remote read-back，不能只相信本機。
15. 網站 UI 問題先確認首頁 deployment 時間戳，排除舊快取。
16. 完成新 canonical、新章節、新段考批次、新歷屆試卷或重大網站功能後，更新真正負責該狀態的文件；README 只同步大架構與重要里程碑。
17. Google Drive 修改只能在 `D:\我的雲端硬碟\國中教材參考資料` 及其子路徑。
18. 遇到「static catalog + runtime patch」衝突時，優先收斂正式 authority，不再新增另一層 patch。
19. 有日期的 collection MD 視為歷史 snapshot；live status 以正式 catalog、資料檔與專門 authority 文件為準。

---

# 25. 目前工作進度

## 已完成／已建立

### 平台

- [x] GitHub Pages 題庫網站
- [x] 手機 responsive
- [x] 五科 + 歷屆考題主入口
- [x] 社會科採「社會 → 地理／歷史／公民」
- [x] deployment 時間戳版本
- [x] 瀏覽器／手機返回鍵逐層導航
- [x] 作答紀錄／錯題複習
- [x] 自編題選項隨機排列
- [x] 各校題／正式歷屆題保留原始選項順序
- [x] 未答與錯答分離

### 學習歷程 / AI

- [x] Firebase Google Authentication
- [x] 一般測驗 Firestore `attempts` 同步
- [x] 學生「我的學習歷程」
- [x] 管理者跨學員歷程讀取
- [x] GEPT 字彙 `vocabularyProgress` / `vocabularyState`
- [x] 固定題 schema v3：`questionId / questionRevision / canonical option identity`
- [x] 每題作答次數／錯題次數／上次結果
- [x] 同一固定考卷歷次回溯與前後導航
- [x] GEPT Vocabulary `vocabularyItems[]` session snapshot 與整份考卷回溯
- [x] 固定題 recall 與 GEPT session recall 狀態隔離
- [x] Firebase AI Logic 直接分析
- [x] Firebase App Check
- [x] 舊 Private Exam-Record 同步／AI path 保留相容性

### 教材與題庫

- [x] Google Drive canonical 教材架構
- [x] 國文七上 catalog authority
- [x] 英文七上 catalog authority
- [x] 數學七上 catalog authority
- [x] 自然七上 chapter tree
- [x] 社會七上第一冊 chapter tree
- [x] 英文 Lesson 1、Lesson 2 reference + 簡易／中等／困難題庫
- [x] 數學七上 1-1〈正數與負數〉自編題庫：簡易 20 題／中等 10 題／困難 12 題（10 選擇＋2 手寫），共 42 題；8 題直接使用 number-line SVG renderer
- [x] 數學七上 1-2〈正負數的加減〉自編題庫：簡易 20 題／中等 10 題／困難 12 題（10 選擇＋2 手寫），共 42 題；8 題直接使用 number-line SVG renderer
- [x] 數學七上 1-3〈正負數的乘除〉自編題庫：簡易 20 題／中等 10 題／困難 12 題（10 選擇＋2 手寫），共 42 題；涵蓋乘除符號、多因數判號、運算順序、分配律與情境題
- [x] 數學七上 1-4〈指數記法與科學記號〉自編題庫：簡易 20 題／中等 10 題／困難 12 題（10 選擇＋2 手寫），共 42 題；涵蓋負底數、10 的整數次方、科學記號轉換、位數與數量級比較
- [x] 自然 1-1、1-2、1-3 題庫工作流；1-1 已加入新無敵自然自修題庫
- [x] 自然 2-1、2-2 題庫入口與新無敵自然自修題庫
- [x] 社會地理第1章、第2章三級文字自編題庫
- [x] 社會地理第3章〈地形〉教材 canonical（p.34～47）
- [x] 社會地理第3章〈地形〉文字自編題庫：簡易／中等／困難各 20 題，共 60 題
- [x] 社會地理第4章〈海岸與島嶼〉教材 canonical（p.48～59）
- [x] 社會地理第4章〈海岸與島嶼〉文字自編題庫：簡易／中等／困難各 20 題，共 60 題
- [x] 社會歷史第1章〈史前臺灣與原住民文化〉（含導言）文字自編題庫：簡易／中等／困難各 20 題，共 60 題
- [x] 社會歷史第2章〈大航海時代各方勢力的競逐〉文字自編題庫：簡易／中等／困難各 20 題，共 60 題
- [x] 社會歷史第3章〈大航海時代臺灣原住民與外來者〉教材 canonical（p.118～125）；簡易／中等／困難各 20 題，共 60 題，已接入 GitHub Pages 題庫系統
- [x] 社會公民第1章〈公民與公民德性〉教材 canonical（p.166～173）；簡易／中等／困難各 20 題，共 60 題，已接入 GitHub Pages 題庫系統
- [x] 社會公民第2章〈人性尊嚴與人權保障〉教材 canonical（p.174～183）；簡易／中等／困難各 20 題，共 60 題，已接入 GitHub Pages 題庫系統
- [x] 社會公民第3章〈家庭生活〉教材 canonical（p.184～193）；教材辨識、考點／迷思／concept ID 與簡易／中等／困難各 20 題，共 60 題皆完成，已接入 GitHub Pages 題庫系統
- [x] 各校段考拆題 SOP
- [x] 正式歷屆考題 SOP

### 歷屆試題

- [x] 基測數學 90-1 ～ 96-2 已建立
- [x] 歷屆 PDF 圖題採 Image / PDF Crop Annotator 人工框選＋crop_manifest 流程
- [x] 原卷圖題裁圖規則
- [x] 逐題詳解作為第二輪 QA

## 數學七上 1-1 自編題庫里程碑（2026-09-21）

目前 `1-1 正數與負數` 已正式接入 GitHub 題庫系統：

```text
chapter-bank/math/7-1/1-1/
├─ easy.json    20 題
├─ medium.json  10 題
└─ hard.json    12 題（10 選擇＋2 手寫）
```

來源策略：

```text
Google Drive canonical 教材知識庫
+ 其他參考題庫 01 的題型 census
→ 只吸收概念、常見問法、難度與 distractor 結構
→ 重新設計全新題目
→ 不直接複製原題文字或原圖
```

圖題策略：

```text
自編數線題
→ question.diagram
→ type: number-line
→ exam-diagram-renderer.js
→ SVG 即時繪製
```

目前共 42 題；其中 8 題使用 `number-line` diagram spec，困難題另含 2 題手寫計分題。

`exam-math-catalog.js` 已將 1-1 從「題庫待建」改為可進入的分級題庫入口，並依難度載入對應 JSON。

---
## 數學七上 1-2 自編題庫里程碑（2026-09-21）

`1-2 正負數的加減` 已正式接入 GitHub 題庫系統：

```text
chapter-bank/math/7-1/1-2/
├─ easy.json    20 題
├─ medium.json  10 題
└─ hard.json    12 題（10 選擇＋2 手寫）
```

核心範圍涵蓋：

```text
同號／異號加法
減法轉加相反數
加減混合
相反數抵消
絕對值
數線兩點距離
中點
等距點
溫度／收支／樓層等情境
```

其中 8 題直接使用 `number-line` diagram spec，透過 `exam-diagram-renderer.js` 即時產生 SVG，不使用外部題庫原圖。

`exam-math-catalog.js` 已將 1-2 從「題庫待建」改成可進入的分級題庫入口。

---
## 數學七上 1-3 自編題庫里程碑（2026-09-21）

`1-3 正負數的乘除` 已正式接入 GitHub 題庫系統：

```text
chapter-bank/math/7-1/1-3/
├─ easy.json    20 題
├─ medium.json  10 題
└─ hard.json    12 題（10 選擇＋2 手寫）
```

核心範圍：

```text
同號正／異號負
0、1、-1 的特殊性
多個負因數的奇偶判號
正負數除法與除數不可為 0
乘除同級由左至右
括號與四則運算順序
乘法交換律／結合律
分配律與提公因數巧算
計分、位移與重複變化量情境
```

本節目前共 42 題；以計算與代數結構為主，因此沒有強行加入數線圖。困難題另含 2 題手寫計分題。

`exam-math-catalog.js` 已將 1-3 從「題庫待建」改成可進入的分級題庫入口。

---
## 數學七上 1-4 自編題庫里程碑（2026-09-21）

`1-4 指數記法與科學記號` 已正式接入 GitHub 題庫系統：

```text
chapter-bank/math/7-1/1-4/
├─ easy.json    20 題
├─ medium.json  10 題
└─ hard.json    12 題（10 選擇＋2 手寫）
```

核心範圍：

```text
指數記法與底數／指數辨識
負底數與括號
10 的正、零、負整數次方
一般數 ↔ 科學記號
位數與第一個非 0 小數位
科學記號大小比較
數量級判讀
含指數混合運算
```

本節目前共 42 題；以符號、位值與數量級判斷為主，因此沒有強行加入圖形。困難題另含 2 題手寫計分題。

`exam-math-catalog.js` 已將 1-4 從「題庫待建」改成可進入的分級題庫入口，因此單元 1 的 1-1～1-4 已全部完成。

---
## 數學困難題手寫計分（2026-09-21）

數學七上單元 1 的 `1-1`～`1-4` 困難題目前各增加 2 題 `type: "handwriting"`：

```text
每節困難題
→ 10 題選擇題
→ 2 題手寫計分題
→ 共 12 題
```

手寫題與選擇題共用同一次「交卷看成績」：

```text
選擇題
→ 前端立即對答案

手寫題
→ 原生 Ink / Web Canvas 作答
→ 上傳手寫 PNG 與題目 metadata
→ Gemini 判讀答案與計算過程
→ verdict = correct 才計分
→ incorrect 顯示第一個實質錯誤與修正方向
→ unclear 不計分並顯示無法可靠判讀
```

共用模組：`exam-handwriting.js`。

`exam-runtime-flex.js` 已把 `handwriting` 視為正式計分題型；最終成績分母包含選擇題與手寫題。


正式題庫的手寫介面已改為重用測試版完整工具鏈：

```text
自由手寫
＋ 原子筆筆觸
＋ 橡皮擦
＋ 直線／三角形／圓形／矩形
＋ 文字標示
＋ 指標模式
＋ 拖移／縮放
＋ SM-T220 Web Canvas 防掌觸與低採樣率補點
```

手寫判題不再經 GitHub Token / Exam-Record / GitHub Actions relay；正式改走：

```text
手寫 PNG
→ Firebase App Check
→ Firebase AI Logic
→ Gemini
→ verdict / errorStep / whyWrong / correction / nextHint / feedback
```

只有 `verdict = correct` 才計分；錯誤題直接顯示錯誤位置、原因、修正方式與下一步提示。
---
## 下一階段

- [ ] 持續人工 QA 既有歷屆題
- [ ] 持續匯入後續基測／教育會考
- [ ] 補建更多教材 canonical 與 reference
- [ ] 持續各校段考拆題與 concept mapping
- [x] 英文 GEPT 閱讀第一～十二回均已建立 GitHub 可作答資料
- [ ] 收斂 static catalog / runtime patch，建立更明確的單一 readiness authority
- [ ] 建立 repository health check，讓 JSON、bank path、asset、answer index 等基本錯誤在 deployment 前被攔截
- [ ] 逐步統一新題庫的 `schemaVersion` 與共通 metadata
- [ ] 讓 canonical → machine-readable curriculum / AI context 的同步規則更固定

---

# 26. 自編數學圖形 Renderer

本節只保留總覽；完整規格與維護規則以 `MATH_DIAGRAM_SYSTEM.md` 為準。

自編數學題的程式生成圖形目前已建立第一個正式 renderer：

```text
exam-diagram-renderer.js
→ renderDiagram(container, spec)
→ renderNumberLine(container, spec)
→ validateDiagramSpec(spec)
```

目前 diagram renderer 已支援 `number-line`、`triangle`、`square`、`circle`、`coordinate-plane`（亦接受 `xy-plane` alias）。用途包含正負數位置、數線讀值、基本幾何圖形、頂點標註與 XY 座標平面題。

題目 JSON 可直接使用：

```json
{
  "q": "數線上 A 點表示 -3，B 點表示 2，求 A、B 兩點距離。",
  "o": ["3", "4", "5", "6"],
  "a": 2,
  "diagram": {
    "type": "number-line",
    "min": -5,
    "max": 5,
    "tickStep": 1,
    "showNumberLabels": true,
    "points": [
      { "x": -3, "label": "A", "style": "solid" },
      { "x": 2, "label": "B", "style": "solid" }
    ]
  }
}
```

正式題目 runtime 已直接支援 `question.diagram`，不是額外 runtime patch。顯示優先順序：

```text
有 image / images
→ 保留既有原圖流程，原始 evidence 優先

沒有 image / images 且有 diagram
→ 呼叫 renderDiagram()

兩者皆無
→ 純文字題
```

因此正式歷屆題與教材原圖仍使用原始 image assets；SVG renderer 只用於自編題，不取代官方／原卷 evidence。

Renderer 目前已支援：

- `number-line`：水平數線、左右箭頭、主要刻度、數字標籤、正負數與 0、solid/hollow/marker 點型。
- `triangle`：以 3 個 vertices 繪製三角形，可用 A/B/C 等標註頂點。
- `square`：可用 4 個 vertices，或以 `x / y / size` 直接產生正方形，支援 A/B/C/D 頂點標註。
- `circle`：以圓心與半徑繪製，可標註圓心 O 與圓周上的 A/B/... 點。
- `coordinate-plane` / `xy-plane`：XY 軸、箭頭、格線、刻度、數字、標記點與線段。
- `solid-projection`：支援 `cube`、`cuboid` 與 `custom`。`custom` 可提供 XYZ 頂點、edges 與 faces，因此三角柱、角錐或其他凸多面體可共用同一套 3D→2D 投影。邊線可見性目前以 face normal / adjacent faces 判斷：外輪廓與可見邊畫實線、真正被遮蔽的邊才畫虛線；XYZ 軸改為選用，預設不顯示，避免搶走國中立體圖的視覺焦點。
- SVG `viewBox` responsive 顯示，手機與桌面共用。
- 自動 ARIA 描述與非法 spec 安全 fallback，不使整頁 crash。

Smoke test 放在：

```text
number-line-renderer-tests.html
```

目前 smoke test 已擴充至 14 個，除數線、2D 幾何與 XY 座標平面外，另包含正方體、長方體、XYZ 軸、自訂三角柱與自訂四角錐投影。

v1.1 再考慮：

```text
selected number labels
moves / 正負數加減移動箭頭
```

---

# 27. 目前一句話狀態

截至 2026-09-20：

> 本專案目前已形成「Google Drive 教材 evidence／canonical → GitHub Exam catalog 與結構化可作答題庫 → GitHub Pages 線上學習 → Firebase Authentication／Firestore 個人學習歷程 → Firebase AI Logic 學習分析」的主架構。Private Exam-Record 仍保留既有同步、machine-readable curriculum 與舊 AI workflow 的相容用途，但不再是現行學習歷程的主要 authority。題庫內容繼續遵守實體教材／官方原卷優先、GitHub `origin/main` authority、GitHub-first / remote-first、provenance 不丟失的原則；正式歷屆 PDF 圖題目前優先以本機 Image / PDF Crop Annotator 人工框選並保留 `crop_manifest.txt`，再將網站需要的裁圖匯入 GitHub assets；各科 catalog 以實體教材目錄為依據，動態 readiness 則應逐步由 runtime patch 收斂回正式資料來源。
### 英文七上 Lesson 3 正式題庫（2026-11-15）

- 康軒 115 學年度 Lesson 3〈Let’s Get Some Ideas from RoomGPT〉，教材 p.41–54，依 Google Drive 原始照片、教材辨識檔與 canonical 教材知識庫建置。
- `chapter-bank/english/7-1/lesson-03/` 已新增 `reference.json` 與自編題 `easy.json` 20 題、`medium.json` 30 題、`hard.json` 40 題，共 90 題。
- 每題具永久 `questionId`、`revision:1`、四選項、答案、詳解與 `conceptIds`；`sourceType: practice-generated`，百分比計分。
- `exam-catalog.js` 已啟用第三課的教材與三階題庫，沿用既有英文測驗引擎與學習歷程。
- GitHub main 遠端逐檔回讀：數量 20/30/40、90 題 ID 唯一、選項答案基本完整性均通過；**瀏覽器實際作答、Firestore 回寫與 Pages 部署狀態尚未實測**。自編題仍應抽查教學品質。
