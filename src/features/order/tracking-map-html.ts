// Halaman peta Leaflet dengan ubin OpenStreetMap, tanpa API key.
// Titiknya pusat kota yang dilewati paket (urut dari yang terlama), bukan posisi kurir.
export type MapPoint = { lat: number; lng: number; title: string };

// Domain sendiri sebagai Referer, sesuai syarat pemakaian ubin OpenStreetMap.
export const MAP_BASE_URL = "https://api-lumora.aksacode.xyz";

export function trackingMapHtml(path: MapPoint[], destination: MapPoint | null) {
  // "<" di-escape agar teks dari kurir tidak bisa menutup tag script.
  const data = JSON.stringify({ path, destination }).replace(/</g, "\\u003c");
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
<style>html, body, #map { height: 100%; margin: 0; background: #f4f2ee; }</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
  const { path, destination } = ${data};
  const map = L.map("map");
  map.attributionControl.setPrefix(false);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  const at = (p) => [p.lat, p.lng];
  const dot = (p, color, radius) => {
    const label = document.createElement("span");
    label.textContent = p.title;
    L.circleMarker(at(p), { radius, color: "#fff", weight: 2, fillColor: color, fillOpacity: 1 }).bindPopup(label).addTo(map);
  };
  if (path.length > 1) L.polyline(path.map(at), { color: "#141414", weight: 3 }).addTo(map);
  if (path.length && destination) L.polyline([at(path[path.length - 1]), at(destination)], { color: "#141414", weight: 2, dashArray: "6 8" }).addTo(map);
  if (destination) dot(destination, "#2f7d4f", 9);
  // Titik terakhir (posisi paket) digambar paling akhir agar tidak tertutup tujuan.
  path.forEach((p, i) => dot(p, i === path.length - 1 ? "#141414" : "#8a8680", i === path.length - 1 ? 9 : 6));
  const all = (destination ? path.concat(destination) : path).map(at);
  map.fitBounds(all, { padding: [32, 32], maxZoom: 11 });
</script>
</body>
</html>`;
}
