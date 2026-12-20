// CabinetCAD 0.7.296: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.296-e1bf5856";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-o1tlBgkS.js",
 "./assets/AccessoryPicker-Bmxe8qjn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B4ddpPd0.js",
 "./assets/ArrangeTools-BbATd8l7.js",
 "./assets/AssistantPanel-CwSXbNqy.js",
 "./assets/BackupPlace-DLA-T1h2.js",
 "./assets/BallparkDialog-BBXGhx93.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C_WyCNVQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CoG1Yc2P.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B3hm5NnB.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CqwtltRJ.js",
 "./assets/CabinetDrawing-D1i2w6FP.js",
 "./assets/CabinetParts-DmKMueX7.js",
 "./assets/CadImport-BwkIVSLX.js",
 "./assets/CarveDialog-D9o0sGkd.js",
 "./assets/CheatSheet-BSOEC3-0.js",
 "./assets/CncPanel-Ch1wZzp-.js",
 "./assets/CncQuoteDialog-B5TJ0cMt.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BoRqlfEQ.js",
 "./assets/CommandBox-DRK36fL3.js",
 "./assets/CommunityPanel-CE0yA4SO.js",
 "./assets/CutListView-D7TZ9IJd.js",
 "./assets/CutViewer-DJEbRLBo.js",
 "./assets/DrawerBoxPage-CHcGKmRp.js",
 "./assets/DrawingSet-D01QXea9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DCofYDQk.js",
 "./assets/FeatureMenu-EGkA4mix.js",
 "./assets/FitDialog-B7De9ble.js",
 "./assets/FixtureCard-BuSQBwoe.js",
 "./assets/FridgePanelDialog-DXrGzpqf.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CnCN5fUI.js",
 "./assets/HoodPage-BTJPfB7J.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-EJrVyiDp.js",
 "./assets/InteriorEditor-K7bHSpzT.js",
 "./assets/IslandBack-DXpZVz3t.js",
 "./assets/JobDetailsBox-xDI6bCL3.js",
 "./assets/LabelSheets-DNpvSYVI.js",
 "./assets/MachineSetup-B1W86jir.js",
 "./assets/MatchOverlay-BPKumdLw.js",
 "./assets/MaterialSwap-B7GbcD7g.js",
 "./assets/MeasureRoom-DUEeC95X.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-T0Qn-fSv.js",
 "./assets/MoneyViews-Hx5WUd0s.js",
 "./assets/NotComplete-BdNolkrm.js",
 "./assets/OrdersView-DcZyDw5L.js",
 "./assets/PartPicture-BbjIGkQK.js",
 "./assets/PatternDialog-Ce5EmWMG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DxWEMBkD.js",
 "./assets/PurchasePanel-CWFNsYWH.js",
 "./assets/QuoteDialog-DUnpXGqd.js",
 "./assets/ReportDialog-D2KHTQBg.js",
 "./assets/RevisionsPanel-BgWv3Cq7.js",
 "./assets/Room3D--OUuuyQR.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Bki1cNqX.js",
 "./assets/RoomPlan-Cxh1KEkZ.js",
 "./assets/RunSheets-C81b-vVA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DaMyoI43.js",
 "./assets/SetUpCnc-B6ypLJwN.js",
 "./assets/ShapeCard-DdjOLz8N.js",
 "./assets/ShapeMark-DlDBHKZ1.js",
 "./assets/ShopDrawingsDialog-Di-6mfO_.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BI-j_WJH.js",
 "./assets/ShortcutSheet-CccAi0my.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CxnjkcDr.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C270P41f.js",
 "./assets/TallDoorsDialog-ioP9sCgW.js",
 "./assets/WallEditor-D-KHPNrc.js",
 "./assets/WallElevation-BWn7W94S.js",
 "./assets/WeekView-Cy3g_hNd.js",
 "./assets/WhatYouMake-emupaBAZ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BFEu-GdD.js",
 "./assets/back-side-_VCrxssm.js",
 "./assets/backupRun-D0mOOLC5.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-nlr0EUio.js",
 "./assets/change-order-DD5c89lx.js",
 "./assets/changelog-Cizjh9um.js",
 "./assets/cnc-DYeVi6ps.js",
 "./assets/commands-D2Zkgegp.js",
 "./assets/commands-DdONDArt.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Due0WwHv.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-fIMCc5-s.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-h7rUZ10b.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Drr83bY_.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DfY4roIQ.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/index-Vtq7S5Yg.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-K7_yaQuf.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CMcAw_iX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-tpeDp4x5.js",
 "./assets/model-CIeWSJop.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-foDNQPXb.js",
 "./assets/outlinesOut-CLf6YZs7.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-9b_jCP4Y.js",
 "./assets/photos-dtz06JbE.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BGHUE8mL.js",
 "./assets/plugins-BWO3y8Ju.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-FvK-yepq.js",
 "./assets/price-book-Cl5TZjoY.js",
 "./assets/priceBookStore-CDyZfufU.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CJIfNQE4.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BYGxwStA.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Br6LWtt7.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bt5IRbZI.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BUhCu4Fl.js",
 "./assets/sketchExport-C_1Mvd9j.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C1HD4H3y.js",
 "./assets/syncRun-XP1k2q9x.js",
 "./assets/syncStatus-BAhmWiJ5.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B6BkOwAO.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D8tKgdik.js",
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
