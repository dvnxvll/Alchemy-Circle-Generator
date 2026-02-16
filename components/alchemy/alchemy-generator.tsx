"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { CANVAS_SIZE } from "@/lib/alchemy/draw-alchemy-circle";
import { createAlchemyCircleImage } from "@/lib/alchemy/create-alchemy-circle-image";
import { downloadCirclesZip } from "@/lib/alchemy/download-circles-zip";
import { ActionButton } from "@/components/alchemy/action-button";
import { DownloadIcon, GenerateIcon } from "@/components/alchemy/icons";

const MIN_COUNT = 1;
const MAX_COUNT = 30;
const DEFAULT_COUNT = 15;

const triggerDownload = (dataUrl: string, fileName: string) => {
  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
};

const createBatch = (targetCount: number): string[] => {
  return Array.from({ length: targetCount }, () => createAlchemyCircleImage()).filter(Boolean);
};

export function AlchemyGenerator() {
  const [count, setCount] = useState(DEFAULT_COUNT);
  const [circles, setCircles] = useState<string[]>([]);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);

  const generateBatch = useCallback((targetCount: number) => {
    setCircles(createBatch(targetCount));
  }, []);

  const generate = useCallback(() => generateBatch(count), [count, generateBatch]);

  const downloadOne = useCallback((dataUrl: string, index: number) => {
    triggerDownload(dataUrl, `alchemy-circle-${index + 1}-${Date.now()}.png`);
  }, []);

  const downloadAll = useCallback(async () => {
    if (circles.length === 0 || isDownloadingZip) return;
    setIsDownloadingZip(true);
    try {
      await downloadCirclesZip(circles);
    } finally {
      setIsDownloadingZip(false);
    }
  }, [circles, isDownloadingZip]);

  useEffect(() => {
    generateBatch(count);
  }, [count, generateBatch]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-5xl rounded-2xl border border-white/15 bg-black/30 p-6 shadow-[0_0_80px_rgba(255,255,255,0.05)] backdrop-blur">
        <header className="mb-5 text-center">
          <h1 className="font-mono text-xl tracking-[0.2em] text-white">ALCHEMY CIRCLE</h1>
        </header>

        <div className="mb-5 rounded-xl border border-white/10 bg-black/40 p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-xs tracking-[0.08em] text-zinc-300">
            <span>CIRCLE COUNT</span>
            <span>{count}</span>
          </div>
          <input
            type="range"
            min={MIN_COUNT}
            max={MAX_COUNT}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
            className="w-full accent-white"
            aria-label="Number of circles"
          />
          <div className="mt-2 flex justify-between font-mono text-[10px] tracking-[0.08em] text-zinc-500">
            <span>{MIN_COUNT}</span>
            <span>{MAX_COUNT}</span>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3">
          <ActionButton onClick={generate} icon={<GenerateIcon className="h-4 w-4" />}>
            GENERATE
          </ActionButton>
          <ActionButton
            onClick={downloadAll}
            icon={<DownloadIcon className="h-4 w-4" />}
            inverse
            disabled={circles.length === 0 || isDownloadingZip}
          >
            {isDownloadingZip ? "ZIPPING..." : "DOWNLOAD ZIP"}
          </ActionButton>
        </div>

        <div className="grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {circles.map((circle, index) => (
            <article
              key={`circle-${index}`}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-[#0f0f0f] p-2"
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.04)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.04)_50%,rgba(255,255,255,0.04)_75%,transparent_75%,transparent)] bg-[length:14px_14px]" />
              <Image
                src={circle}
                alt={`Alchemy circle ${index + 1}`}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                unoptimized
                className="relative h-full w-full rounded-md object-contain"
              />
              <button
                type="button"
                onClick={() => downloadOne(circle, index)}
                className="absolute right-2 top-2 rounded-md border border-white/20 bg-black/60 p-1 text-white opacity-0 transition group-hover:opacity-100"
                aria-label={`Download circle ${index + 1}`}
              >
                <DownloadIcon className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
