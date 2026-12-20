// CabinetCAD 0.7.304: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.304-557ecbea";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BlI39iF1.js",
 "./assets/AccessoryPicker-DGVDTAWz.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-QEIUQ3ac.js",
 "./assets/ArrangeTools-vENyzifF.js",
 "./assets/AssistantPanel-DS-FKF3x.js",
 "./assets/BackupPlace-BH45-DRw.js",
 "./assets/BallparkDialog-DLtBfubD.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Ci3XXKJK.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D3wxQuLQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BrC-wX1y.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Bx6eOyW1.js",
 "./assets/CabinetDrawing-CEBsRyMz.js",
 "./assets/CabinetParts-DoQDf4IX.js",
 "./assets/CadImport-BKYeTvuW.js",
 "./assets/CarveDialog-BbsGYHRO.js",
 "./assets/CheatSheet-D5592e5A.js",
 "./assets/CncPanel-CQXPYDkP.js",
 "./assets/CncQuoteDialog-BLE7nAiq.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-LB6FMaej.js",
 "./assets/CommandBox-ByU403xO.js",
 "./assets/CommunityPanel-sypb1wYN.js",
 "./assets/CutListView-CoPb0eaU.js",
 "./assets/CutViewer-BnlgDMYh.js",
 "./assets/DrawerBoxPage-BGfkA4Td.js",
 "./assets/DrawingSet-Csze-QOm.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CM2L-VsF.js",
 "./assets/FeatureMenu-EzKvShgi.js",
 "./assets/FitDialog-BQXtVaFp.js",
 "./assets/FixtureCard-6AJStCDh.js",
 "./assets/FridgePanelDialog-CrZEraHa.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cxg1CnA9.js",
 "./assets/HoodPage-CgDNyrZy.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DoM32jnk.js",
 "./assets/InteriorEditor-CzY331Fr.js",
 "./assets/IslandBack-C5r1NyFd.js",
 "./assets/JobDetailsBox-Cs7xxjI1.js",
 "./assets/LabelSheets-DcoCQCDF.js",
 "./assets/MachineSetup-DoyeP4tm.js",
 "./assets/MatchOverlay-COk16YTp.js",
 "./assets/MaterialSwap-B5E4JPMF.js",
 "./assets/MeasureRoom-BPNMVWah.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ChXAWnaj.js",
 "./assets/MoneyViews-DwU6D682.js",
 "./assets/NotComplete-DOb46IMQ.js",
 "./assets/OrdersView-BfGzmHK2.js",
 "./assets/PartPicture-Dbm61Xo3.js",
 "./assets/PatternDialog-CXqVlsac.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CyQjgKyu.js",
 "./assets/PurchasePanel-CzZVdFrA.js",
 "./assets/QuoteDialog-Cnsxaepz.js",
 "./assets/ReportDialog-C2_mRj3P.js",
 "./assets/RevisionsPanel-DqV6H0rQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bh6_RXRQ.js",
 "./assets/RoomPanel-CVA4EfRo.js",
 "./assets/RoomPlan-BSaOHDpE.js",
 "./assets/RunSheets-DFpN6vCj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-MDbbzl7e.js",
 "./assets/SetUpCnc-DbBLOIuE.js",
 "./assets/ShapeCard-D4_0P_tL.js",
 "./assets/ShapeMark-D-cLy-Z4.js",
 "./assets/ShopDrawingsDialog-Dz5V1fuS.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BgkLUUH_.js",
 "./assets/ShortcutSheet-Df9acX0R.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Pdj8YKDY.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-4qtzPADD.js",
 "./assets/TallDoorsDialog-PrWjfMJp.js",
 "./assets/WallEditor-DBmooGjY.js",
 "./assets/WallElevation-C_CbOrze.js",
 "./assets/WeekView-DsZwDpL4.js",
 "./assets/WhatYouMake-qbjh8Nlu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D7g3LKa8.js",
 "./assets/back-side--QJUDEeB.js",
 "./assets/backupRun-C9_UJZqY.js",
 "./assets/bad-spots-BYX8Sk7N.js",
 "./assets/bought-cabinets-DLYCiwRV.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B1s-XUzY.js",
 "./assets/change-order-D2UanaO-.js",
 "./assets/changelog-DFeyZqS8.js",
 "./assets/cnc-BTqeolNb.js",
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
 "./assets/drawnStockNow-AxhIpcJr.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DxFR5vNt.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CblzAIZ5.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-B6IZoW-U.js",
 "./assets/index-BUuKHA51.js",
 "./assets/index-CPcJwnZS.css",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DYm9l1gO.js",
 "./assets/outlinesOut-mGw5ZfO9.js",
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
 "./assets/plugins-CqO9T27j.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DR_QS9Ry.js",
 "./assets/price-book-bB4XU3Mq.js",
 "./assets/priceBookStore-DaFNhcUi.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CJkll9iS.js",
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
 "./assets/sketchExport-CeTY-wef.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B3atSM-I.js",
 "./assets/syncRun-BeMhXeIU.js",
 "./assets/syncStatus-CvtZa4V1.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CTweARWN.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D5xV5XDX.js",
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
