import Phaser from "phaser";
import { Player } from "../entities/Player";
import { Teacher, type TeacherState } from "../entities/Teacher";
import { WorldMap } from "../systems/WorldMap";

const TEACHER_STATE_LABELS: Readonly<Record<TeacherState, string>> = {
  patrol: "巡邏",
  chase: "追擊",
  stunned: "暈眩",
};

export class WorldScene extends Phaser.Scene {
  private player!: Player;
  private teacher!: Teacher;
  private teacherStatus!: Phaser.GameObjects.Text;
  private displayedTeacherState!: TeacherState;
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

    this.teacher = new Teacher(this, 720, WorldMap.HEIGHT / 2);
    this.teacher.setDepth(2);
    this.physics.add.collider(this.teacher, this.worldMap.buildings);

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

    this.displayedTeacherState = this.teacher.aiState;
    this.teacherStatus = this.add
      .text(16, 40, this.getTeacherStatusText(), {
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#fca5a5",
      })
      .setScrollFactor(0)
      .setDepth(10);
  }

  update(_time: number, delta: number): void {
    this.player.update();
    this.teacher.update(this.player, delta);

    if (this.teacher.aiState !== this.displayedTeacherState) {
      this.displayedTeacherState = this.teacher.aiState;
      this.teacherStatus.setText(this.getTeacherStatusText());
    }
  }

  private getTeacherStatusText(): string {
    return `老師狀態：${TEACHER_STATE_LABELS[this.displayedTeacherState]}`;
  }
}
