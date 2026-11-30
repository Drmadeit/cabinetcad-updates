// CabinetCAD 0.6.60: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.60-0bce3ef3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-00rcCVt2.js",
 "./assets/AssistantPanel-eD4eKJ58.js",
 "./assets/BackupPlace-CIHFhTv1.js",
 "./assets/BallparkDialog-Bb9TAT4k.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BbfOI5ds.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cq8q9B6t.js",
 "./assets/BuiltInDialog-CVBVtRFG.js",
 "./assets/CabinetDrawing-De2Eu-T7.js",
 "./assets/CabinetParts-C-HyuLEr.js",
 "./assets/CadImport-BCyXCT08.js",
 "./assets/CarveDialog-Cjl5cO4G.js",
 "./assets/CheatSheet-mS8uSS58.js",
 "./assets/CncPanel-Dd62pnHY.js",
 "./assets/CommandBox-BAIVyRyy.js",
 "./assets/CommunityPanel-CJGTHBgn.js",
 "./assets/CutListView-BOPRdxLC.js",
 "./assets/CutViewer-BWD96RIi.js",
 "./assets/DrawingSet-CAzVkwDS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BiYmwNEf.js",
 "./assets/FeatureMenu-URPdmsSf.js",
 "./assets/FitDialog-DJC-xC35.js",
 "./assets/FixtureCard-B7EDlIat.js",
 "./assets/FridgePanelDialog-CvRGg_Z5.js",
 "./assets/HardwarePicker-BRKWOTqk.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-DWDFPjN_.js",
 "./assets/InstallPacket-BE22XqXJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Dy1i1mbn.js",
 "./assets/JobDetailsBox-DJ6QjZxQ.js",
 "./assets/LabelSheets-DxBsc7cl.js",
 "./assets/MachineSetup-DwwgUu4n.js",
 "./assets/MatchOverlay-D9F4yVr3.js",
 "./assets/MaterialSwap-BCb3W2cF.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-jfXo6G_B.js",
 "./assets/MoneyViews-Db5Y7EcN.js",
 "./assets/NotComplete-Dxz4JpxX.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-UFrStehg.js",
 "./assets/PartPicture-YQ3wWm0B.js",
 "./assets/PatternDialog-BcJEGYxr.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CIGT58Tx.js",
 "./assets/PurchasePanel-BgIonX3z.js",
 "./assets/QuoteDialog-CrN9jEh8.js",
 "./assets/ReportDialog-K-9zE2Ak.js",
 "./assets/RevisionsPanel-CIaYQyaB.js",
 "./assets/Room3D-BBCANuq-.js",
 "./assets/RoomPanel-DxI_PyA6.js",
 "./assets/RoomPlan-wOz0yCC9.js",
 "./assets/RunSheets-YMy45347.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DWbgoQsj.js",
 "./assets/SetUpCnc-EOg047au.js",
 "./assets/ShapeCard--SbPyhfS.js",
 "./assets/ShapeMark-D4SDPbom.js",
 "./assets/ShopDrawingsDialog-DRCIRvGF.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-mWWncfsx.js",
 "./assets/ShortcutSheet-BmhenlNs.js",
 "./assets/SignOffDialog-Bn6N9ZKY.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-7ufMsxqk.js",
 "./assets/TallDoorsDialog-DkWkqGrb.js",
 "./assets/WallEditor-AeiRRF-X.js",
 "./assets/WallElevation-CSUYPIGL.js",
 "./assets/WeekView-Dbsl8kPa.js",
 "./assets/WhatYouMake-B0J4dhCU.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CCSfhS-f.js",
 "./assets/backupRun-B2FtonYR.js",
 "./assets/bad-spots-Crit6Lqk.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-BAWWbsW0.js",
 "./assets/build-sheet-CH5ASulH.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BHUGrQd_.js",
 "./assets/change-order-CSXpDaD1.js",
 "./assets/changelog-EqT4M_BA.js",
 "./assets/commands-DZujSpXM.js",
 "./assets/commands-iZMXuuIK.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-CQ49O5mY.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DZA8_t5w.js",
 "./assets/engine-DG33pMyj.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-b70hzo_w.js",
 "./assets/gaps-DiVKA00Z.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-BcOw7ATo.js",
 "./assets/index-2ZLKZ1Vb.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CdjttRLg.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-ThRrthCh.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BfOP90Js.js",
 "./assets/model-4_5w6AS9.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CXNykF7Z.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-9iQsxdQl.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-BSPr6Dpt.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-ChWEyX94.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-C9RoDsk3.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DP1rkpVY.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-E5qGBSB-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BdZcMSy-.js",
 "./assets/shopViews-Bhn7513N.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-RFYyawzl.js",
 "./assets/sketchExport-PIQ_7bpC.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C5HfndKs.js",
 "./assets/syncRun-DuPyyBw2.js",
 "./assets/syncStatus-aobg2Efz.js",
 "./assets/takeoff-Cv9qiYh3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CIJnBmf8.js",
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
