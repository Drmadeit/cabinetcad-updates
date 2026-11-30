// CabinetCAD 0.6.42: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.42-8130b56c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BLWgffAc.js",
 "./assets/BallparkDialog-B921yJTM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-bbY4Mtox.js",
 "./assets/BuiltInDialog-D6zZ6gD_.js",
 "./assets/CarveDialog-DvQEwpEM.js",
 "./assets/CncPanel-BErV505g.js",
 "./assets/CommunityPanel-D9E9WTdT.js",
 "./assets/CutListView-DFGBLPep.js",
 "./assets/CutViewer-DVf7z_Ch.js",
 "./assets/DrawingSet-OJraXGfY.js",
 "./assets/EmptyNext-BFIP7zjr.js",
 "./assets/ExplodedPicture-D2bBvd7c.js",
 "./assets/FitDialog-BaGY5UO1.js",
 "./assets/HoodPage-fZL8KU43.js",
 "./assets/ImportDialog-C8hzFlzU.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Jzl1ExE_.js",
 "./assets/JobDetailsBox-D9hVD0Tc.js",
 "./assets/MachineSetup-DfzrLq2v.js",
 "./assets/MatchOverlay-B8Gz3rZk.js",
 "./assets/MaterialSwap-CL3hYeEc.js",
 "./assets/MeasureRoom-DqCZ99Ec.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CzJnLGaW.js",
 "./assets/NotComplete-BrUm39eV.js",
 "./assets/OrbitControls-kufvBioI.js",
 "./assets/OrdersView-k_83VP9d.js",
 "./assets/PartPicture-BT8JhQNA.js",
 "./assets/PatternDialog-ClEfhjGL.js",
 "./assets/PurchasePanel-CdDLHsLh.js",
 "./assets/QuoteDialog-e-rhinx7.js",
 "./assets/ReportDialog-CwcOWBzq.js",
 "./assets/RevisionsPanel-DzmQ-kau.js",
 "./assets/Room3D-CFRf-oZe.js",
 "./assets/RoomPanel-BT7CFZrN.js",
 "./assets/RunSheets-CMzaKXtx.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CSg8l2gR.js",
 "./assets/SawSheets-C-7B-Y2n.js",
 "./assets/ShopDrawingsDialog-Dr8n_9WA.js",
 "./assets/ShopFloor-CE1Tm5L2.js",
 "./assets/ShopFloor-DfSOGc53.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/WeekView-9UO0gh2w.js",
 "./assets/WhatYouMake-CgkK4li9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-CARVFvVh.js",
 "./assets/bad-spots-CQsbZZBT.js",
 "./assets/brep-DdlDgYCV.js",
 "./assets/build-sheet-DMlwHCpY.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C2YYBLE6.js",
 "./assets/change-order-DEg8IjvQ.js",
 "./assets/changelog-Cp2Dzwzo.js",
 "./assets/commands-CSWOF-YO.js",
 "./assets/commands-DaqNYVj1.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BJbaXfFr.js",
 "./assets/detail-D9dzkhnC.js",
 "./assets/dist-js-BoBjpDhn.js",
 "./assets/dist-js-DNgLjqqv.js",
 "./assets/ends-D1-Tc7W5.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/hoodParts-D5ii2_xJ.js",
 "./assets/icons-DTLtaUy_.js",
 "./assets/index-BIiSAx4X.js",
 "./assets/index-T2F0Nv8w.css",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CInWmLt4.js",
 "./assets/model-QRa5HnhL.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Dn-BRQbb.js",
 "./assets/package-CwCbHSM4.js",
 "./assets/paperOut-Dbv8v4-j.js",
 "./assets/parts-CHZpR39o.js",
 "./assets/pattern-D4Jj4ueQ.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-Cmuf82RN.js",
 "./assets/priceBookStore-BTOg27gb.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DL1Es7Ug.js",
 "./assets/shopViews-CdmLscpU.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-CGxjRXus.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-CGCNLoHE.js",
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
