// CabinetCAD 0.7.325: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.325-0b04973a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CzKpAVck.js",
 "./assets/AccessoryPicker-5fuxY3NE.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CTEw1q1Y.js",
 "./assets/ArrangeTools-Czy_ybrb.js",
 "./assets/AssistantPanel-BIDe0Vmq.js",
 "./assets/BackupPlace-C4HDFVY3.js",
 "./assets/BallparkDialog-IpRZ4I7D.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C6Jc_Oro.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-iOVVZJYL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DYNhyXWF.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CpGBlRPE.js",
 "./assets/CabinetDrawing-D7bUoyZd.js",
 "./assets/CabinetParts-CKfKrQqg.js",
 "./assets/CadImport-ZGQ87csS.js",
 "./assets/CarveDialog-DBhe5TSh.js",
 "./assets/CheatSheet-2el4zqKi.js",
 "./assets/CncPanel-DBIvKrnC.js",
 "./assets/CncQuoteDialog-Dg271S84.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CP0UnfJa.js",
 "./assets/CommandBox-CNK5WF25.js",
 "./assets/CommunityPanel-CnRStko3.js",
 "./assets/CutListView-CDzGUIJ_.js",
 "./assets/CutViewer-CF9iuZaA.js",
 "./assets/DrawerBoxPage-Dm-Av7ZU.js",
 "./assets/DrawingSet-CU_lTCmW.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-UVoy_7L2.js",
 "./assets/FeatureMenu-8xBqmli3.js",
 "./assets/FitDialog-DUt0SILv.js",
 "./assets/FixtureCard-Bji6I2D9.js",
 "./assets/FridgePanelDialog-BUN631ti.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C1cXdBid.js",
 "./assets/HoodPage-DjzqCJJF.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-NBau5ZAm.js",
 "./assets/InteriorEditor-Xk9WEsgv.js",
 "./assets/IslandBack-K3DUei0C.js",
 "./assets/JobDetailsBox-D2e-ariA.js",
 "./assets/LabelSheets-Ccfg2hmF.js",
 "./assets/MachineSetup-BN6PJp5a.js",
 "./assets/MatchOverlay-C9x_oJJ4.js",
 "./assets/MaterialSwap-DPz340GG.js",
 "./assets/MeasureRoom-BjIYsLWS.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-XbLhMYcL.js",
 "./assets/MoneyViews-BPZu7jP9.js",
 "./assets/NotComplete-BTV0ZctO.js",
 "./assets/OrdersView-DB4JdNMc.js",
 "./assets/PartPicture-B2Qk-oaa.js",
 "./assets/PatternDialog-B-qvvf0X.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BlYRn_yO.js",
 "./assets/PurchasePanel-e96NMkch.js",
 "./assets/QuoteDialog-7eNOTvjc.js",
 "./assets/ReportDialog-ChbZgERw.js",
 "./assets/RevisionsPanel-BzbsMJDa.js",
 "./assets/Room3D-BB6Yr7g0.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-C1Q-NVbQ.js",
 "./assets/RoomPlan-CuYYq_90.js",
 "./assets/RunSheets-QgNdkiRj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-O-JqehZr.js",
 "./assets/SetUpCnc-Dq9GQGji.js",
 "./assets/ShapeCard-EG_eRdvK.js",
 "./assets/ShapeMark-C4ggKPpe.js",
 "./assets/ShopDrawingsDialog-D6S9vR7u.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CcXM1kL2.js",
 "./assets/ShortcutSheet-C5jUfeCn.js",
 "./assets/SignOffDialog-BFKnhubx.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cvi5BSxb.js",
 "./assets/TallDoorsDialog-CdiD4Dnn.js",
 "./assets/WallEditor-COISWx0M.js",
 "./assets/WallElevation-CHzIGWCg.js",
 "./assets/WeekView-DcnYldg1.js",
 "./assets/WhatYouMake-Br45Wt-X.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CxlvfahY.js",
 "./assets/assistant-zmgeY5Ao.js",
 "./assets/backupRun-CVI69TVH.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DiaB5L1c.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CxOzuLTY.js",
 "./assets/change-order-ByZnStXO.js",
 "./assets/changelog-CWECZ-Io.js",
 "./assets/cnc-BzM5ghTm.js",
 "./assets/commands-C9tBZzc3.js",
 "./assets/commands-D2NAO5YS.js",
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
 "./assets/drawnStockNow-DmTzEaCl.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DMuViZE4.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-t7dwPL7O.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-p-oymI-O.js",
 "./assets/host-DSx8c9kY.js",
 "./assets/index-CSW1W3_b.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-DLyL2vyr.js",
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
 "./assets/node.browser-DuYUtrPm.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-Dy1P72Jz.js",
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
 "./assets/plugin-CH4MHzoE.js",
 "./assets/plugins-DXWj2dFL.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B1LB7Qap.js",
 "./assets/price-book-CmKNnlWF.js",
 "./assets/priceBookStore-0sJuv-pa.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DN3uqqGb.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CecP9eaj.js",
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
 "./assets/sheets-BkbfnE4D.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-Cp914KgI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-ruFJJFDk.js",
 "./assets/syncRun-Crbfmo3U.js",
 "./assets/syncStatus-Ds42bx7X.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-vovU1m31.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CMi7AAXJ.js",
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
