// CabinetCAD 0.7.297: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.297-8b51c416";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DX4Iqz7T.js",
 "./assets/AccessoryPicker-Brl0P-zY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DUAYbD05.js",
 "./assets/ArrangeTools-Cd9b9B_A.js",
 "./assets/AssistantPanel-CDUO9cdy.js",
 "./assets/BackupPlace-BeTjhg6F.js",
 "./assets/BallparkDialog-EqcLtPdH.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D9l7VerE.js",
 "./assets/BuildSheets-8CmSjvld.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-EV46Ky2l.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DC5EUMoL.js",
 "./assets/CabinetDrawing-7zQqqz4W.js",
 "./assets/CabinetParts-a5bJEi9C.js",
 "./assets/CadImport-CJPvwnZG.js",
 "./assets/CarveDialog-BQZQ8791.js",
 "./assets/CheatSheet-B1VIVE6i.js",
 "./assets/CncPanel-CaQqSqeD.js",
 "./assets/CncQuoteDialog-Dx74AQv9.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D-9tq2m5.js",
 "./assets/CommandBox-Bceg39SL.js",
 "./assets/CommunityPanel-B5qxAfLQ.js",
 "./assets/CutListView-CEMGF-1R.js",
 "./assets/CutViewer-Dg3kolaW.js",
 "./assets/DrawerBoxPage-DXg0Ou63.js",
 "./assets/DrawingSet-B90C05Cp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bopg4gcO.js",
 "./assets/FeatureMenu-CGC535ed.js",
 "./assets/FitDialog-CdpnV-Qb.js",
 "./assets/FixtureCard-Difv8nwY.js",
 "./assets/FridgePanelDialog-DxEDTEyk.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CtwiBxJA.js",
 "./assets/HoodPage-Dj_JMCqa.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DQHIfW74.js",
 "./assets/InteriorEditor-C3-_4XoO.js",
 "./assets/IslandBack-TEv8DGS4.js",
 "./assets/JobDetailsBox-CxF6zJ6R.js",
 "./assets/LabelSheets-DRqP8mws.js",
 "./assets/MachineSetup-BRcsB9iG.js",
 "./assets/MatchOverlay-CQsu4-n6.js",
 "./assets/MaterialSwap-ESLesvGO.js",
 "./assets/MeasureRoom-JJ5XLrGW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DKANk2zW.js",
 "./assets/MoneyViews-BjdsZwnQ.js",
 "./assets/NotComplete-Ci_-wphz.js",
 "./assets/OrdersView-M7oNRJBt.js",
 "./assets/PartPicture-si8KQKcK.js",
 "./assets/PatternDialog-DwcNTh8x.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-T5TAwrBc.js",
 "./assets/PurchasePanel-C0J4sDin.js",
 "./assets/QuoteDialog-DT6lTUXg.js",
 "./assets/ReportDialog-BZVRxTV3.js",
 "./assets/RevisionsPanel-L9MdeftM.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BzHPd8V5.js",
 "./assets/RoomPanel-W-7OtKpm.js",
 "./assets/RoomPlan-BM-I5TUr.js",
 "./assets/RunSheets-C-WzZwJN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-U8UriyLW.js",
 "./assets/SetUpCnc-FR2iOqkh.js",
 "./assets/ShapeCard-DkJdbd_q.js",
 "./assets/ShapeMark-DUGolTFf.js",
 "./assets/ShopDrawingsDialog-CI0wNyvr.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CduwVkwx.js",
 "./assets/ShortcutSheet-yi5Gay1-.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-kVWdMw3U.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-QrN4GaI-.js",
 "./assets/TallDoorsDialog-BY3Zuu-q.js",
 "./assets/WallEditor-I9BVrYQ4.js",
 "./assets/WallElevation-BbTNruF6.js",
 "./assets/WeekView-CnBrnKIU.js",
 "./assets/WhatYouMake-Dy2zoPmK.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-5PNgCmPs.js",
 "./assets/back-side-_VCrxssm.js",
 "./assets/backupRun-BDG_OsKo.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-sbEa2Bw4.js",
 "./assets/change-order-H1AQTWsl.js",
 "./assets/changelog-BdcAldeQ.js",
 "./assets/cnc-cXWKIWr_.js",
 "./assets/commands-D2Zkgegp.js",
 "./assets/commands-DdONDArt.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Due0WwHv.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-fIMCc5-s.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DL40gbUR.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CiTRKHp-.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DrXGcSbE.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/index-uT_6AUws.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-K7_yaQuf.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CMcAw_iX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-tpeDp4x5.js",
 "./assets/model-CIeWSJop.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DqT0WlNF.js",
 "./assets/outlinesOut-B0Q7QaeE.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-9b_jCP4Y.js",
 "./assets/photos-dtz06JbE.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BGHUE8mL.js",
 "./assets/plugins-BECecZPd.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Z4wnDLmM.js",
 "./assets/price-book-Btj5pU2Y.js",
 "./assets/priceBookStore-ClQRqbCw.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BvYF4XZV.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BYGxwStA.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Br6LWtt7.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bt5IRbZI.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BUhCu4Fl.js",
 "./assets/sketchExport-CAZxdpoZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-KkwCsJYo.js",
 "./assets/syncRun-BIJUYuHu.js",
 "./assets/syncStatus-Bwb33vsu.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DJdTTg9K.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C3q1bmfc.js",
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
