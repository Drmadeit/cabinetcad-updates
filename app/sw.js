// CabinetCAD 0.7.27: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.27-994e7886";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BKdgLwy8.js",
 "./assets/AccessoryPicker-CecBUn2F.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CCxJ93Q2.js",
 "./assets/ArrangeTools-MGml_kR6.js",
 "./assets/AssistantPanel-C2qaswSK.js",
 "./assets/BackupPlace-ChCcVx3d.js",
 "./assets/BallparkDialog-DIA4Z25C.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ChPmqgTQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BMw5p3v9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BRPapFwR.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CfwU1BXg.js",
 "./assets/CabinetDrawing-BYm4Mmsz.js",
 "./assets/CabinetParts-CbyIU0ND.js",
 "./assets/CadImport-LPjj-D5Q.js",
 "./assets/CarveDialog-OixxuHbO.js",
 "./assets/CheatSheet-BSkq6qTf.js",
 "./assets/CncPanel-DBQR-QK6.js",
 "./assets/CncQuoteDialog-CSwIYNKY.js",
 "./assets/CommandBox-CY1OgwY8.js",
 "./assets/CommunityPanel-I9Hv3qKh.js",
 "./assets/CutListView-CsDHwBLQ.js",
 "./assets/CutViewer-DVLLYb42.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-D6qfiExx.js",
 "./assets/DrawingSet-BQmyr6AH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Csoz0nRD.js",
 "./assets/FeatureMenu-CH_A5LQK.js",
 "./assets/FitDialog-CJTCSGtQ.js",
 "./assets/FixtureCard-CvwEL9dh.js",
 "./assets/FridgePanelDialog-DtZMX6g3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-pcz2_iOK.js",
 "./assets/HoodPage-B3yGqqR8.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-B7OYTf4S.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CjGKPYNB.js",
 "./assets/JobDetailsBox-DoFRvqvZ.js",
 "./assets/LabelSheets-BpSlL7Cm.js",
 "./assets/MachineSetup-B-REa_Tw.js",
 "./assets/MatchOverlay-BY8raLLF.js",
 "./assets/MaterialSwap-BipdIADA.js",
 "./assets/MeasureRoom-CNyQ3Vgt.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DHR-KEED.js",
 "./assets/MoneyViews-CM5NodSW.js",
 "./assets/NotComplete-peAhv-M-.js",
 "./assets/OrdersView-DxpyBxxs.js",
 "./assets/PartPicture-Bq15Q_EJ.js",
 "./assets/PatternDialog-BmgcbaX1.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BCnlkASS.js",
 "./assets/PurchasePanel-ClF44KsZ.js",
 "./assets/QuoteDialog-CaVLwnMT.js",
 "./assets/ReportDialog-Bfz1nLlW.js",
 "./assets/RevisionsPanel-CrISsORY.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BpOkBCcG.js",
 "./assets/RoomPanel-knSIyq1C.js",
 "./assets/RoomPlan-B-Cbt3of.js",
 "./assets/RunSheets-DepUfQC5.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-gEILF8lM.js",
 "./assets/SetUpCnc-BeERxueE.js",
 "./assets/ShapeCard-eqieMlu6.js",
 "./assets/ShapeMark-CbcPvAE3.js",
 "./assets/ShopDrawingsDialog-Cg--Yjfy.js",
 "./assets/ShopFloor-DT4aOVbl.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DmjRiRuA.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DHjdO7zF.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DX3rrmKe.js",
 "./assets/TallDoorsDialog-Wcpl1DPb.js",
 "./assets/WallEditor-BcUwfEUb.js",
 "./assets/WallElevation-3t1Mzl4W.js",
 "./assets/WeekView-D9xWbjst.js",
 "./assets/WhatYouMake-3_qE_Okr.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BQ_lSvCI.css",
 "./assets/account-CNXnWuVm.js",
 "./assets/account-D58ULrGG.js",
 "./assets/assistant-fRz5Tlhc.js",
 "./assets/backupRun-gBNFWkKU.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BjUX-AjG.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DGCB4ndx.js",
 "./assets/change-order-DRZERcBl.js",
 "./assets/changelog-DF7Zvhui.js",
 "./assets/cnc-CWra2kk1.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-YxOp82Wg.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CpyTAo6_.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-B6zWxaNZ.js",
 "./assets/index-B4OZBtK8.css",
 "./assets/index-BdxOk99H.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-oXnvZiTH.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-iIBBoazu.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BS9Q0u5a.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B1QzZ3PY.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CGPAERVZ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B0QPm1qx.js",
 "./assets/price-book-wKZA8z42.js",
 "./assets/priceBookStore-TrC8SYGr.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BJFf4qIr.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BlTGkMry.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-bZxQJzuc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DlgpqNJ6.js",
 "./assets/syncRun-CaE9EHho.js",
 "./assets/syncStatus-daR9hjss.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B_WSpK_I.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CYUoi4TZ.js",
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
