import JSZip from "jszip";

const getBase64Content = (dataUrl: string) => {
  const separator = dataUrl.indexOf(",");
  if (separator === -1) return "";
  return dataUrl.slice(separator + 1);
};

export const downloadCirclesZip = async (circles: string[]) => {
  if (circles.length === 0) return;

  const zip = new JSZip();

  circles.forEach((circle, index) => {
    const base64 = getBase64Content(circle);
    if (!base64) return;
    zip.file(`alchemy-circle-${String(index + 1).padStart(2, "0")}.png`, base64, {
      base64: true,
    });
  });

  const blob = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = `alchemy-circles-${Date.now()}.zip`;
  link.href = url;
  link.click();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
};
