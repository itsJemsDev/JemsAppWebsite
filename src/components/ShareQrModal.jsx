"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, Share2, X } from "lucide-react";

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Generates a high-error-correction QR PNG data URL with Jems.jpg centered inside,
 * keeping both the preview and downloaded QR image identical and scannable.
 */
async function buildBrandedQrDataUrl(targetUrl) {
  const size = 560;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  await QRCode.toCanvas(canvas, targetUrl, {
    width: size,
    margin: 2,
    errorCorrectionLevel: "H",
    color: {
      dark: "#09090b",
      light: "#ffffff",
    },
  });

  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.toDataURL("image/png");

  const logoImg = await new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "/Jems.jpg";
  });

  if (logoImg) {
    const badgeSize = 122;
    const iconSize = 102;
    const badgePos = (size - badgeSize) / 2;
    const iconPos = (size - iconSize) / 2;

    // White rounded backdrop so QR modules stay crisp around the center icon
    ctx.save();
    drawRoundedRect(ctx, badgePos, badgePos, badgeSize, badgeSize, 24);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#e4e4e7";
    ctx.stroke();
    ctx.restore();

    // Clipped rounded-square Jems.jpg icon in the center
    ctx.save();
    drawRoundedRect(ctx, iconPos, iconPos, iconSize, iconSize, 18);
    ctx.clip();
    ctx.drawImage(logoImg, iconPos, iconPos, iconSize, iconSize);
    ctx.restore();
  }

  return canvas.toDataURL("image/png");
}

/**
 * Modal triggered by the Share button inside the navigation menu.
 * Displays the branded Jems.jpg QR code and lets users download it as PNG.
 */
export function ShareQrModal({ open, onClose }) {
  const [apkUrl, setApkUrl] = useState("/Jems.apk");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;

    async function loadQr() {
      let targetUrl = `${window.location.origin}/Jems.apk`;
      try {
        const res = await fetch("/api/apk-url");
        if (res.ok) {
          const data = await res.json();
          if (data?.url) targetUrl = data.url;
        }
      } catch {
        // Fallback to current origin
      }

      if (!active) return;
      setApkUrl(targetUrl);

      try {
        const url = await buildBrandedQrDataUrl(targetUrl);
        if (active) setQrDataUrl(url);
      } catch {
        // Ignore generation failure
      }
    }

    loadQr();
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(apkUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-qr-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close share QR modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <Share2 className="h-3.5 w-3.5" />
            Share Jems
          </span>
          <h2
            id="share-qr-title"
            className="mt-3 text-xl font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            Scan to download Jems.apk
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Scan this QR code with an Android phone or download the QR image to share.
          </p>

          {/* Branded QR code with Jems.jpg in the center */}
          <div className="mt-5 flex h-56 w-56 items-center justify-center rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs dark:border-zinc-800">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code with Jems icon linking to ${apkUrl}`}
                className="h-full w-full rounded-lg object-contain"
              />
            ) : (
              <span className="text-xs font-medium text-zinc-400">
                Generating QR...
              </span>
            )}
          </div>

          <p className="mt-3 max-w-full truncate rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
            {apkUrl}
          </p>

          <div className="mt-5 flex w-full flex-col gap-2.5">
            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download="jems-download-qr.png"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" />
                <span>Download QR Code</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:bg-zinc-900 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Copied APK Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy APK Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
