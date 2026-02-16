export const CANVAS_SIZE = 256;
const CENTER = CANVAS_SIZE / 2;

const randFloat = (min: number, max: number) => min + Math.random() * (max - min);
const randInt = (min: number, max: number) => Math.floor(randFloat(min, max + 1));
const randPick = <T,>(items: T[]) => items[randInt(0, items.length - 1)];

const drawArc = (
  ctx: CanvasRenderingContext2D,
  radius: number,
  start: number,
  end: number,
  lineWidth: number,
) => {
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(CENTER, CENTER, radius, start, end);
  ctx.stroke();
};

export const drawAlchemyCircle = (ctx: CanvasRenderingContext2D) => {
  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  ctx.strokeStyle = "#ffffff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.setLineDash([]);

  const baseRing = randFloat(84, 100);
  const ringCount = randInt(3, 5);
  const rings: number[] = [];

  for (let i = 0; i < ringCount; i += 1) {
    const radius = baseRing - i * randFloat(12, 18);
    rings.push(radius);
    if (Math.random() > 0.3) {
      drawArc(ctx, radius, 0, Math.PI * 2, randFloat(0.9, 2));
    } else {
      const fragments = randInt(3, 8);
      for (let part = 0; part < fragments; part += 1) {
        if (Math.random() > 0.25) {
          const start = (Math.PI * 2 * part) / fragments + randFloat(-0.08, 0.08);
          const end = start + ((Math.PI * 2) / fragments) * randFloat(0.4, 0.9);
          drawArc(ctx, radius, start, end, randFloat(0.8, 1.7));
        }
      }
    }
  }

  const spokes = randInt(7, 18);
  for (let i = 0; i < spokes; i += 1) {
    if (Math.random() > 0.2) {
      const angle = ((Math.PI * 2 * i) / spokes) + randFloat(-0.1, 0.1);
      const r1 = randPick(rings);
      const r2 = randPick(rings);
      const x1 = CENTER + Math.cos(angle) * r1;
      const y1 = CENTER + Math.sin(angle) * r1;
      const x2 = CENTER + Math.cos(angle + randFloat(-0.25, 0.25)) * r2;
      const y2 = CENTER + Math.sin(angle + randFloat(-0.25, 0.25)) * r2;
      ctx.lineWidth = randFloat(0.7, 1.5);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  const polygonSides = randInt(3, 8);
  const polygonRadius = randFloat(36, 70);
  const polygonRotation = randFloat(0, Math.PI * 2);
  ctx.lineWidth = randFloat(0.8, 1.8);
  ctx.beginPath();

  for (let i = 0; i <= polygonSides; i += 1) {
    const angle = ((Math.PI * 2 * i) / polygonSides) + polygonRotation;
    const x = CENTER + Math.cos(angle) * polygonRadius;
    const y = CENTER + Math.sin(angle) * polygonRadius;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();

  if (Math.random() > 0.5) {
    ctx.beginPath();

    for (let i = 0; i < polygonSides; i += 1) {
      const a1 = ((Math.PI * 2 * i) / polygonSides) + polygonRotation;
      const a2 =
        ((Math.PI * 2 * ((i + Math.floor(polygonSides / 2)) % polygonSides)) / polygonSides) +
        polygonRotation;
      ctx.moveTo(CENTER + Math.cos(a1) * polygonRadius, CENTER + Math.sin(a1) * polygonRadius);
      ctx.lineTo(CENTER + Math.cos(a2) * polygonRadius, CENTER + Math.sin(a2) * polygonRadius);
    }

    ctx.stroke();
  }

  const glyphCount = randInt(3, 9);
  for (let i = 0; i < glyphCount; i += 1) {
    const angle = ((Math.PI * 2 * i) / glyphCount) + randFloat(-0.2, 0.2);
    const radius = randFloat(18, 52);
    const x = CENTER + Math.cos(angle) * radius;
    const y = CENTER + Math.sin(angle) * radius;
    const size = randFloat(4, 10);
    ctx.lineWidth = randFloat(0.7, 1.4);

    const glyphType = randInt(0, 4);
    if (glyphType === 0) {
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x, y - size);
      ctx.lineTo(x, y + size);
      ctx.stroke();
    } else if (glyphType === 1) {
      ctx.beginPath();
      ctx.arc(x, y, size * 0.8, 0, Math.PI * 2);
      ctx.stroke();
    } else if (glyphType === 2) {
      ctx.beginPath();
      ctx.moveTo(x - size, y + size);
      ctx.lineTo(x, y - size);
      ctx.lineTo(x + size, y + size);
      ctx.stroke();
    } else if (glyphType === 3) {
      ctx.beginPath();
      ctx.moveTo(x - size, y - size);
      ctx.lineTo(x + size, y + size);
      ctx.moveTo(x + size, y - size);
      ctx.lineTo(x - size, y + size);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x + size * 0.15, y);
      ctx.lineTo(x + size * 0.15, y - size);
      ctx.stroke();
    }
  }

  const centerMark = randInt(0, 2);
  if (centerMark === 0) {
    drawArc(ctx, randFloat(6, 14), 0, Math.PI * 2, randFloat(1, 1.8));
  } else if (centerMark === 1) {
    ctx.lineWidth = randFloat(1, 1.6);
    ctx.beginPath();
    ctx.moveTo(CENTER - 12, CENTER);
    ctx.lineTo(CENTER + 12, CENTER);
    ctx.moveTo(CENTER, CENTER - 12);
    ctx.lineTo(CENTER, CENTER + 12);
    ctx.stroke();
  } else {
    ctx.lineWidth = randFloat(1, 1.6);
    ctx.beginPath();
    ctx.moveTo(CENTER - 11, CENTER + 9);
    ctx.lineTo(CENTER, CENTER - 11);
    ctx.lineTo(CENTER + 11, CENTER + 9);
    ctx.closePath();
    ctx.stroke();
  }
};
