// CabinetCAD 0.7.16: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.16-6eb486ca";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BQtgZL5F.js",
 "./assets/AccessoryPicker-Cjl-aWoT.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CWe2IeUS.js",
 "./assets/ArrangeTools-DmLmwV6O.js",
 "./assets/AssistantPanel-DoLJpHog.js",
 "./assets/BackupPlace-34AlmQeX.js",
 "./assets/BallparkDialog-xVJHXVuR.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BjgXVSxi.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B5hc5eT-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BEvYvFq0.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DkI66eyo.js",
 "./assets/CabinetDrawing-BmUqZYii.js",
 "./assets/CabinetParts-kgkhEhzu.js",
 "./assets/CadImport-YlDyY-iu.js",
 "./assets/CarveDialog-B51B20xM.js",
 "./assets/CheatSheet-oJW3Lc3f.js",
 "./assets/CncPanel-D4cIOd5H.js",
 "./assets/CncQuoteDialog-DQKrxHsU.js",
 "./assets/CommandBox-DNYSZwVl.js",
 "./assets/CommunityPanel-DmqQgp47.js",
 "./assets/CutListView-BB2oaVa4.js",
 "./assets/CutViewer-B_XqDQmf.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-iQSWqFwf.js",
 "./assets/DrawingSet-vrgssDBS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CQbPNpSQ.js",
 "./assets/FeatureMenu-C1l3T15K.js",
 "./assets/FitDialog-Cp0H0m99.js",
 "./assets/FixtureCard-BA8gwM_T.js",
 "./assets/FridgePanelDialog-CD2juPM-.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BtCDA91w.js",
 "./assets/HoodPage-BgOwlQw_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-BFHregpX.js",
 "./assets/InstallPacket-8xroOThd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-A6UYA5R9.js",
 "./assets/JobDetailsBox-CfA-RHT0.js",
 "./assets/LabelSheets-PMMz_prl.js",
 "./assets/MachineSetup-BNCtWSV6.js",
 "./assets/MatchOverlay-BjZrRrJE.js",
 "./assets/MaterialSwap-BruUIq_T.js",
 "./assets/MeasureRoom-D9NqgsIJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DULcsdMO.js",
 "./assets/MoneyViews-B2xKbk-4.js",
 "./assets/NotComplete-BlOYx8gO.js",
 "./assets/OrdersView-DbhU533Q.js",
 "./assets/PartPicture-Bu3KEYKW.js",
 "./assets/PatternDialog-DBOMcJAa.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-lSoUyOC-.js",
 "./assets/PurchasePanel-CjPlGPoG.js",
 "./assets/QuoteDialog-19FS66ls.js",
 "./assets/ReportDialog-Xl1BQAKu.js",
 "./assets/RevisionsPanel-CbZxG6Fb.js",
 "./assets/Room3D-BGUrCsR7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Ca6fJqEy.js",
 "./assets/RoomPlan-BuOGQHMA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-o0dDKrYE.js",
 "./assets/SawPlanView-Cumfy5Jv.js",
 "./assets/SetUpCnc-D9k5h7bs.js",
 "./assets/ShapeCard-Bs3PBftf.js",
 "./assets/ShapeMark-WteAEnL5.js",
 "./assets/ShopDrawingsDialog-CFJzEA9D.js",
 "./assets/ShopFloor-LnnSRFi8.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BZ0OqNOt.js",
 "./assets/SignOffDialog-Ba17ktKe.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C8TYwf-5.js",
 "./assets/TallDoorsDialog-BAGNfjo6.js",
 "./assets/WallEditor-BnwEshfv.js",
 "./assets/WallElevation-CGYozwid.js",
 "./assets/WeekView-CcLfx4T0.js",
 "./assets/WhatYouMake-CMIqTg7T.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-jAYhmyVB.js",
 "./assets/backupRun-DxMDfYeh.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CICc2Iz4.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CCNa3dhl.js",
 "./assets/change-order-CvxVmKvL.js",
 "./assets/changelog-BDXdu_R5.js",
 "./assets/cnc-D_E6MAR5.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-Bp5b3WxN.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BR8lSMGT.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DtSNTWtb.js",
 "./assets/hood-builder-iUY3MgYC.js",
 "./assets/hoodParts-BxyBIO0M.js",
 "./assets/index-CJMzbyVU.css",
 "./assets/index-hoG24K8-.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cv2V7JIc.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CoLwoi6q.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-5mx7hrRL.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DYbIjtJA.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-C_jiZV9D.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CWXCtTnE.js",
 "./assets/price-xO4GKlqS.js",
 "./assets/priceBookStore-BgsWfBMw.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DwVNYQSq.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bq72QJaG.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-cDjj_8Uc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DGZhzZwd.js",
 "./assets/syncRun-BmkF8PqZ.js",
 "./assets/syncStatus-CNlY9oO1.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-04pQ-axq.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D-omWb1I.js",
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
