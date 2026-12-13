import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

function findApkPath() {
  const candidates = [
    path.join(process.cwd(), "Jems.apk"),
    path.join(process.cwd(), "public", "Jems.apk"),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

/**
 * Streams Jems.apk directly with Android APK MIME type and attachment headers.
 */
export async function GET() {
  const apkPath = findApkPath();
  if (!apkPath) {
    return new Response("Jems.apk not found", { status: 404 });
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
    return new Response(null, { status: 404 });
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
