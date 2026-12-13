import os from "os";

export const dynamic = "force-dynamic";

function getLocalIPv4() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return null;
}

/**
 * Returns a phone-reachable URL to /Jems.apk (resolving localhost to LAN IPv4
 * so scanning the QR code from a phone on the same Wi-Fi downloads Jems.apk).
 */
export async function GET(request) {
  const url = new URL(request.url);
  const host = request.headers.get("host") || url.host;
  const hostname = host.split(":")[0];
  const port = host.includes(":") ? host.split(":")[1] : url.port;

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    const lanIp = getLocalIPv4();
    if (lanIp) {
      const portSuffix = port ? `:${port}` : "";
      return Response.json({
        url: `http://${lanIp}${portSuffix}/Jems.apk`,
        isLan: true,
      });
    }
  }

  const proto = request.headers.get("x-forwarded-proto") || url.protocol.replace(":", "");
  return Response.json({
    url: `${proto}://${host}/Jems.apk`,
    isLan: false,
  });
}
