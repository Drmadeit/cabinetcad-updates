// CabinetCAD 0.7.373: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.373-23fe84a4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CexGwI4v.js",
 "./assets/AccessoryPicker-CdU7jUex.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B7gH5-mG.js",
 "./assets/ArrangeTools-Cixi56WC.js",
 "./assets/AssistantPanel-BjYlzTBl.js",
 "./assets/BackupPlace-CUXN1qjH.js",
 "./assets/BallparkDialog-BiYT5GM8.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DNU8X_DV.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D5nvWzJa.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-pdOwPk_n.js",
 "./assets/BuiltInDialog-Cv_l55Y7.js",
 "./assets/CabinetDrawing-DNO-raG-.js",
 "./assets/CabinetParts-uddWrEtR.js",
 "./assets/CadImport-jvWycACQ.js",
 "./assets/CarveDialog-BIDaM8xq.js",
 "./assets/CheatSheet-BIEVV5Ex.js",
 "./assets/CncPanel-BbL0zSLJ.js",
 "./assets/CncQuoteDialog-Bs9pa-On.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bu0vZt79.js",
 "./assets/CommandBox-BYCutkMi.js",
 "./assets/CommunityPanel-DNG677Tm.js",
 "./assets/CutListView-2frfsfn4.js",
 "./assets/CutViewer-B7JpU81f.js",
 "./assets/DrawerBoxPage-BPSO6MDb.js",
 "./assets/DrawingSet-Bl09wb5C.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C7cQKuWl.js",
 "./assets/FeatureMenu-DgdbhdAx.js",
 "./assets/FitDialog-DAffHWVH.js",
 "./assets/FixtureCard-CJhV5wtk.js",
 "./assets/FridgePanelDialog-P-3WzrVJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-SBEtVQY-.js",
 "./assets/HoodPage-CesZkIZC.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D1UO-RB1.js",
 "./assets/InteriorEditor-COgYi8qL.js",
 "./assets/IslandBack-DndP8F47.js",
 "./assets/JobDetailsBox-BUP-_EdD.js",
 "./assets/LabelSheets-BNFjJjts.js",
 "./assets/MachineSetup-Dx8nx9fL.js",
 "./assets/MatchOverlay-Og4H4_vX.js",
 "./assets/MaterialSwap-wOs06qxN.js",
 "./assets/MeasureRoom-CxF0XWSD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Co5fCTy4.js",
 "./assets/MoneyViews-0GPDbdcn.js",
 "./assets/NotComplete-Cx2dUBdS.js",
 "./assets/OrdersView-De1ialnS.js",
 "./assets/PartPicture-CLuzHPtb.js",
 "./assets/PatternDialog-Q27zhHv6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-sS3DKzoV.js",
 "./assets/PurchasePanel-Dby8FBNf.js",
 "./assets/QuoteDialog-CCpDKZEP.js",
 "./assets/ReportDialog-BGez7Mar.js",
 "./assets/RevisionsPanel-D7qD2wUY.js",
 "./assets/Room3D-BAA-OaAm.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Dq5Y6NS1.js",
 "./assets/RoomPlan-BV_aGRXe.js",
 "./assets/RunSheets-Bbc2P0dT.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DWYKePCM.js",
 "./assets/SetUpCnc-AkCwFkUr.js",
 "./assets/ShapeCard-BVUBUMHN.js",
 "./assets/ShapeMark-BSWPO9q_.js",
 "./assets/ShopDrawingsDialog-YB1dTQOS.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CQVStYVc.js",
 "./assets/ShortcutSheet-CmThwLMv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dx2HlZPf.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DBoBKERC.js",
 "./assets/TallDoorsDialog-hKPPS_aH.js",
 "./assets/WallEditor-60pJ6QSt.js",
 "./assets/WallElevation-CFIPLbw_.js",
 "./assets/WeekView-DfPaCaNI.js",
 "./assets/WhatYouMake-jQr44k3n.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-m9Uk34ks.js",
 "./assets/assistant-Dzdxtz_b.js",
 "./assets/backupRun-CPiFzGOl.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BSkwBHOA.js",
 "./assets/bought-cabinets-D5LnQ-KT.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CEhoVN5D.js",
 "./assets/change-order-BB0sKFZS.js",
 "./assets/changelog-Bh9ZxDwV.js",
 "./assets/cnc-D1KuPkjE.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-mRQpOcfS.js",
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
 "./assets/drawnStockNow-aWsJcN-P.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BPZXCYxF.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-ByFRGgqF.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-NRqZ8yyj.js",
 "./assets/host-oc4wo5xo.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CdTOldtL.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-DBDPfTcq.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BekR0WZh.js",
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
 "./assets/node.browser-D9o4IUbl.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-fp1w5Xq-.js",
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
 "./assets/plugin-D3bFsREt.js",
 "./assets/plugins-DaL4y0uD.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B1A9jebE.js",
 "./assets/price-book-CjtPvxFM.js",
 "./assets/priceBookStore-DMmTg1cj.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DuOkKfES.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Czzsu_lv.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-B26nH8fm.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-Ca2-PWIx.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-C8AGtFPD.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cq2AfkjK.js",
 "./assets/syncRun-BvfwBjej.js",
 "./assets/syncStatus-VbXVAgll.js",
 "./assets/template-Ch7pZ09I.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BSWJ0ST9.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B9G3yNiS.js",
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
