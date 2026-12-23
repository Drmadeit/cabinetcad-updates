// CabinetCAD 0.7.363: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.363-c6aa74f0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CAdhaB13.js",
 "./assets/AccessoryPicker-8Xg1IFj8.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-lxI5F-1M.js",
 "./assets/ArrangeTools-pdMBWEUS.js",
 "./assets/AssistantPanel-TUfISXlL.js",
 "./assets/BackupPlace-BHj1y0tA.js",
 "./assets/BallparkDialog-D7ZcdzY1.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DftMoXxM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B2nZlJGU.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Dye2Yoit.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BIvGrDU5.js",
 "./assets/CabinetDrawing-DLx57b8o.js",
 "./assets/CabinetParts-C8b-oD9S.js",
 "./assets/CadImport-Bz6Idy2Q.js",
 "./assets/CarveDialog-DoBQw5Qk.js",
 "./assets/CheatSheet-CnC0o5mn.js",
 "./assets/CncPanel-D7HFyz2e.js",
 "./assets/CncQuoteDialog-Bj2TFfEF.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CVuiRSb4.js",
 "./assets/CommandBox-DLkXJFvq.js",
 "./assets/CommunityPanel-Cxtk7CmD.js",
 "./assets/CutListView-BCvFxbXS.js",
 "./assets/CutViewer-BIWiyehb.js",
 "./assets/DrawerBoxPage-Bc1r5_DM.js",
 "./assets/DrawingSet-RU-i9rXr.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DGhBYwy1.js",
 "./assets/FeatureMenu-BEuNLwbG.js",
 "./assets/FitDialog-CWHrbP6G.js",
 "./assets/FixtureCard-D7D2nxKY.js",
 "./assets/FridgePanelDialog-CmAt8g9z.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D3rhdq_h.js",
 "./assets/HoodPage-CEcfPtap.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-BB7OjdtO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DQ5eG7wr.js",
 "./assets/IslandBack-Dx9gQADy.js",
 "./assets/JobDetailsBox-s1AvV5PS.js",
 "./assets/LabelSheets-qqCk5dVJ.js",
 "./assets/MachineSetup-lq2h5J_b.js",
 "./assets/MatchOverlay-Dr22fVeZ.js",
 "./assets/MaterialSwap-CBLhfgXt.js",
 "./assets/MeasureRoom-BCXBm_Nq.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ChmKuIVD.js",
 "./assets/MoneyViews-DGZOGnaR.js",
 "./assets/NotComplete-YY2M3zH8.js",
 "./assets/OrdersView-7-vmuiGS.js",
 "./assets/PartPicture-Drg6YNg8.js",
 "./assets/PatternDialog-NdS0Yx6k.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-bm4xNLP-.js",
 "./assets/PurchasePanel-CGirB_Rc.js",
 "./assets/QuoteDialog-T883hXnd.js",
 "./assets/ReportDialog-CV_zhPhz.js",
 "./assets/RevisionsPanel-CyGAQSkc.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DW0AeGYL.js",
 "./assets/RoomPanel-BcBDz5c3.js",
 "./assets/RoomPlan-J8jyGNtV.js",
 "./assets/RunSheets-CY3ZOeei.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D2Z93Jdy.js",
 "./assets/SetUpCnc-C2T9lghL.js",
 "./assets/ShapeCard-DDCKcIi8.js",
 "./assets/ShapeMark-CQJRpTyg.js",
 "./assets/ShopDrawingsDialog-B6DyHnKI.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Ns50vnwr.js",
 "./assets/ShortcutSheet-B7EFB1JU.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DIuQ5s5r.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BFwnkFdo.js",
 "./assets/TallDoorsDialog-D8W9s6BI.js",
 "./assets/WallEditor-C9pKSPw1.js",
 "./assets/WallElevation-DWW0GcZ-.js",
 "./assets/WeekView-CYYps0OH.js",
 "./assets/WhatYouMake-CX-tcFRI.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-nKq982AH.js",
 "./assets/assistant-BWzf15JC.js",
 "./assets/backupRun-DQGJ8lMJ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-D18Kf51Y.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dk255Gnh.js",
 "./assets/change-order-BuywJBGE.js",
 "./assets/changelog-skYjdXl7.js",
 "./assets/cnc-QgiYsGU5.js",
 "./assets/commands-BqaowxA1.js",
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
 "./assets/drawnStockNow-CWWI8spR.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-C8JtN6m2.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-NjxU66GP.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DY0d-3I2.js",
 "./assets/host-DTlEkYaL.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Cmv5WsDF.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CKO_e4XR.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Dr86qEfO.js",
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
 "./assets/node.browser-uTDtRs5q.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-4DVv2gvO.js",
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
 "./assets/plugin-DzPjQxXI.js",
 "./assets/plugins-1WBxnpiw.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BqRuE1QZ.js",
 "./assets/price-book-DlFa4m0p.js",
 "./assets/priceBookStore-CAsPSg1F.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DuRk3VoJ.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DQ1cvZ9q.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DsimSRWC.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-9J5p3vqt.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BgADNA8J.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-bB23soy4.js",
 "./assets/syncRun-COFH_FrD.js",
 "./assets/syncStatus-Blwfi2yY.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-B7j9pq6n.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B0VJT6Hw.js",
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
