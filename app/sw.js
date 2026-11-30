// CabinetCAD 0.6.40: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.40-d94ddd3b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BHsVWEDt.js",
 "./assets/BuildSheets-2eW5O4r5.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/CarveDialog-CPLeNeRv.js",
 "./assets/CncPanel-AnSkBbtR.js",
 "./assets/CommunityPanel-C81y601D.js",
 "./assets/CutListView-COqxFDdT.js",
 "./assets/CutViewer-rMlA6iOs.js",
 "./assets/DrawingSet-DRemrilI.js",
 "./assets/EmptyNext-BFIP7zjr.js",
 "./assets/ExplodedPicture-B2U_1va3.js",
 "./assets/HoodPage-Bfm7wd59.js",
 "./assets/ImportDialog-DmZQ226O.js",
 "./assets/InstallPacket-BSLsAYj2.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-wn4bDSJC.js",
 "./assets/JobDetailsBox-tVMel_uU.js",
 "./assets/MachineSetup-DCZcz5xy.js",
 "./assets/MatchOverlay-CEuQ7bMc.js",
 "./assets/OrbitControls-kufvBioI.js",
 "./assets/PurchasePanel-Y9fF6sEI.js",
 "./assets/QuoteDialog-B8ojZyD6.js",
 "./assets/RevisionsPanel-Bui5t47o.js",
 "./assets/Room3D-BLy5nH4w.js",
 "./assets/RunSheets-CEYFraID.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/ShopDrawingsDialog-CDihmrdw.js",
 "./assets/ShopFloor-BLPfm07W.js",
 "./assets/ShopFloor-DfSOGc53.css",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/brep-1hKwv3rk.js",
 "./assets/build-sheet-3jnGkGkH.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/changelog-CP9aCor3.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BJbaXfFr.js",
 "./assets/detail-UI2t3PAG.js",
 "./assets/dist-js-BMTZgaPW.js",
 "./assets/dist-js-C_BwMUJZ.js",
 "./assets/ends-DxVVY_j-.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/hood-builder-Dc-FKEDM.js",
 "./assets/hoodParts-BNGKNosO.js",
 "./assets/icons-DTLtaUy_.js",
 "./assets/index-B7fQMQ6y.css",
 "./assets/index-DGR0Q3l2.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DD4JtnRm.js",
 "./assets/model-n_7zKSpL.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-JUGadTdS.js",
 "./assets/package-CwCbHSM4.js",
 "./assets/paperOut-Dbv8v4-j.js",
 "./assets/part-codes-Cq8XGHd6.js",
 "./assets/parts-DH3Ntarm.js",
 "./assets/plugins-vAZpmkKr.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CfoGsKDp.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/revisions-PznJvtRm.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DoNwG8yG.js",
 "./assets/share-25XIjY0J.js",
 "./assets/shelf-LFaLNpAg.js",
 "./assets/shopViews-BI_KVotm.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-CyGuIlmU.js",
 "./assets/threeMf-DMIeW_SU.js",
 "./assets/touchWords-B2ikTXTt.js",
 "./assets/track-D9REZvu-.js",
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
