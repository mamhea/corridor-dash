import Phaser from "phaser";

export function createPixelTexture(
  scene: Phaser.Scene,
  textureKey: string,
  pixels: readonly string[],
  colors: Readonly<Record<string, number>>,
): string {
  if (scene.textures.exists(textureKey)) {
    return textureKey;
  }

  const width: number | undefined = pixels[0]?.length;
  if (width === undefined) {
    throw new Error(`Pixel texture "${textureKey}" must contain at least one row.`);
  }

  const graphics: Phaser.GameObjects.Graphics = scene.make.graphics({
    x: 0,
    y: 0,
  });

  for (let y: number = 0; y < pixels.length; y += 1) {
    const row: string = pixels[y] ?? "";
    if (row.length !== width) {
      throw new Error(`Every row in pixel texture "${textureKey}" must have equal width.`);
    }

    for (let x: number = 0; x < row.length; x += 1) {
      const pixel: string = row[x] ?? "";
      if (pixel === ".") {
        continue;
      }

      const color: number | undefined = colors[pixel];
      if (color === undefined) {
        throw new Error(`Missing color "${pixel}" in pixel texture "${textureKey}".`);
      }

      graphics.fillStyle(color);
      graphics.fillRect(x, y, 1, 1);
    }
  }

  graphics.generateTexture(textureKey, width, pixels.length);
  graphics.destroy();

  return textureKey;
}
