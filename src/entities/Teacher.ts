import Phaser from "phaser";
import type { Player } from "./Player";
import { createPixelTexture } from "../systems/createPixelTexture";

export type TeacherState = "patrol" | "chase" | "stunned";

const TEACHER_TEXTURE_KEY: string = "teacher-pixel";
const TEACHER_PIXELS: readonly string[] = [
  "....HHHH....",
  "...HHHHHH...",
  "..HHHHHHHH..",
  ".SSSSSSSSSS.",
  ".SESSSSESSS.",
  ".SSSSSSSSSS.",
  "..RRRRRRRR..",
  "...RRRRRR...",
  "..RR..RR....",
  "..RR..RR....",
  ".RR......RR.",
  ".RR......RR.",
];
const TEACHER_COLORS: Readonly<Record<string, number>> = {
  H: 0x39271f,
  S: 0xe7ad78,
  E: 0x342525,
  R: 0x9f3c3a,
};
const PATROL_SPEED: number = 72;
const CHASE_SPEED: number = 128;
const DETECTION_RADIUS: number = 260;
const RETURN_RADIUS: number = 420;
const PATROL_MIN_X: number = 704;
const PATROL_MAX_X: number = 1344;
const PATROL_Y: number = 768;

export class Teacher extends Phaser.Physics.Arcade.Sprite {
  private currentState: TeacherState = "patrol";
  private patrolDirection: -1 | 1 = 1;
  private stunRemainingMs: number = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(
      scene,
      x,
      y,
      createPixelTexture(
        scene,
        TEACHER_TEXTURE_KEY,
        TEACHER_PIXELS,
        TEACHER_COLORS,
      ),
    );

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setScale(4);
    this.setCollideWorldBounds(true);
  }

  get aiState(): TeacherState {
    return this.currentState;
  }

  stun(durationMs: number): void {
    if (!Number.isFinite(durationMs) || durationMs <= 0) {
      throw new RangeError("Stun duration must be a positive finite number.");
    }

    this.currentState = "stunned";
    this.stunRemainingMs = durationMs;
    this.setVelocity(0, 0);
    this.setTint(0x8aa8ff);
  }

  update(player: Player, delta: number): void {
    if (this.updateStun(delta)) {
      return;
    }

    const distanceToPlayer: number = Phaser.Math.Distance.Between(
      this.x,
      this.y,
      player.x,
      player.y,
    );

    if (
      this.currentState === "patrol" &&
      distanceToPlayer <= DETECTION_RADIUS
    ) {
      this.currentState = "chase";
    } else if (
      this.currentState === "chase" &&
      distanceToPlayer >= RETURN_RADIUS
    ) {
      this.currentState = "patrol";
    }

    if (this.currentState === "chase") {
      this.moveTowards(player.x, player.y, CHASE_SPEED);
      return;
    }

    this.updatePatrol();
  }

  private updateStun(delta: number): boolean {
    if (this.currentState !== "stunned") {
      return false;
    }

    this.stunRemainingMs = Math.max(0, this.stunRemainingMs - delta);
    if (this.stunRemainingMs > 0) {
      this.setVelocity(0, 0);
      return true;
    }

    this.currentState = "patrol";
    this.clearTint();
    return false;
  }

  private updatePatrol(): void {
    const targetX: number =
      this.patrolDirection === 1 ? PATROL_MAX_X : PATROL_MIN_X;

    if (Math.abs(targetX - this.x) <= 8) {
      this.patrolDirection = this.patrolDirection === 1 ? -1 : 1;
    }

    const nextTargetX: number =
      this.patrolDirection === 1 ? PATROL_MAX_X : PATROL_MIN_X;
    this.moveTowards(nextTargetX, PATROL_Y, PATROL_SPEED);
  }

  private moveTowards(targetX: number, targetY: number, speed: number): void {
    const differenceX: number = targetX - this.x;
    const differenceY: number = targetY - this.y;
    const distance: number = Math.hypot(differenceX, differenceY);

    if (distance === 0) {
      this.setVelocity(0, 0);
      return;
    }

    this.setVelocity(
      (differenceX / distance) * speed,
      (differenceY / distance) * speed,
    );
  }
}
