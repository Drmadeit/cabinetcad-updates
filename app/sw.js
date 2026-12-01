// CabinetCAD 0.6.76: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.76-c44a3043";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-D_1th4TF.js",
 "./assets/AccountPlace-DFFS3p-S.js",
 "./assets/AssistantPanel-Bh_gRPPZ.js",
 "./assets/BackupPlace-KdXmllCR.js",
 "./assets/BallparkDialog-bXIiXzuF.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-PruS2qhN.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Bo5zwJSl.js",
 "./assets/BuilderShell--X_HqI8z.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuildersPage-09xEs4Wt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CXNXtjkS.js",
 "./assets/CabinetDrawing-Bs4Yez3z.js",
 "./assets/CabinetParts-iPDD17Ne.js",
 "./assets/CadImport-D3Qwfu0l.js",
 "./assets/CarveDialog-VI8A-8UE.js",
 "./assets/CheatSheet-dCfqezHt.js",
 "./assets/CncPanel-CFi-dHRZ.js",
 "./assets/CommandBox-MIGSxbx6.js",
 "./assets/CommunityPanel-DSjZ0kfu.js",
 "./assets/CutListView-B57la-xq.js",
 "./assets/CutViewer-Cl8TIhGf.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-zt51m-Xg.js",
 "./assets/DrawingSet-DAUYdIk-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-0kgj1-FQ.js",
 "./assets/FeatureMenu-CTw9n9pm.js",
 "./assets/FitDialog-DyHraBEB.js",
 "./assets/FixtureCard-B6q3Anvx.js",
 "./assets/FridgePanelDialog-CUerpsYU.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CG8N5C-D.js",
 "./assets/HoodPage-D3xL8wux.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-CqRz04Iz.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-ug8GhXdP.js",
 "./assets/InteriorEditor-DZXPNLPQ.js",
 "./assets/JobDetailsBox-qwiMg8vU.js",
 "./assets/LabelSheets-DDkIZhA_.js",
 "./assets/MachineSetup-wyqY8xlA.js",
 "./assets/MatchOverlay-D63HxC56.js",
 "./assets/MaterialSwap-2CFSZKcB.js",
 "./assets/MeasureRoom-Dy4ioqRl.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-C0aGgVSx.js",
 "./assets/NotComplete-3RRxbWj4.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-DBdEjVUt.js",
 "./assets/PartPicture-B-x8ViNq.js",
 "./assets/PatternDialog-wiY_rrcE.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Ci7wDNHu.js",
 "./assets/PurchasePanel-D2R4J_gC.js",
 "./assets/QuoteDialog-i21_laPv.js",
 "./assets/ReportDialog-DTXJ_LEY.js",
 "./assets/RevisionsPanel-C-96KhG4.js",
 "./assets/Room3D-C-j_F-0L.js",
 "./assets/RoomPanel-DCpmDE1T.js",
 "./assets/RoomPlan-DplAsorA.js",
 "./assets/RunSheets-DM1BATUv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-FyLp04F_.js",
 "./assets/SetUpCnc-B-QMVRGs.js",
 "./assets/ShapeCard-BJjXWVJQ.js",
 "./assets/ShapeMark-BeW6hQdQ.js",
 "./assets/ShopDrawingsDialog-ByINpx_K.js",
 "./assets/ShopFloor-DJ1LGAw_.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DNO5zlJG.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-jP8Wr30h.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-TWQDMCzd.js",
 "./assets/TallDoorsDialog-yJICX9-t.js",
 "./assets/WallEditor-DlWei_Dr.js",
 "./assets/WallElevation-B7xq-M6j.js",
 "./assets/WeekView-BU_CF8m5.js",
 "./assets/WhatYouMake-DU-Ew4rk.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BPHjbYsy.js",
 "./assets/backupRun-DxQnC52a.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-D5zJ6Zit.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B6nFiIz8.js",
 "./assets/change-order-DNGxALJb.js",
 "./assets/changelog-C4ZJcacw.js",
 "./assets/cnc-B6svYiWN.js",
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
 "./assets/drawnStockNow-FmXixxpN.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-Cu_xlf3S.js",
 "./assets/hoodParts-6YcjCbaq.js",
 "./assets/index-CjegUHqb.css",
 "./assets/index-DpPzH-TC.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BkRXhAmj.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-CmozutRZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D8S5f9fj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-D1_aIpEU.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-n6CSCFan.js",
 "./assets/pattern-IOHtuC3y.js",
 "./assets/photos-BB7UrEhG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BgoykvaQ.js",
 "./assets/plugins-yF63z5ys.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dg5d3_jz.js",
 "./assets/price-book-yq3dXG0h.js",
 "./assets/priceBookStore-DJ_H01yB.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bth8XpcC.js",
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
 "./assets/shopViews-BUDvWdZ6.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-BTGHZrVc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BNrISk2O.js",
 "./assets/syncRun-BCm-Pwhc.js",
 "./assets/syncStatus-DGq6qezf.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CKi2NPFq.js",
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
