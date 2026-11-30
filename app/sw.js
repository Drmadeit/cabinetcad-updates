// CabinetCAD 0.6.41: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.41-644e605e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-6Pgvc-HJ.js",
 "./assets/BuildSheets-8_eydljF.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/CarveDialog-v3nqhG4k.js",
 "./assets/CncPanel-CI5HW1vM.js",
 "./assets/CommunityPanel-3d1-5lC3.js",
 "./assets/CutListView-BnkUTYYG.js",
 "./assets/CutViewer-DvRBxHa3.js",
 "./assets/DrawingSet-pzpxNBs6.js",
 "./assets/EmptyNext-BFIP7zjr.js",
 "./assets/ExplodedPicture-WSrMvnAy.js",
 "./assets/HoodPage-Cyjm5EGP.js",
 "./assets/ImportDialog-R6rDhvMR.js",
 "./assets/InstallPacket-B-BXDOV5.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/JobDetailsBox-UYwfbxmZ.js",
 "./assets/MachineSetup-Ci-qxTrq.js",
 "./assets/MatchOverlay-BnH6QRyJ.js",
 "./assets/MoneyViews-DzEskF1W.js",
 "./assets/NotComplete-4-Z0-ws-.js",
 "./assets/OrbitControls-kufvBioI.js",
 "./assets/OrdersView-iORm7kxW.js",
 "./assets/PartPicture-7Nlo0TLB.js",
 "./assets/PurchasePanel-BP5w_eia.js",
 "./assets/QuoteDialog-RbBg1bDB.js",
 "./assets/RevisionsPanel-CpjmrITM.js",
 "./assets/Room3D-Dw-D36X5.js",
 "./assets/RunSheets-BeJ28_Ie.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D3X7VTrl.js",
 "./assets/SawSheets-DghVeKWh.js",
 "./assets/ShopDrawingsDialog-DETF-RnY.js",
 "./assets/ShopFloor-C5uKzO-T.js",
 "./assets/ShopFloor-DfSOGc53.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/WeekView-Ca7zM92g.js",
 "./assets/WhatYouMake-bsYBlHQ-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/brep-CgoGERT_.js",
 "./assets/build-sheet-CvSy9rUZ.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/changelog-4qLltfpF.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BJbaXfFr.js",
 "./assets/detail-CUkODpWL.js",
 "./assets/dist-js-CxEbS6_s.js",
 "./assets/dist-js-D1AUtMda.js",
 "./assets/ends-DxVVY_j-.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/hoodParts-Da5d0Xx2.js",
 "./assets/icons-DTLtaUy_.js",
 "./assets/index-BYH9HamB.css",
 "./assets/index-ChPX_eQk.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DD4JtnRm.js",
 "./assets/model-DyEml2gL.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-lxH-_AKk.js",
 "./assets/package-CwCbHSM4.js",
 "./assets/paperOut-Dbv8v4-j.js",
 "./assets/parts-DH3Ntarm.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-YwKlXXfp.js",
 "./assets/priceBookStore-zWFYHK-m.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/revisions-PznJvtRm.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CEhbCzkl.js",
 "./assets/share-DGZXPTwy.js",
 "./assets/shopViews-IWl-hopP.js",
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
