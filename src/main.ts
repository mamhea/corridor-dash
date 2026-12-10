import Phaser from "phaser";
import { GameScene } from "./scenes/GameScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 1024,
  height: 576,
  parent: "app",
  backgroundColor: "#1a1a2e",
  scene: [GameScene],
};

new Phaser.Game(config);
