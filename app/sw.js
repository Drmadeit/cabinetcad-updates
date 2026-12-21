// CabinetCAD 0.7.328: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.328-d6537380";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Db3ARuOM.js",
 "./assets/AccessoryPicker-BsZ29lgS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BUnPJn-Q.js",
 "./assets/ArrangeTools-CICd_mkW.js",
 "./assets/AssistantPanel-DiRrNB6V.js",
 "./assets/BackupPlace-i0cjKkeA.js",
 "./assets/BallparkDialog-BOmFfXjU.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D0puvR1-.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DJwc1xEU.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C779o-r4.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BIH5NOLw.js",
 "./assets/CabinetDrawing-DzA27YAw.js",
 "./assets/CabinetParts-BgsV693T.js",
 "./assets/CadImport-BnIFNGxF.js",
 "./assets/CarveDialog-BXip0ll4.js",
 "./assets/CheatSheet-Dr8I5ajx.js",
 "./assets/CncPanel-BBN4VJ5S.js",
 "./assets/CncQuoteDialog-CXbvCcK3.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BKjYVtRD.js",
 "./assets/CommandBox-BuZxnCVS.js",
 "./assets/CommunityPanel-CqMvmD4x.js",
 "./assets/CutListView-C6B5kKM8.js",
 "./assets/CutViewer-Dg5JljIy.js",
 "./assets/DrawerBoxPage-B21rB4N6.js",
 "./assets/DrawingSet-Cp1TOjD9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CG8Eg6pq.js",
 "./assets/FeatureMenu-B4--D0Sy.js",
 "./assets/FitDialog-CQLTcEjT.js",
 "./assets/FixtureCard-DRkHbwNw.js",
 "./assets/FridgePanelDialog-D6YbSJ7R.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D99fPk1w.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-kuYRmDRA.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BY5heGYp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CIvsA4xA.js",
 "./assets/IslandBack-D7UUNoIA.js",
 "./assets/JobDetailsBox-To4J7gOG.js",
 "./assets/LabelSheets-BI4I2qBE.js",
 "./assets/MachineSetup-CfGJJ6Ql.js",
 "./assets/MatchOverlay-D9Jphysx.js",
 "./assets/MaterialSwap-CLubpn05.js",
 "./assets/MeasureRoom-DTeRRqDo.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DwpJ1w85.js",
 "./assets/MoneyViews-BI634sfn.js",
 "./assets/NotComplete-BU0lok2T.js",
 "./assets/OrdersView-CLwjBMlX.js",
 "./assets/PartPicture-CIU1pkF3.js",
 "./assets/PatternDialog-BNh4NeCH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dzn7NpQi.js",
 "./assets/PurchasePanel-BpdldGme.js",
 "./assets/QuoteDialog-C7Rv_CKV.js",
 "./assets/ReportDialog-D2CASEkW.js",
 "./assets/RevisionsPanel-Bts_R5kX.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CKJuHPSQ.js",
 "./assets/RoomPanel-B2_Opotp.js",
 "./assets/RoomPlan-BEZsACOK.js",
 "./assets/RunSheets-D9H76v7F.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-RNDlcIFb.js",
 "./assets/SetUpCnc-C-q0TCHe.js",
 "./assets/ShapeCard-CnXM5tL3.js",
 "./assets/ShapeMark-CqtaR8Qu.js",
 "./assets/ShopDrawingsDialog-ZCyX7xHg.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BREO2V_A.js",
 "./assets/ShortcutSheet-DLfXcu-X.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-LEcB4-SL.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DaKC9utP.js",
 "./assets/TallDoorsDialog-C76BDBHg.js",
 "./assets/WallEditor-CA6Ch3pt.js",
 "./assets/WallElevation-Bu1TA_kN.js",
 "./assets/WeekView-Cgi1kFS8.js",
 "./assets/WhatYouMake-BAhkxi24.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-NqjvGZJi.js",
 "./assets/assistant-4P9eSJnx.js",
 "./assets/backupRun-BIMel16j.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BCE_CfGo.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BuadPKGs.js",
 "./assets/change-order-CYQx6rYl.js",
 "./assets/changelog-CqCyp7Fn.js",
 "./assets/cnc-Ds-DA48M.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-nPrVgfOt.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BLppaiC0.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-XpuXMVVo.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DzvwOYmG.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DbHhiC7N.js",
 "./assets/host-C5DDvLMH.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-L6m1N07i.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-CBXokAsy.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-uGvC_UUT.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-f5KU_AoY.js",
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
 "./assets/plugin-BNhtmDnJ.js",
 "./assets/plugins-CSDLDPZ-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-5KC-Amnr.js",
 "./assets/price-book-DQ45rSDz.js",
 "./assets/priceBookStore-CSBoz99B.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B5ij5mM-.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Blz_j3ez.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-fX_YhwK3.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-CvxXtK6A.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CEa0wNIt.js",
 "./assets/syncRun-_X231F-2.js",
 "./assets/syncStatus-BktCioVa.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BZ0lGT3R.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CYGx5dwj.js",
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
