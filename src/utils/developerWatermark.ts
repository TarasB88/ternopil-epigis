export type DeveloperWatermarkOptions = {
  /** True when the captured DOM already contains the visible EpiGIS map watermark. */
  alreadyRendered?: boolean;
};

/**
 * Burns the EpiGIS developer credit into an exported image canvas.
 * Call immediately before toDataURL(), toBlob(), or adding the canvas to a PDF.
 */
export function applyDeveloperWatermark<T extends HTMLCanvasElement>(
  canvas: T,
  options: DeveloperWatermarkOptions = {}
): T {
  if (options.alreadyRendered) return canvas;

  const context = canvas.getContext("2d");
  if (!context || canvas.width < 1 || canvas.height < 1) return canvas;

  const scale = Math.max(1, Math.min(2, canvas.width / 1200));
  const paddingX = 12 * scale;
  const paddingY = 8 * scale;
  const markSize = 30 * scale;
  const gap = 9 * scale;
  const labelWidth = 116 * scale;
  const width = paddingX * 2 + markSize + gap + labelWidth;
  const height = paddingY * 2 + markSize;
  const margin = Math.max(10 * scale, Math.round(Math.min(canvas.width, canvas.height) * 0.012));
  const x = canvas.width - width - margin;
  const y = canvas.height - height - margin;

  context.save();
  context.shadowColor = "rgba(16, 45, 38, 0.22)";
  context.shadowBlur = 9 * scale;
  context.shadowOffsetY = 2 * scale;
  context.beginPath();
  context.roundRect(x, y, width, height, 8 * scale);
  context.fillStyle = "rgba(255, 255, 255, 0.94)";
  context.fill();
  context.shadowColor = "transparent";
  context.lineWidth = Math.max(1, scale);
  context.strokeStyle = "rgba(205, 220, 211, 0.98)";
  context.stroke();

  const markX = x + paddingX;
  const markY = y + paddingY;
  context.beginPath();
  context.roundRect(markX, markY, markSize, markSize, 6 * scale);
  context.fillStyle = "#123c36";
  context.fill();

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#e2f0e9";
  context.font = `800 ${10 * scale}px Arial, sans-serif`;
  context.fillText("GIS", markX + markSize / 2, markY + markSize / 2 + 0.5 * scale);

  const textX = markX + markSize + gap;
  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillStyle = "#718078";
  context.font = `700 ${8 * scale}px Arial, sans-serif`;
  context.fillText("GIS DEVELOPER", textX, y + paddingY + 10 * scale);
  context.fillStyle = "#174f40";
  context.font = `700 ${11 * scale}px Arial, sans-serif`;
  context.fillText("Taras Burda", textX, y + paddingY + 24 * scale);

  context.restore();
  return canvas;
}
