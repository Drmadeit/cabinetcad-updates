// CabinetCAD 0.6.37: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.37-48d747d2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BCRWW0sc.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CHCfppxJ.js",
 "./assets/CncPanel-nEeLVM4x.js",
 "./assets/CommunityPanel-DiezIiue.js",
 "./assets/CutViewer-Bmtxl2PO.js",
 "./assets/DrawingSet-DPLjC6S0.js",
 "./assets/ExplodedPicture-BFnq5Ffg.js",
 "./assets/HoodPage-D4s63LzU.js",
 "./assets/ImportDialog-C1sq_Bpa.js",
 "./assets/MachineSetup-BW6ys5yQ.js",
 "./assets/MatchOverlay-DBvI7Oe6.js",
 "./assets/OrbitControls-kufvBioI.js",
 "./assets/QuoteDialog-DdVDFs5m.js",
 "./assets/Room3D-DduvP4UQ.js",
 "./assets/RunSheets-MnAog2Ac.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/ShopDrawingsDialog-CmVqywrE.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/brep-B3DXVAub.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/changelog-B1gyzOuQ.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-DKOafHzP.js",
 "./assets/detail-BFRx3AsB.js",
 "./assets/dist-js-CDt4cq8_.js",
 "./assets/dist-js-pveoERxg.js",
 "./assets/ends-CUvqE0r-.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/hoodParts-9wexO7Lb.js",
 "./assets/icons-hE-tCuVq.js",
 "./assets/index-BP3hFFK7.css",
 "./assets/index-D797iYRN.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/model-CwEEbjSW.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D83K2HSG.js",
 "./assets/package-CwCbHSM4.js",
 "./assets/paperOut-Dbv8v4-j.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/revisions-PznJvtRm.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/settings-Cfkxenrv.js",
 "./assets/shape-views-DycXgEAw.js",
 "./assets/shopViews-BV2WoyZd.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-Xi2qT4u5.js",
 "./assets/threeMf-DMIeW_SU.js",
 "./assets/touchWords-B2ikTXTt.js",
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
