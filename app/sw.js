// CabinetCAD 0.6.78: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.78-eb86bf24";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-fZXtD5U3.js",
 "./assets/AccountPlace-BrpW61oa.js",
 "./assets/AssistantPanel-nSGIhu0X.js",
 "./assets/BackupPlace-BLWs7wO9.js",
 "./assets/BallparkDialog-CMA2WGzr.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-UU_gO3wm.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D2s9CnsK.js",
 "./assets/BuilderShell--X_HqI8z.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuildersPage-DhiVlaG5.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BJLzZKMA.js",
 "./assets/CabinetDrawing-BWsyQOED.js",
 "./assets/CabinetParts-C9OQXCh_.js",
 "./assets/CadImport-D4ciX6BS.js",
 "./assets/CarveDialog-BF-wzyN9.js",
 "./assets/CheatSheet-Bl9B3kQu.js",
 "./assets/CncPanel-ylDNq9H6.js",
 "./assets/CommandBox-Duw5TDbI.js",
 "./assets/CommunityPanel-BcIiT29v.js",
 "./assets/CutListView-0UhnIyoV.js",
 "./assets/CutViewer-C8Rui1QQ.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CTcIl4Dv.js",
 "./assets/DrawingSet-DxB8Vq-K.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-ecWKXxPM.js",
 "./assets/FeatureMenu-EhXkZQAZ.js",
 "./assets/FitDialog-HVEauFmK.js",
 "./assets/FixtureCard-CxeCii51.js",
 "./assets/FridgePanelDialog-DwgyisdH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CyXkyNaD.js",
 "./assets/HoodPage-18PG3_G5.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-CWmuf08B.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BL5FyLis.js",
 "./assets/JobDetailsBox-CXOdDD1V.js",
 "./assets/LabelSheets-CvM0Ph7r.js",
 "./assets/MachineSetup-vztzv-XF.js",
 "./assets/MatchOverlay-BROVI7dd.js",
 "./assets/MaterialSwap-FKbSU3vv.js",
 "./assets/MeasureRoom-BFQUnSlT.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-D0VjMZ6e.js",
 "./assets/NotComplete-DJ3U0Pan.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-4Mu14i7c.js",
 "./assets/PartPicture-XrnrGBzt.js",
 "./assets/PatternDialog-cd7klHMW.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-xvq2aoWb.js",
 "./assets/PurchasePanel-CDnfQCCV.js",
 "./assets/QuoteDialog-BN-TC29I.js",
 "./assets/ReportDialog-B0BhOjZU.js",
 "./assets/RevisionsPanel-C6t2o40C.js",
 "./assets/Room3D-Bpz4RV0W.js",
 "./assets/RoomPanel-BUZV5ToF.js",
 "./assets/RoomPlan-CFS10bIW.js",
 "./assets/RunSheets-D-MMGq57.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DTcy6q_N.js",
 "./assets/SetUpCnc-B5mN79EI.js",
 "./assets/ShapeCard-6Gsjz8OJ.js",
 "./assets/ShapeMark-DJ5aoBt5.js",
 "./assets/ShopDrawingsDialog-DjbSxvdw.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-i3LcwY1c.js",
 "./assets/ShortcutSheet-B6NJdEZb.js",
 "./assets/SignOffDialog-BIUw7kuj.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D2nggFNe.js",
 "./assets/TallDoorsDialog-B5P7CqrA.js",
 "./assets/WallEditor-Dwcnvbua.js",
 "./assets/WallElevation-CXwFZVE5.js",
 "./assets/WeekView-Dxur5ULo.js",
 "./assets/WhatYouMake-Q62jAclt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-D8g0w-P2.js",
 "./assets/backupRun-D_z2cZo8.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-BWZDTB7_.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Db_3Fp6J.js",
 "./assets/change-order-BR0jL6qG.js",
 "./assets/changelog-D4r0FLzH.js",
 "./assets/cnc-kjAmOut5.js",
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
 "./assets/drawnStockNow-CcYcgRHm.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-BNlAOXv1.js",
 "./assets/index-DU1k3oXF.css",
 "./assets/index-ujzC20R0.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D16lEb-p.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-DPmhYlv5.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-1PLrvVHM.js",
 "./assets/node.browser-CGfFuoKj.js",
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
 "./assets/plugins-DP9PWYgR.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dy4Oet23.js",
 "./assets/price-book-D-0Bgmsw.js",
 "./assets/priceBookStore-CUD5Zuyh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B7ASdtGD.js",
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
 "./assets/shopViews-Cl5x0B3j.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-DtzAwLdC.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Fv5QW2aT.js",
 "./assets/syncRun-DPVAAhuq.js",
 "./assets/syncStatus-rTrH9Fy0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BQC5eJR3.js",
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
