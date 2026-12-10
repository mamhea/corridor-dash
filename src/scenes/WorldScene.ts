import Phaser from "phaser";
import { Player } from "../entities/Player";
import { WorldMap } from "../systems/WorldMap";

export class WorldScene extends Phaser.Scene {
  private player!: Player;
  private worldMap!: WorldMap;

  constructor() {
    super("WorldScene");
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#1a1a2e");
    this.worldMap = new WorldMap(this);
    this.physics.world.setBounds(0, 0, WorldMap.WIDTH, WorldMap.HEIGHT);

    this.player = new Player(
      this,
      WorldMap.WIDTH / 2,
      WorldMap.HEIGHT / 2,
    );
    this.player.setDepth(2);
    this.physics.add.collider(this.player, this.worldMap.buildings);

    this.cameras.main
      .setBounds(0, 0, WorldMap.WIDTH, WorldMap.HEIGHT)
      .startFollow(this.player, true, 0.08, 0.08);

    this.add
      .text(16, 16, "移動：方向鍵 / WASD", {
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#ffffff",
      })
      .setScrollFactor(0)
      .setDepth(10);
  }

  update(): void {
    this.player.update();
  }
}
