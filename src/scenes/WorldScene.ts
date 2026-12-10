import Phaser from "phaser";
import { Player } from "../entities/Player";

export class WorldScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super("WorldScene");
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#1a1a2e");
    this.physics.world.setBounds(0, 0, this.scale.width, this.scale.height);

    this.player = new Player(
      this,
      this.scale.width / 2,
      this.scale.height / 2,
    );

    this.add
      .text(16, 16, "移動：方向鍵 / WASD", {
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#ffffff",
      })
      .setScrollFactor(0);
  }

  update(): void {
    this.player.update();
  }
}
