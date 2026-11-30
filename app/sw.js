// CabinetCAD 0.6.34: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.34-cd0993a1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-qUl5dFZl.js",
 "./assets/CncPanel-DxjoNsoB.js",
 "./assets/CommunityPanel-Bp4OD7VB.js",
 "./assets/CutViewer-uRifBLT1.js",
 "./assets/DrawingSet-EIEc2BxY.js",
 "./assets/HoodPage-BvCAJnvq.js",
 "./assets/ImportDialog-DNkTs9O0.js",
 "./assets/MachineSetup-CQ01S7VA.js",
 "./assets/MatchOverlay-n-PwVfEh.js",
 "./assets/OrbitControls-kufvBioI.js",
 "./assets/Room3D-DlaDk7zS.js",
 "./assets/ShopDrawingsDialog-B8-vd95h.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/brep-B8hRhgMK.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/changelog-CMBiHo4x.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-DKOafHzP.js",
 "./assets/detail-D4W4w9X5.js",
 "./assets/dist-js-BV3ZVBN-.js",
 "./assets/dist-js-DNfG9TR1.js",
 "./assets/engine-DEsQm3Rx.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/hood-builder-CZMhsxDJ.js",
 "./assets/hoodParts-Fn0Fgh0C.js",
 "./assets/icons-5mTSHg1Q.js",
 "./assets/index-BVTACnkO.js",
 "./assets/index-K2jSwCFA.css",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/model-CudkhaXZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Dw2-vQjg.js",
 "./assets/package-DPE0-ZZY.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/shape-views-Cz1QgFjh.js",
 "./assets/shopViews-DABwbloE.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/threeMf-DMIeW_SU.js",
 "./icons/icon-256.png",
 "./icons/icon-512.png",
 "./index.html",
 "./licenses/lucide-react.txt",
 "./licenses/manifold-3d.txt",
 "./manifest.webmanifest"
];
const PICTURE_FILES = [
 "./wood/CREDITS.md",
 "./wood/ash_veneer.jpg",
 "./wood/black_walnut_veneer_01.jpg",
 "./wood/cherry_veneer.jpg",
 "./wood/dark_wood.jpg",
 "./wood/oak_veneer_05.jpg",
 "./wood/teak_veneer.jpg",
 "./wood/white_maple_veneer.jpg",
 "./wood/white_oak_veneer.jpg"
];
const ALWAYS_ASK = ["version.json"];

// The pictures: only the ones not kept yet, each on its own, so one that fails doesn't stop the rest.
// Never waited on: the app works offline as soon as FILES are in, wood or not.
function fillPictures() {
  return caches.open(PICTURES).then((c) =>
    Promise.all(PICTURE_FILES.map((f) => c.match(f).then((hit) => hit || c.add(f).catch(() => {})))),
  ).catch(() => {});
}

self.addEventListener("install", (event) => {
  // Keep every file first, then take charge (2026-11-29: an iPhone stuck on a broken kept copy could
  // never reach the button that let a new version in). Taking charge never reloads a page: what's
  // open keeps running, and the next time the app opens it's the new version.
  event.waitUntil(caches.open(STORE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
  fillPictures();
});

self.addEventListener("activate", (event) => {
  // Older versions' files go once this one is in charge (never the pictures, never anyone else's).
  // Not while another tab or window is open: it's still running the old version, and the engine it
  // loads when it first needs it would be gone from under it mid-work. They go next time.
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then((open) => (open.length > 1 ? [] : caches.keys()))
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("cabinetcad-") && k !== STORE && k !== PICTURES).map((k) => caches.delete(k))))
      .then(() => caches.open(PICTURES))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.filter((r) => !PICTURE_FILES.some((f) => new URL(f, self.location).href === r.url)).map((r) => c.delete(r)))))
      .catch(() => {})
      .then(() => self.clients.claim()),
  );
  fillPictures();
});

self.addEventListener("message", (event) => {
  if (event.data === "cabinetcad:update-now") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (ALWAYS_ASK.some((a) => url.pathname.endsWith("/" + a))) return;
  // The page itself (any ?v=... after it): the kept copy, so it opens with no signal.
  if (req.mode === "navigate") {
    event.respondWith(caches.open(STORE).then((c) => c.match("./", { ignoreSearch: true }).then((hit) => hit || fetch(req))));
    return;
  }
  // Anything else from this site: the kept copy, else the network (keeping what came, for next time).
  const picture = PICTURE_FILES.some((f) => new URL(f, self.location).pathname === url.pathname);
  event.respondWith(
    caches.open(picture ? PICTURES : STORE).then((c) =>
      c.match(req, { ignoreSearch: true })
        // A tab still on the older version asks for that version's files, kept in its store.
        .then((hit) => hit || caches.match(req, { ignoreSearch: true }))
        .then(
          (hit) =>
            hit ||
            fetch(req).then((res) => {
              if (res.ok && res.type === "basic") c.put(req, res.clone()).catch(() => {});
              return res;
            }),
        ),
    ),
  );
});
