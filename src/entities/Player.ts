import Phaser from "phaser";

type WasdKey = "w" | "a" | "s" | "d";

const PLAYER_TEXTURE_KEY: string = "player-pixel";
const PLAYER_PIXELS: readonly string[] = [
  "...HHHH...",
  "..HHHHHH..",
  ".HHHHHHHH.",
  ".SSSSSSSS.",
  ".SESSSESS.",
  ".SSSSSSSS.",
  "..SSSSSS..",
  "...SSSS...",
  "..SS..SS..",
  "..SS..SS..",
  ".SS....SS.",
  ".SS....SS.",
];
const PLAYER_COLORS: Readonly<Record<string, number>> = {
  H: 0x34251f,
  S: 0xf1bd8a,
  E: 0x392b2b,
};
const PLAYER_SPEED: number = 180;
const PLAYER_SCALE: number = 4;

export class Player extends Phaser.Physics.Arcade.Sprite {
  private readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private readonly wasd: Readonly<Record<WasdKey, Phaser.Input.Keyboard.Key>>;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, Player.createTexture(scene));

    const keyboard: Phaser.Input.Keyboard.KeyboardPlugin | null =
      scene.input.keyboard;
    if (keyboard === null) {
      throw new Error("Keyboard input is unavailable in WorldScene.");
    }

    this.cursors = keyboard.createCursorKeys();
    this.wasd = {
      w: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      a: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      s: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      d: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setScale(PLAYER_SCALE);
    this.setCollideWorldBounds(true);
  }

  update(): void {
    let velocityX: number = 0;
    let velocityY: number = 0;

    if (this.cursors.left.isDown || this.wasd.a.isDown) {
      velocityX -= 1;
    }
    if (this.cursors.right.isDown || this.wasd.d.isDown) {
      velocityX += 1;
    }
    if (this.cursors.up.isDown || this.wasd.w.isDown) {
      velocityY -= 1;
    }
    if (this.cursors.down.isDown || this.wasd.s.isDown) {
      velocityY += 1;
    }

    const magnitude: number = Math.hypot(velocityX, velocityY);
    if (magnitude > 0) {
      velocityX /= magnitude;
      velocityY /= magnitude;
    }

    this.setVelocity(velocityX * PLAYER_SPEED, velocityY * PLAYER_SPEED);
  }

  private static createTexture(scene: Phaser.Scene): string {
    if (scene.textures.exists(PLAYER_TEXTURE_KEY)) {
      return PLAYER_TEXTURE_KEY;
    }

    const width: number | undefined = PLAYER_PIXELS[0]?.length;
    if (width === undefined) {
      throw new Error("Player pixel art must contain at least one row.");
    }

    const graphics: Phaser.GameObjects.Graphics = scene.make.graphics({
      x: 0,
      y: 0,
    });

    for (let y: number = 0; y < PLAYER_PIXELS.length; y += 1) {
      const row: string = PLAYER_PIXELS[y] ?? "";
      if (row.length !== width) {
        throw new Error("Every player pixel-art row must have equal width.");
      }

      for (let x: number = 0; x < row.length; x += 1) {
        const pixel: string = row[x] ?? "";
        if (pixel === ".") {
          continue;
        }

        const color: number | undefined = PLAYER_COLORS[pixel];
        if (color === undefined) {
          throw new Error(`Missing color for player pixel "${pixel}".`);
        }

        graphics.fillStyle(color);
        graphics.fillRect(x, y, 1, 1);
      }
    }

    graphics.generateTexture(PLAYER_TEXTURE_KEY, width, PLAYER_PIXELS.length);
    graphics.destroy();

    return PLAYER_TEXTURE_KEY;
  }
}
