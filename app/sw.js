// CabinetCAD 0.7.302: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.302-d4efbe49";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BVxHDWyW.js",
 "./assets/AccessoryPicker-BgdXg3QS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BRvBrmMM.js",
 "./assets/ArrangeTools-BtZc1LCS.js",
 "./assets/AssistantPanel-9WxOUZ0J.js",
 "./assets/BackupPlace-BZ8NraT4.js",
 "./assets/BallparkDialog-BaHDCr9f.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BNaMg41R.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BN5LdmoR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BFDngPnL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C0GxLwQe.js",
 "./assets/CabinetDrawing-BOyXSmRb.js",
 "./assets/CabinetParts-Bf5NYhfA.js",
 "./assets/CadImport-CQEAsGDj.js",
 "./assets/CarveDialog-QjxswMhJ.js",
 "./assets/CheatSheet-uGVwCtil.js",
 "./assets/CncPanel-kKXSbsQg.js",
 "./assets/CncQuoteDialog-r9aJKnmo.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-MTA-PuTR.js",
 "./assets/CommandBox-DIFysFsS.js",
 "./assets/CommunityPanel-DU668PIb.js",
 "./assets/CutListView-B5ZbUqxP.js",
 "./assets/CutViewer-D5xgaIUj.js",
 "./assets/DrawerBoxPage-B7ZkH2fq.js",
 "./assets/DrawingSet-BPYmqgVU.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cor7D9Q3.js",
 "./assets/FeatureMenu-5GpEpLCo.js",
 "./assets/FitDialog-0imCXq6x.js",
 "./assets/FixtureCard-CvUVQd3i.js",
 "./assets/FridgePanelDialog-BIDZ6Q3n.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-vr2cfGsR.js",
 "./assets/HoodPage-D0183J6m.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CiUSmtjf.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BNVOtCrS.js",
 "./assets/IslandBack-DQW_Vowz.js",
 "./assets/JobDetailsBox-DVxgCYfo.js",
 "./assets/LabelSheets-BHFGlZM_.js",
 "./assets/MachineSetup-Dqc8n40I.js",
 "./assets/MatchOverlay-u4CnP24j.js",
 "./assets/MaterialSwap-DGAaPjtd.js",
 "./assets/MeasureRoom-JNaD8RD9.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C63_s5po.js",
 "./assets/MoneyViews-Cjb2RCHx.js",
 "./assets/NotComplete-BmQnum9L.js",
 "./assets/OrdersView-C4lLJ5TW.js",
 "./assets/PartPicture-CrD1jew1.js",
 "./assets/PatternDialog-rq66hPHV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-VEyNegs3.js",
 "./assets/PurchasePanel-CycpL0fu.js",
 "./assets/QuoteDialog-V6m6PjWR.js",
 "./assets/ReportDialog-Dlmp7F3r.js",
 "./assets/RevisionsPanel-DoST3mXi.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-HOMmqV9L.js",
 "./assets/RoomPanel-DA-HzinV.js",
 "./assets/RoomPlan-mxWZr4dQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-xf8DDShh.js",
 "./assets/SawPlanView-COEYdfnw.js",
 "./assets/SetUpCnc-_BOtoGQW.js",
 "./assets/ShapeCard-CxxkLLS9.js",
 "./assets/ShapeMark-BqVsMp7i.js",
 "./assets/ShopDrawingsDialog-gy8kgq2P.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DPBxPVFt.js",
 "./assets/ShortcutSheet-CpR1Cn0x.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-z3iR1_Le.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D0y-QQcq.js",
 "./assets/TallDoorsDialog-Rifkn_8p.js",
 "./assets/WallEditor-60RnQkzc.js",
 "./assets/WallElevation-DpmPPJK1.js",
 "./assets/WeekView-BFCmZgZD.js",
 "./assets/WhatYouMake-BgxOGRuA.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cq_rLMTv.js",
 "./assets/back-side--QJUDEeB.js",
 "./assets/backupRun-Bo9L1l37.js",
 "./assets/bad-spots-BYX8Sk7N.js",
 "./assets/bought-cabinets-DLYCiwRV.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BixU9SAY.js",
 "./assets/change-order-DhZvZtM0.js",
 "./assets/changelog-DxgpTGvt.js",
 "./assets/cnc-CNARVnOx.js",
 "./assets/commands-Bg18gYgA.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-XPloVZup.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DLwj6BO3.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-GOk8jfk2.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CAsc_zMh.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Be2HY85l.js",
 "./assets/index-7BcX840l.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-rKLL0-5u.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-B5nueboE.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BHClWU3z.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugins-BIw5nd-P.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D1KCpz4-.js",
 "./assets/price-book-8bYzBLZb.js",
 "./assets/priceBookStore-Ce8l4Pq-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DmQPYIsD.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-CxW27YtE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-YccH5xFj.js",
 "./assets/syncRun-Dp_PtcUF.js",
 "./assets/syncStatus-XixkmBw9.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BWl_y5cQ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Ch5ukvBn.js",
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
