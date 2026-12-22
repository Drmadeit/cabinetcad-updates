// CabinetCAD 0.7.350: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.350-6cdf65c8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CqIbcDwP.js",
 "./assets/AccessoryPicker-CrzxzWBP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B8xGS9g6.js",
 "./assets/ArrangeTools-BNIzUZMR.js",
 "./assets/AssistantPanel-H9fwhTci.js",
 "./assets/BackupPlace-CwxR19Gv.js",
 "./assets/BallparkDialog-dgfQZ9_y.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DAwefXMg.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-yutgSggb.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CfZVOr_Q.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DpM7ncmJ.js",
 "./assets/CabinetDrawing-pLtWlWpX.js",
 "./assets/CabinetParts-C9R7L9mj.js",
 "./assets/CadImport-CmNW12yQ.js",
 "./assets/CarveDialog-B_tye3eo.js",
 "./assets/CheatSheet-BDTTLt2X.js",
 "./assets/CncPanel-CiQ3tdz6.js",
 "./assets/CncQuoteDialog-i_XAd9zb.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CljGHhfa.js",
 "./assets/CommandBox-BIDYZAef.js",
 "./assets/CommunityPanel-oW-PxjEQ.js",
 "./assets/CutListView-D0JQHmNx.js",
 "./assets/CutViewer-DR0ruHqJ.js",
 "./assets/DrawerBoxPage-CCP2sLtk.js",
 "./assets/DrawingSet--vNRiMsc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CMhQhJNc.js",
 "./assets/FeatureMenu-Cgm0dcL9.js",
 "./assets/FitDialog-DJ6HsCu5.js",
 "./assets/FixtureCard-CfWGcafh.js",
 "./assets/FridgePanelDialog-CmTJh3OV.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CvUWE3vd.js",
 "./assets/HoodPage-CxXfNi1w.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-BZZ_Bn5G.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-lUJE3a0E.js",
 "./assets/IslandBack-B52YY3PU.js",
 "./assets/JobDetailsBox-V4t2UjEJ.js",
 "./assets/LabelSheets-T0vBS1lM.js",
 "./assets/MachineSetup-DEV9uJyE.js",
 "./assets/MatchOverlay-BGdntc7R.js",
 "./assets/MaterialSwap-B-U3R9Dj.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-m5k6DsAU.js",
 "./assets/Model3D-BRTVQlI0.js",
 "./assets/MoneyViews-DJ5dDE0l.js",
 "./assets/NotComplete-BHCQHh9C.js",
 "./assets/OrdersView-C2yon56S.js",
 "./assets/PartPicture-GYoixYvo.js",
 "./assets/PatternDialog-C4JHCQcQ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-ClZqgV67.js",
 "./assets/PurchasePanel-LxsotD5M.js",
 "./assets/QuoteDialog-n2awdQGD.js",
 "./assets/ReportDialog-CdPIRzUI.js",
 "./assets/RevisionsPanel-dapIW33d.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CcJ5926N.js",
 "./assets/RoomPanel-1j-KlopS.js",
 "./assets/RoomPlan-BbUPFYf_.js",
 "./assets/RunSheets-Hf1JoQHh.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DUeoLIzH.js",
 "./assets/SetUpCnc-CidjS6GO.js",
 "./assets/ShapeCard-DVsktReF.js",
 "./assets/ShapeMark-C7JyL3fX.js",
 "./assets/ShopDrawingsDialog-CMDvH-c_.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-nhDVu-AJ.js",
 "./assets/ShortcutSheet-DxhsQ13F.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CAModJH7.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-JQdAbCuc.js",
 "./assets/TallDoorsDialog-Cu2cucIC.js",
 "./assets/WallEditor-D4YLwRPX.js",
 "./assets/WallElevation-DRx-ox1-.js",
 "./assets/WeekView-D7JHLSpZ.js",
 "./assets/WhatYouMake-RMBCSGi-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BZMoQMbS.js",
 "./assets/assistant-B542sY1S.js",
 "./assets/backupRun-ZasRnlMH.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CA-C11qT.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-egWybZum.js",
 "./assets/change-order-ClFfpple.js",
 "./assets/changelog-M2BlG6z7.js",
 "./assets/cnc-IQfqoc_T.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-DxUlPMcs.js",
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
 "./assets/drawnStockNow-CWLWZkcK.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CyAvcn4e.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BnjadpUB.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-Vji3qeJn.js",
 "./assets/host-DToR0gs0.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-KVw73LY6.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-ClUOqzZF.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ce1f-l7r.js",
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
 "./assets/node.browser-YrvxtRzD.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-XSbAhBYW.js",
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
 "./assets/plugin-BH_XIePr.js",
 "./assets/plugins-ClGfeiXq.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-UBa06CZM.js",
 "./assets/price-book-Cy7YvWS5.js",
 "./assets/priceBookStore-D3mtrSHn.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DjZm4Dqh.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DVvxyq1n.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-F8Yc5aOP.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-UPJ4POo7.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BuZYtMan.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-1B0Rr7EG.js",
 "./assets/syncRun-JOYdy7-j.js",
 "./assets/syncStatus-CVo0UEMg.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-B-xJKBpL.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BfiuQ1Jh.js",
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
