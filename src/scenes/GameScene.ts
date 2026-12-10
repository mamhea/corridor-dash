import Phaser from "phaser";

export class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  create() {
    // 設定背景顏色 (深色系)
    this.cameras.main.setBackgroundColor("#1a1a2e");

    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    // 1. 標題：跑跑曾老師
    this.add
      .text(centerX, centerY - 100, "跑跑曾老師", {
        fontSize: "64px",
        color: "#ffffff",
        fontStyle: "bold",
        fontFamily: "Arial, sans-serif",
      })
      .setOrigin(0.5);

    // 2. 開發中提示文字
    const loadingText = this.add
      .text(centerX, centerY, "🚧 遊戲開發中 🚧", {
        fontSize: "32px",
        color: "#fbbf24", // 琥珀色
        fontFamily: "Arial, sans-serif",
      })
      .setOrigin(0.5);

    // 3. 加上一個閃爍動畫
    this.tweens.add({
      targets: loadingText,
      alpha: 0.2,
      duration: 800,
      yoyo: true,
      repeat: -1,
    });

    // 4. 小提示
    this.add
      .text(centerX, centerY + 100, "Vite + Phaser + Supabase 建置完成", {
        fontSize: "18px",
        color: "#94a3b8", // 灰藍色
        fontFamily: "Arial, sans-serif",
      })
      .setOrigin(0.5);
  }
}
