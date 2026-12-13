import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const DEFAULT_RELEASE_URL =
  "https://github.com/itsJemsDev/JemsAppWebsite/releases/latest/download/Jems.apk";

function findApkPath() {
  const candidates = [
    path.join(process.cwd(), "Jems.apk"),
    path.join(process.cwd(), "public", "Jems.apk"),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

/**
 * Streams local Jems.apk on self-hosted/local runs, or redirects to
 * APK_DOWNLOAD_URL / GitHub Releases on Vercel (since GitHub ignores >100 MB APKs).
 */
export async function GET() {
  const apkPath = findApkPath();
  if (!apkPath) {
    const remoteUrl = process.env.APK_DOWNLOAD_URL || DEFAULT_RELEASE_URL;
    return Response.redirect(remoteUrl, 302);
  }

  const stat = fs.statSync(apkPath);
  const nodeStream = fs.createReadStream(apkPath);
  const webStream = new ReadableStream({
    start(controller) {
      nodeStream.on("data", (chunk) => controller.enqueue(chunk));
      nodeStream.on("end", () => controller.close());
      nodeStream.on("error", (err) => controller.error(err));
    },
    cancel() {
      nodeStream.destroy();
    },
  });

  return new Response(webStream, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": 'attachment; filename="Jems.apk"',
      "Content-Length": String(stat.size),
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function HEAD() {
  const apkPath = findApkPath();
  if (!apkPath) {
    const remoteUrl = process.env.APK_DOWNLOAD_URL || DEFAULT_RELEASE_URL;
    return Response.redirect(remoteUrl, 302);
  }
  const stat = fs.statSync(apkPath);
  return new Response(null, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": 'attachment; filename="Jems.apk"',
      "Content-Length": String(stat.size),
    },
  });
}
