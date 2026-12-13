// CabinetCAD 0.7.183: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.183-fe531310";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C1uLjm0V.js",
 "./assets/AccessoryPicker-C-EMMeo5.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-9Hz5clkN.js",
 "./assets/ArrangeTools-CUjXysHV.js",
 "./assets/AssistantPanel-CgpRq08b.js",
 "./assets/BackupPlace-xwjbM-A8.js",
 "./assets/BallparkDialog-B65AuxqC.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BiZn_LLm.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-SpDydf-l.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DFHZN3fk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D9a6lcps.js",
 "./assets/CabinetDrawing-DkohRZFh.js",
 "./assets/CabinetParts-B10X2zaG.js",
 "./assets/CadImport-DgYrdksq.js",
 "./assets/CarveDialog-BssMxTEb.js",
 "./assets/CheatSheet-DpM_v_8Z.js",
 "./assets/CncPanel-ClziuaR4.js",
 "./assets/CncQuoteDialog-BAASgHU8.js",
 "./assets/CncZonePage-7xE2UVy1.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-zLPs-uQ4.js",
 "./assets/CommunityPanel-BCZvo9n6.js",
 "./assets/CutListView-BInOREqY.js",
 "./assets/CutViewer-D_Z6M5jk.js",
 "./assets/DrawerBoxPage-B2GAlNzk.js",
 "./assets/DrawingSet-1hGUw2w_.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DY6xXdtl.js",
 "./assets/FeatureMenu-B6lBvZU6.js",
 "./assets/FitDialog-ywdutxY3.js",
 "./assets/FixtureCard-D6MQ7mrX.js",
 "./assets/FridgePanelDialog-Djk3nVfO.js",
 "./assets/HardwarePicker-4JcldOww.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-Btb-NHKe.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CBcF0hzu.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Ce8xeDhx.js",
 "./assets/JobDetailsBox-5FNjCGdF.js",
 "./assets/LabelSheets-BCSRN_02.js",
 "./assets/MachineSetup-D8BV885x.js",
 "./assets/MatchOverlay-CodneRwb.js",
 "./assets/MaterialSwap-C6-bKfp2.js",
 "./assets/MeasureRoom-Bm-t5flY.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BXPFnaaG.js",
 "./assets/MoneyViews-CQTVOibw.js",
 "./assets/NotComplete-BaiAMsbn.js",
 "./assets/OrdersView-DKNVPQF1.js",
 "./assets/PartPicture-G178HDg0.js",
 "./assets/PatternDialog-Dr0KcuqI.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BzpQnW4r.js",
 "./assets/PurchasePanel-BNhOm86_.js",
 "./assets/QuoteDialog-DbRZxH24.js",
 "./assets/ReportDialog-GbWeLoNZ.js",
 "./assets/RevisionsPanel-wm_Aj6P9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DqoQ6ubl.js",
 "./assets/RoomPanel-AtQ2l24Q.js",
 "./assets/RoomPlan-CIsF8rYF.js",
 "./assets/RunSheets-Bk4TGNAV.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-XjZbtjxz.js",
 "./assets/SetUpCnc-gnIZe52r.js",
 "./assets/ShapeCard-CeiNTtw7.js",
 "./assets/ShapeMark-KBV-Xcpa.js",
 "./assets/ShopDrawingsDialog-DJrhWkUZ.js",
 "./assets/ShopFloor-CD-GfeX1.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-YIrZNZ7L.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Ckk8diFh.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BdBQjdm0.js",
 "./assets/TallDoorsDialog-C5-T7x0p.js",
 "./assets/WallEditor-BbN_n8V-.js",
 "./assets/WallElevation-CyuVWxm0.js",
 "./assets/WeekView-WDEOoI3a.js",
 "./assets/WhatYouMake-DUDKk-_b.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BZWROaHy.js",
 "./assets/backupRun-BOKLWwrb.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CP99bhEh.js",
 "./assets/change-order-DrwTGMnV.js",
 "./assets/changelog-C1Q673wm.js",
 "./assets/cnc-Cces27P-.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CKgCKH6b.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CvTTdYl_.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CcNVzZL-.js",
 "./assets/index-2JfRK1eI.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-B0TDJpNX.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Cfxy-avM.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-D5PSc9EY.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D38UZSZd.js",
 "./assets/price-book-BfZfk7ag.js",
 "./assets/priceBookStore-jf3ogs2l.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BnzGwQYA.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-DtNP316J.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BLgDqkO9.js",
 "./assets/syncRun-DV3t-Pij.js",
 "./assets/syncStatus-Dgzi805I.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BdYCEQyi.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CFoEP9bi.js",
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
