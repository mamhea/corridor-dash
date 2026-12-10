# 系統架構與設計文件

## 1. 視角與物理引擎

- **視角**：2D 俯視角 (Top-Down)。
- **物理**：Phaser Arcade Physics，關閉全局重力，改由玩家與 NPC 的 `velocity` 控制移動。

## 2. 核心場景 (Scenes) 設計

1. **BootScene**：載入基本素材與初始化 Supabase。
2. **MenuScene**：主選單。
3. **WorldScene**：核心開放世界地圖，處理玩家移動、老師 AI 追擊、碰撞檢測。
4. **UIScene**：獨立於世界場景之上，負責顯示血量、經驗條、專精選單。
5. **GameOverScene**：結算畫面，上傳存活時間與擊殺數。

## 3. 實體 (Entities) 與系統 (Systems)

- **Player**：具備八向移動、翻滾（無敵幀）、攻擊動作。
- **Teacher (Enemy)**：狀態機設計（巡邏 -> 發現玩家 -> 追擊 -> 暈眩）。
- **Weapon**：武器類別，具備傷害、冷卻時間、擊退力。
- **ExperienceManager**：處理經驗值掉落、拾取與升級判定。
- **SkillTreeManager**：處理專精選擇（如：攻擊力+10%、移動速度+5%）。

## 4. 地圖與物件池 (Object Pooling)

- **地圖**：使用 Tiled 編輯器匯出 JSON，透過 Phaser 的 `tilemap` 載入。
- **物件池**：子彈、經驗值掉落物、粒子特效全面使用 Phaser 的 `Group` 進行物件池管理，避免頻繁 GC (垃圾回收) 導致卡頓。

## 5. 資料庫與持久化 (Supabase)

- **雲端存檔**：未來儲存玩家的專精點數、解鎖武器。
- **排行榜**：存活時間排行榜、擊敗老師數量排行榜。
- **安全**：使用 Row Level Security (RLS) 限制寫入權限。
