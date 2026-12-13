import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DEFAULT_RELEASE_URL =
  "https://github.com/itsJemsDev/JemsAppWebsite/releases/latest/download/Jems.apk";

function findApkPath() {
  const candidates = [
    path.join(process.cwd(), "Jems.apk"),
    path.join(process.cwd(), "public", "Jems.apk"),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function buildApkHeaders(contentLength) {
  const headers = {
    "Content-Type": "application/vnd.android.package-archive",
    "Content-Disposition": 'attachment; filename="Jems.apk"',
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  };
  if (contentLength) {
    headers["Content-Length"] = String(contentLength);
  }
  return headers;
}

/**
 * Streams Jems.apk directly from local disk when present, or proxies the binary
 * stream from APK_DOWNLOAD_URL / GitHub Releases so the browser downloads
 * Jems.apk directly without ever redirecting the user to GitHub.
 */
export async function GET(request) {
  const apkPath = findApkPath();
  if (apkPath) {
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
      headers: buildApkHeaders(stat.size),
    });
  }

  const upstreamUrl = process.env.APK_DOWNLOAD_URL || DEFAULT_RELEASE_URL;
  const rangeHeader = request.headers.get("range");
  const upstreamRes = await fetch(upstreamUrl, {
    redirect: "follow",
    headers: rangeHeader ? { Range: rangeHeader } : undefined,
  });

  if (!upstreamRes.ok || !upstreamRes.body) {
    return new Response(
      "Jems.apk is not available on the server yet. Upload Jems.apk to Vercel Blob (set APK_DOWNLOAD_URL) or publish it as a GitHub Release asset.",
      { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }

  const headers = buildApkHeaders(upstreamRes.headers.get("content-length"));
  const contentRange = upstreamRes.headers.get("content-range");
  if (contentRange) headers["Content-Range"] = contentRange;
  const acceptRanges = upstreamRes.headers.get("accept-ranges");
  if (acceptRanges) headers["Accept-Ranges"] = acceptRanges;

  return new Response(upstreamRes.body, {
    status: upstreamRes.status,
    headers,
  });
}

export async function HEAD() {
  const apkPath = findApkPath();
  if (apkPath) {
    const stat = fs.statSync(apkPath);
    return new Response(null, {
      status: 200,
      headers: buildApkHeaders(stat.size),
    });
  }

  const upstreamUrl = process.env.APK_DOWNLOAD_URL || DEFAULT_RELEASE_URL;
  const upstreamRes = await fetch(upstreamUrl, {
    method: "HEAD",
    redirect: "follow",
  });

  if (!upstreamRes.ok) {
    return new Response(null, { status: 503 });
  }

  return new Response(null, {
    status: 200,
    headers: buildApkHeaders(upstreamRes.headers.get("content-length")),
  });
}
