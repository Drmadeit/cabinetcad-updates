// CabinetCAD 0.7.384: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.384-c6f64ee4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bu5y2-DE.js",
 "./assets/AccessoryPicker-BGSz10Yy.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DFRpJ8wV.js",
 "./assets/ArrangeTools-HlejfYuY.js",
 "./assets/AssistantPanel-Rajz5T-i.js",
 "./assets/BackupPlace-Cp2XQ1RF.js",
 "./assets/BallparkDialog-C8_V_B3K.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DQLoMefC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C2AizdtX.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BBwAKjHe.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DGD3CPr-.js",
 "./assets/CabinetDrawing-Iqw5lbNA.js",
 "./assets/CabinetParts-D6CxOVIS.js",
 "./assets/CadImport-LADeugKO.js",
 "./assets/CarveDialog-Dzq5Nvyx.js",
 "./assets/CheatSheet-DlStxSoA.js",
 "./assets/CncPanel-BNrKu041.js",
 "./assets/CncQuoteDialog-B6d-pUyu.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CNSwCtsq.js",
 "./assets/CommandBox-B2U_FgiC.js",
 "./assets/CommunityPanel-CtFftFTE.js",
 "./assets/CutListView-8LjFPRSF.js",
 "./assets/CutViewer-B1_9MYOY.js",
 "./assets/DrawerBoxPage-B8He3aPv.js",
 "./assets/DrawingSet-Bgkj6v3T.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B-rvG4N_.js",
 "./assets/FeatureMenu-BVeyrnLR.js",
 "./assets/FitDialog-BOIxVoiz.js",
 "./assets/FixtureCard-Cj_rExw0.js",
 "./assets/FridgePanelDialog-Z7E5b1tt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BpPoKQ0p.js",
 "./assets/HoodPage-DRUMr-eD.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-3XZSYhhV.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CesAYUdt.js",
 "./assets/IslandBack-BkZkZwzp.js",
 "./assets/JobDetailsBox-D-3OrwB0.js",
 "./assets/LabelSheets-CdJuNbJ6.js",
 "./assets/MachineSetup-tQuF2qmS.js",
 "./assets/MatchOverlay-D09WPd6O.js",
 "./assets/MaterialSwap-DVepqtXO.js",
 "./assets/MeasureRoom-Cy75Rrwx.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-MOVUtPfi.js",
 "./assets/MoneyViews-DaSYI6af.js",
 "./assets/NotComplete-BYuUx6__.js",
 "./assets/OrdersView-CHri02fX.js",
 "./assets/PartPicture-W5190JY4.js",
 "./assets/PatternDialog-B-yRpYhe.js",
 "./assets/Photos-B-3MTI5v.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-D9hLpHO_.js",
 "./assets/QuoteDialog-BG-ovoR4.js",
 "./assets/ReportDialog-C05w_5r4.js",
 "./assets/RevisionsPanel-LxJhs8rz.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BXAIeWXe.js",
 "./assets/RoomPanel-B0l0iSLb.js",
 "./assets/RoomPlan-DnXeiJT7.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-se8_Gdle.js",
 "./assets/SawPlanView-DUWjHM9j.js",
 "./assets/SetUpCnc-BLBGJ-bL.js",
 "./assets/ShapeCard-KlnHNQDC.js",
 "./assets/ShapeMark-CVdJ8d98.js",
 "./assets/ShopDrawingsDialog-BgcSUux8.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cj3quxpl.js",
 "./assets/ShortcutSheet-3-2wbU-F.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DSN3cRa_.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DgHreeCT.js",
 "./assets/TallDoorsDialog-j1xDAzTx.js",
 "./assets/WallEditor-C-tkiXEI.js",
 "./assets/WallElevation-Cm8dTSfC.js",
 "./assets/WeekView-o_F7MmX2.js",
 "./assets/WhatYouMake-KqwCfXyX.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BjhDUCYA.js",
 "./assets/assistant-Kmiqn3xo.js",
 "./assets/backupRun-Qhk1ZB0L.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DExS5aPn.js",
 "./assets/bought-cabinets-aAaDCYvD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B9pCMhuT.js",
 "./assets/change-order-sjv0e_ce.js",
 "./assets/changelog-CpitKzYQ.js",
 "./assets/cnc-_IRenUXO.js",
 "./assets/commands-Bm0HXajN.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUtOi2a1.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-COotlmw3.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BykONy2n.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-zPExQ7mh.js",
 "./assets/host-GcVYeNcK.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BqwEkIpC.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-B3zBuMS-.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D1hT64WO.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Do36Jwpi.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-BwC0FUIE.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-DWMe8Eo4.js",
 "./assets/plugins-thB9QCzh.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DjSf8Tze.js",
 "./assets/price-book-CLd49vrg.js",
 "./assets/priceBookStore-Bft0xFlZ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DPiV0qpn.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BnvyIMCI.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-BECih32B.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-CxufTEg9.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BJE8NfMU.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CyUJgWlc.js",
 "./assets/syncRun-DHjtW-vG.js",
 "./assets/syncStatus-BfbM_jnR.js",
 "./assets/template-YQ2j5KsT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CbwLB1Jy.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CcM_U77H.js",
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
