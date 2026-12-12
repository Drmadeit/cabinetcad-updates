// CabinetCAD 0.7.170: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.170-a1dee948";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DNcwEVXp.js",
 "./assets/AccessoryPicker-DN3DeQ-H.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-NeGeMGgS.js",
 "./assets/ArrangeTools-B57ANZv-.js",
 "./assets/AssistantPanel-CtAUJpv2.js",
 "./assets/BackupPlace-c2b6yOYW.js",
 "./assets/BallparkDialog-DeNT3-fo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-RXE4VW5w.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-cyS5QGaL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-n_HQdm3K.js",
 "./assets/BuiltInDialog-C9yWsC-A.js",
 "./assets/CabinetDrawing-Dm4GLII6.js",
 "./assets/CabinetParts-D3eGCwVu.js",
 "./assets/CadImport-DJM7_GCr.js",
 "./assets/CarveDialog-B6ZZo-N-.js",
 "./assets/CheatSheet-zIgQwVPH.js",
 "./assets/CncPanel-B4SanEDg.js",
 "./assets/CncQuoteDialog-CO6vG15U.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D3p5yI3U.js",
 "./assets/CommandBox-CornWRTh.js",
 "./assets/CommunityPanel-BSiNZiDK.js",
 "./assets/CutListView-BkjC8xK-.js",
 "./assets/CutViewer-sfpmwgw7.js",
 "./assets/DrawerBoxPage-C6xUoipC.js",
 "./assets/DrawingSet-BagBBUGY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-hwxiw8VE.js",
 "./assets/FeatureMenu-CZPmco-G.js",
 "./assets/FitDialog-BpN5wVNu.js",
 "./assets/FixtureCard-C-FgE1P1.js",
 "./assets/FridgePanelDialog-B2lBxfuE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DYF4_Q38.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Crf-sAuI.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BT4Z-Ki0.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DShRxPFd.js",
 "./assets/JobDetailsBox-B-3CM9uV.js",
 "./assets/LabelSheets-DKKDbYlP.js",
 "./assets/MachineSetup-UsEu3lO9.js",
 "./assets/MatchOverlay-OxLeQjcH.js",
 "./assets/MaterialSwap-B3jwF_fI.js",
 "./assets/MeasureRoom-9ykDAgOp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-1k2s4z69.js",
 "./assets/MoneyViews-D8DFVSeN.js",
 "./assets/NotComplete-l4PLnSLP.js",
 "./assets/OrdersView-DkUqa8U1.js",
 "./assets/PartPicture-DOqdhENG.js",
 "./assets/PatternDialog-Cpj84mJv.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CK3M04D1.js",
 "./assets/PurchasePanel-BFZ4h0uI.js",
 "./assets/QuoteDialog-5hOVKVIB.js",
 "./assets/ReportDialog-DIGVe7fO.js",
 "./assets/RevisionsPanel-D9Tj9A2d.js",
 "./assets/Room3D-0LvXkeAg.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-8M3Ycl4e.js",
 "./assets/RoomPlan-CIE1pEQl.js",
 "./assets/RunSheets-Dc_EN46-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B1ar6MdU.js",
 "./assets/SetUpCnc-qMTVVXgy.js",
 "./assets/ShapeCard-2Av-5RCi.js",
 "./assets/ShapeMark-BNUEDqqr.js",
 "./assets/ShopDrawingsDialog-BraMVCNR.js",
 "./assets/ShopFloor-Cn0rs-lr.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DsbzSSQD.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Ddq-1kuy.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C02Pya_S.js",
 "./assets/TallDoorsDialog-Dme4uqDz.js",
 "./assets/WallEditor-Sb2FIJo4.js",
 "./assets/WallElevation-osKGpb9y.js",
 "./assets/WeekView-PeUYyeXK.js",
 "./assets/WhatYouMake-aEtH-sbM.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DTVnN2x0.js",
 "./assets/backupRun-C9wwOqhd.js",
 "./assets/bad-spots-B8l6S9eC.js",
 "./assets/brep-Btws4N7D.js",
 "./assets/build-sheet-D5Sh62FW.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-wRF6vyfP.js",
 "./assets/change-order-92x7Clrc.js",
 "./assets/changelog-VjRN4r93.js",
 "./assets/cnc-DWjC59hm.js",
 "./assets/commands-B67A-CJc.js",
 "./assets/commands-cdPOIYsM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-C3cu0l34.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BG80d_4-.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-D5zkadSB.js",
 "./assets/engine-DxrdAPNV.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Be4rv8Sv.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-hpThnjUl.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-dRxKRI7D.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-GJgKUOMH.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-978xvh1s.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D7JjCJcV.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-C0ChERrP.js",
 "./assets/model-CDM7LgZ8.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-14pmPuh0.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-yaV_mwSS.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C0P8PGr1.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-Bo86mhiR.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BZSi4EEI.js",
 "./assets/plugins-CX3X2hWK.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BKEHks9X.js",
 "./assets/price-book-BoaCTKIp.js",
 "./assets/priceBookStore-CJj4-SnV.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-drIPwfPc.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CU-BfBIZ.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Bs0TslWD.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BOPvaNBo.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-qbZ0PJVb.js",
 "./assets/sketchExport-DrQaZ7YI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D8OK1BiF.js",
 "./assets/syncRun-DBqunLqQ.js",
 "./assets/syncStatus-Dm8B45kO.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D6LXq1Vf.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DvObdJxJ.js",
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
