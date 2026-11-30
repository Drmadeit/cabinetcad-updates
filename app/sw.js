// CabinetCAD 0.6.43: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.43-25703d3f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-c_7GxYo9.js",
 "./assets/BallparkDialog-D0pzTCm2.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BsidDzYK.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BBToZqLC.js",
 "./assets/BuiltInDialog-2Z7ec8UE.js",
 "./assets/CabinetParts-yPh4QELU.js",
 "./assets/CarveDialog-C8NP7G2y.js",
 "./assets/CheatSheet-Wu4UjjnF.js",
 "./assets/CncPanel-zLRxBRvE.js",
 "./assets/CommandBox-DG2yjdNI.js",
 "./assets/CommunityPanel-D7UipB55.js",
 "./assets/CutListView-U4ACEiQ_.js",
 "./assets/CutViewer-YXE9P_yT.js",
 "./assets/DrawingSet-DwNZ_Ckv.js",
 "./assets/EmptyNext-BFIP7zjr.js",
 "./assets/ExplodedPicture-B2kuUgOv.js",
 "./assets/FitDialog-BLTyl_yY.js",
 "./assets/FixtureCard-C1hcVmPs.js",
 "./assets/HoodPage-Bchh2vYW.js",
 "./assets/ImportDialog-Dx-OCklN.js",
 "./assets/InstallPacket-BMjuHOCa.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Cu8_gJuy.js",
 "./assets/JobDetailsBox-DysGo5wy.js",
 "./assets/MachineSetup-BdQPXv0s.js",
 "./assets/MatchOverlay-DLyDIOtG.js",
 "./assets/MaterialSwap-ClaZfnSH.js",
 "./assets/MeasureRoom-BQFgejZi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-8VPSfkwJ.js",
 "./assets/NotComplete-BaZqqTKU.js",
 "./assets/OrbitControls-kufvBioI.js",
 "./assets/OrdersView-CQfszw4w.js",
 "./assets/PartPicture-DhmIyTN_.js",
 "./assets/PatternDialog-CQb0z6Wn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DUjxZdnk.js",
 "./assets/PurchasePanel-C9XLours.js",
 "./assets/QuoteDialog-D7lZwyjk.js",
 "./assets/ReportDialog-C0wDp_wc.js",
 "./assets/RevisionsPanel-Cf_yLNv8.js",
 "./assets/Room3D-BIkfegUb.js",
 "./assets/RoomPanel-kVhvtEKo.js",
 "./assets/RunSheets-DR1CubQR.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CtqUQawL.js",
 "./assets/SawSheets-CYlwQEr5.js",
 "./assets/SetUpCnc-D-HG-1qP.js",
 "./assets/ShapeMark-CLVj0lzD.js",
 "./assets/ShopDrawingsDialog-Be3NMrb9.js",
 "./assets/ShopFloor-C23kYD25.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DcUBszko.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-eMpvn0k2.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/Tablet-D_Emj6TX.js",
 "./assets/WallEditor-OvTwQKL-.js",
 "./assets/WeekView-DSS7u5Fv.js",
 "./assets/WhatYouMake-CYZVLFcI.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-CdVmBoJf.js",
 "./assets/bad-spots-SB0OCppo.js",
 "./assets/brep-BFHjOiiR.js",
 "./assets/build-sheet-BF-rLOGT.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CFTKOrcK.js",
 "./assets/change-order-aAnCTJtX.js",
 "./assets/changelog-Dry1aSL9.js",
 "./assets/commands-D_dFVhtP.js",
 "./assets/commands-rpJoeKdL.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BJbaXfFr.js",
 "./assets/detail-Cedx-4K7.js",
 "./assets/dist-js-B60PVAjt.js",
 "./assets/dist-js-gEjFvmVj.js",
 "./assets/ends-Bc3W9Jt6.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-Buv4_-1-.js",
 "./assets/hoodParts-BROGUCh1.js",
 "./assets/index-CXBQPrw1.css",
 "./assets/index-K3JrqqjO.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CN4ZQ08f.js",
 "./assets/model-BEga1pGk.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DZLI4JSI.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-BMHO4jBX.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-BwgFkUJY.js",
 "./assets/pattern-D4Jj4ueQ.js",
 "./assets/photos-d3nbuTFp.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-B0T2Rw-f.js",
 "./assets/priceBookStore-DbE-M3O1.js",
 "./assets/quote-BdEuiAw5.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DgCUTxZO.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ViFJGnrB.js",
 "./assets/shopViews-XByDwSC3.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-CGxjRXus.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-D0zKE7TL.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/useQuotePages-1HAC2_ln.js",
 "./assets/wall-services--9rTaRUV.js",
 "./assets/zip-umSeyBiq.js",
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
