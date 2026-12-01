// CabinetCAD 0.6.77: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.77-24889c88";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-DX_-jAw2.js",
 "./assets/AccountPlace-AQdlBPSb.js",
 "./assets/AssistantPanel-FSc8goSk.js",
 "./assets/BackupPlace-CzWkojYa.js",
 "./assets/BallparkDialog-BKAqZBJJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DF4I4smx.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-vZjbsC5K.js",
 "./assets/BuilderShell--X_HqI8z.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuildersPage-BHK7Gywk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BJM3PUJ7.js",
 "./assets/CabinetDrawing-BrXkSaGM.js",
 "./assets/CabinetParts-DuNCdKwK.js",
 "./assets/CadImport-BUhvMUD3.js",
 "./assets/CarveDialog-Cf8p05br.js",
 "./assets/CheatSheet-DE8294b3.js",
 "./assets/CncPanel-YCv8uGiB.js",
 "./assets/CommandBox-KIx-3itG.js",
 "./assets/CommunityPanel-BPW5Ik7y.js",
 "./assets/CutListView-BjYCS3C9.js",
 "./assets/CutViewer-BWb_lJYM.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DioST9Mh.js",
 "./assets/DrawingSet-B_8etdzJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture--6riyqm_.js",
 "./assets/FeatureMenu-Dzq5lSyK.js",
 "./assets/FitDialog-f_JZjLJc.js",
 "./assets/FixtureCard-3wDRRO2J.js",
 "./assets/FridgePanelDialog-CqCmzxbb.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CAsSDtJJ.js",
 "./assets/HoodPage-KczBDIFW.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dqjd4yGn.js",
 "./assets/InteriorEditor-AcNFZC-P.js",
 "./assets/JobDetailsBox-DTJDBAb3.js",
 "./assets/LabelSheets-Dp_YdK2i.js",
 "./assets/MachineSetup-Cq8vUW_x.js",
 "./assets/MatchOverlay-DeFGtwrf.js",
 "./assets/MaterialSwap-ZClswylF.js",
 "./assets/MeasureRoom-CFfrHfJP.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-DPLCg0Fv.js",
 "./assets/NotComplete-B0BbALWl.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-DzOi7Y4H.js",
 "./assets/PartPicture-DoQxgq0N.js",
 "./assets/PatternDialog-CJGczzyI.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bet9kPXZ.js",
 "./assets/PurchasePanel-DDoUq5E6.js",
 "./assets/QuoteDialog-DGCVn-gR.js",
 "./assets/ReportDialog-KQsAWF20.js",
 "./assets/RevisionsPanel-B9ZEnld2.js",
 "./assets/Room3D-BX23Hk3y.js",
 "./assets/RoomPanel-BH2U_ws8.js",
 "./assets/RoomPlan-Tv-RjO0n.js",
 "./assets/RunSheets-DRcX7m7y.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B6xI7CLC.js",
 "./assets/SetUpCnc-Ba2zKOXT.js",
 "./assets/ShapeCard-CxzIasaG.js",
 "./assets/ShapeMark-jX5Bj4IQ.js",
 "./assets/ShopDrawingsDialog-DRWj8KEk.js",
 "./assets/ShopFloor-DdsWU2_5.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CmnSfxGQ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DRx2UZpK.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Clryey8P.js",
 "./assets/TallDoorsDialog-DzqbVS6q.js",
 "./assets/WallEditor-D5zGWNfE.js",
 "./assets/WallElevation-D53gEQUd.js",
 "./assets/WeekView-N1wWgHD9.js",
 "./assets/WhatYouMake-BJkxvInT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BE50fBuY.js",
 "./assets/backupRun-CQTAaCeW.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-DdxOxuVO.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-guFNJjYh.js",
 "./assets/change-order-mWsvj3_s.js",
 "./assets/changelog-DJeeGtCJ.js",
 "./assets/cnc-Br_4qQ-r.js",
 "./assets/commands-76T_ztsr.js",
 "./assets/commands-IQkzO8B-.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BXZzRzWE.js",
 "./assets/detail-D01tHflb.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-S1TqInvu.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-DlLv8QiM.js",
 "./assets/index-Cp0qBEto.js",
 "./assets/index-G7ORF6WD.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C9n4f3zl.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-mckzaMlU.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-xoBHSkKe.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-n6CSCFan.js",
 "./assets/pattern-IOHtuC3y.js",
 "./assets/photos-BB7UrEhG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BgoykvaQ.js",
 "./assets/plugins-CCbcPokl.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CsOWrkdp.js",
 "./assets/price-book-ChE76NfT.js",
 "./assets/priceBookStore-wqxoK057.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-lXvFZ71p.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-u2GACT1-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Bftx7brx.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BctV7sjv.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-qKPtdHLG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BVEXowcn.js",
 "./assets/syncRun-lRTqmN8L.js",
 "./assets/syncStatus-x_8uHRaq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-FDQQR4lj.js",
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
