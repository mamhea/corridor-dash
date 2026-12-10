import Phaser from "phaser";

interface MapRectangle {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface CampusBuilding extends MapRectangle {
  readonly label: string;
  readonly tint: number;
}

const GROUND_TEXTURE_KEY: string = "campus-ground";
const BUILDING_TEXTURE_KEY: string = "campus-building";
const PATHS: readonly MapRectangle[] = [
  { x: 960, y: 0, width: 128, height: 1536 },
  { x: 0, y: 704, width: 2048, height: 128 },
  { x: 680, y: 0, width: 88, height: 1536 },
  { x: 1280, y: 0, width: 88, height: 1536 },
];
const BUILDINGS: readonly CampusBuilding[] = [
  { x: 160, y: 130, width: 500, height: 320, label: "教室 A", tint: 0xd4a373 },
  { x: 1388, y: 130, width: 500, height: 320, label: "圖書館", tint: 0xc98e72 },
  { x: 150, y: 520, width: 510, height: 160, label: "行政大樓", tint: 0xd1a66e },
  { x: 1388, y: 520, width: 510, height: 160, label: "科學教室", tint: 0xb98d75 },
  { x: 160, y: 1080, width: 500, height: 320, label: "體育館", tint: 0xc99268 },
  { x: 1388, y: 1080, width: 500, height: 320, label: "教室 B", tint: 0xd4a373 },
];

export class WorldMap {
  static readonly WIDTH: number = 2048;
  static readonly HEIGHT: number = 1536;

  readonly buildings: Phaser.Physics.Arcade.StaticGroup;

  constructor(scene: Phaser.Scene) {
    WorldMap.createTexture(scene, GROUND_TEXTURE_KEY, 32, 32);
    WorldMap.createTexture(scene, BUILDING_TEXTURE_KEY, 1, 1);
    this.drawGround(scene);
    this.drawPaths(scene);

    this.buildings = scene.physics.add.staticGroup();
    this.addBuildings(scene);
  }

  private drawGround(scene: Phaser.Scene): void {
    const ground: Phaser.GameObjects.TileSprite = scene.add
      .tileSprite(0, 0, WorldMap.WIDTH, WorldMap.HEIGHT, GROUND_TEXTURE_KEY)
      .setOrigin(0, 0)
      .setDepth(-2);

    ground.setTileScale(1, 1);
  }

  private drawPaths(scene: Phaser.Scene): void {
    const graphics: Phaser.GameObjects.Graphics = scene.add.graphics();
    graphics.setDepth(-1);
    graphics.fillStyle(0xb8a886);

    for (const path of PATHS) {
      graphics.fillRect(path.x, path.y, path.width, path.height);
    }

    graphics.fillStyle(0xc9b996);
    for (const path of PATHS) {
      graphics.fillRect(path.x + 8, path.y + 8, path.width - 16, path.height - 16);
    }
  }

  private addBuildings(scene: Phaser.Scene): void {
    for (const building of BUILDINGS) {
      const wall: Phaser.Physics.Arcade.Sprite = this.buildings.create(
        building.x + building.width / 2,
        building.y + building.height / 2,
        BUILDING_TEXTURE_KEY,
      );
      wall.setDisplaySize(building.width, building.height);
      wall.setTint(building.tint);
      wall.setDepth(0);
      wall.refreshBody();

      scene.add
        .text(
          building.x + building.width / 2,
          building.y + building.height / 2,
          building.label,
          {
            fontFamily: "Arial, sans-serif",
            fontSize: "24px",
            color: "#28313a",
            fontStyle: "bold",
          },
        )
        .setOrigin(0.5)
        .setDepth(1);
    }
  }

  private static createTexture(
    scene: Phaser.Scene,
    key: string,
    width: number,
    height: number,
  ): void {
    if (scene.textures.exists(key)) {
      return;
    }

    const graphics: Phaser.GameObjects.Graphics = scene.make.graphics({
      x: 0,
      y: 0,
    });

    if (key === GROUND_TEXTURE_KEY) {
      graphics.fillStyle(0x567d4d);
      graphics.fillRect(0, 0, width, height);
      graphics.fillStyle(0x608856);
      graphics.fillRect(0, 0, width / 2, height / 2);
      graphics.fillRect(width / 2, height / 2, width / 2, height / 2);
    } else {
      graphics.fillStyle(0xffffff);
      graphics.fillRect(0, 0, width, height);
    }

    graphics.generateTexture(key, width, height);
    graphics.destroy();
  }
}
