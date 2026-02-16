import { CANVAS_SIZE, drawAlchemyCircle } from "@/lib/alchemy/draw-alchemy-circle";

export const createAlchemyCircleImage = (): string => {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;

  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  drawAlchemyCircle(ctx);
  return canvas.toDataURL("image/png");
};
