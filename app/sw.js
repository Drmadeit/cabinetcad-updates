// CabinetCAD 0.7.354: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.354-4ad5a6a8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DLY1lMFF.js",
 "./assets/AccessoryPicker-BICgQ5Ho.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BmeHh0rM.js",
 "./assets/ArrangeTools-C21okgd4.js",
 "./assets/AssistantPanel-BzlWRvLd.js",
 "./assets/BackupPlace-Dvi4XZOL.js",
 "./assets/BallparkDialog-C682J7yX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CZ895d5z.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-U-qd9tE0.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-n6kpXqxq.js",
 "./assets/BuiltInDialog-DI8GOw50.js",
 "./assets/CabinetDrawing-B2auRd67.js",
 "./assets/CabinetParts-Dyl7mp_1.js",
 "./assets/CadImport-5PTUvF5Q.js",
 "./assets/CarveDialog-Ddnln-gC.js",
 "./assets/CheatSheet-vC_rCBXu.js",
 "./assets/CncPanel-De9WHXBW.js",
 "./assets/CncQuoteDialog-CAJqc1vY.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BxQxCjyJ.js",
 "./assets/CommandBox-DSXADyXJ.js",
 "./assets/CommunityPanel-ZF0BIREB.js",
 "./assets/CutListView-DbcjMUNi.js",
 "./assets/CutViewer-DUAGUVDU.js",
 "./assets/DrawerBoxPage-Cy8JnnL8.js",
 "./assets/DrawingSet-CkANa_xi.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CMtiE3MW.js",
 "./assets/FeatureMenu-DIopJ5EF.js",
 "./assets/FitDialog-BhbsC6Yp.js",
 "./assets/FixtureCard-BlHVyZef.js",
 "./assets/FridgePanelDialog-CBYsE-cy.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-ajO4TmEg.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-bYH6KGkT.js",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-lkUR12Xx.js",
 "./assets/InteriorEditor-C4UvixTE.js",
 "./assets/IslandBack-caHwTRFd.js",
 "./assets/JobDetailsBox-DBsH_jWb.js",
 "./assets/LabelSheets-C-5BjJqD.js",
 "./assets/MachineSetup-BN0YDjpR.js",
 "./assets/MatchOverlay-C0WAAhnD.js",
 "./assets/MaterialSwap-B8beeIM9.js",
 "./assets/MeasureRoom-BylilC8-.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CbzHw9yQ.js",
 "./assets/MoneyViews-BsQ2QEWE.js",
 "./assets/NotComplete-k9h9ayul.js",
 "./assets/OrdersView-CFREodEn.js",
 "./assets/PartPicture-Cx8PAgEu.js",
 "./assets/PatternDialog-C1k1SpKH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DQFwFzjX.js",
 "./assets/PurchasePanel-BO-opcVD.js",
 "./assets/QuoteDialog-XolL0brp.js",
 "./assets/ReportDialog-l480O5xO.js",
 "./assets/RevisionsPanel-B1dCyId3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-HfCVL3R7.js",
 "./assets/RoomPanel-DfHXXD3c.js",
 "./assets/RoomPlan-DW9qey5-.js",
 "./assets/RunSheets-Dk51eX23.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CphMShyp.js",
 "./assets/SetUpCnc-BvZAZeVS.js",
 "./assets/ShapeCard-B5UBLGlB.js",
 "./assets/ShapeMark-DzOIQBHr.js",
 "./assets/ShopDrawingsDialog-9qhv8Rz_.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D7XvGsov.js",
 "./assets/ShortcutSheet-7HR3cw21.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-q1O8MlUn.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-WoXYQH83.js",
 "./assets/TallDoorsDialog-DEgo-27c.js",
 "./assets/WallEditor-C-z4B7En.js",
 "./assets/WallElevation-CK8dbyTP.js",
 "./assets/WeekView-CnwLu-sD.js",
 "./assets/WhatYouMake-Idxk4miF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-I-_I5zbz.js",
 "./assets/assistant-B3jSKeFr.js",
 "./assets/backupRun-CZLBp7dG.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Cmm0-50p.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C_2lfMBt.js",
 "./assets/change-order-DLp-gK28.js",
 "./assets/changelog-CMXO4-QI.js",
 "./assets/cnc-D-qSp3Za.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-D9Eon0tn.js",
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
 "./assets/drawnStockNow-CmH-vOYT.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CI8U3fu8.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BrTWcuu4.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-BTsNy6CD.js",
 "./assets/host-CeQp6Ov7.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Dx38pmOL.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-BIqh9KfV.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-6aAZyZL0.js",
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
 "./assets/node.browser-B6D16t1p.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-CcwpMo-K.js",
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
 "./assets/plugin-C6D1r0td.js",
 "./assets/plugins-BxiC1TFK.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Ctog21sv.js",
 "./assets/price-book-BYxltaX0.js",
 "./assets/priceBookStore-Cvlvxgo2.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-yptWrDXM.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DgIFedFl.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DhGWPMT5.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-BCXOCS37.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-Z9dcIa-Q.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dtn0N0nJ.js",
 "./assets/syncRun-BREQ2jdP.js",
 "./assets/syncStatus-DZQZINOV.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-nBCShaFX.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D6xuyIvc.js",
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
