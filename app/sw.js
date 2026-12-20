// CabinetCAD 0.7.301: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.301-4581fd1b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C-IyCRVc.js",
 "./assets/AccessoryPicker-BYeLZdWi.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B1P-2HcA.js",
 "./assets/ArrangeTools-BLHtPKRa.js",
 "./assets/AssistantPanel-DPl_BUv7.js",
 "./assets/BackupPlace-CDuiZQ72.js",
 "./assets/BallparkDialog-rI2246n_.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-KvskCNev.js",
 "./assets/BuildSheets-7M2P3SZv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-SkaqAsVT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ZfUa9O0N.js",
 "./assets/CabinetDrawing-0KnXQ5wr.js",
 "./assets/CabinetParts-DMgRYt02.js",
 "./assets/CadImport-Dy8jI5z0.js",
 "./assets/CarveDialog-D1VQZ8gO.js",
 "./assets/CheatSheet-WtPPOGc0.js",
 "./assets/CncPanel-BdWBVJDV.js",
 "./assets/CncQuoteDialog-B9OGQY1Y.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BJEtzvpC.js",
 "./assets/CommandBox-Twuq5mkf.js",
 "./assets/CommunityPanel-LlfCkyWB.js",
 "./assets/CutListView-Dqp8pT8p.js",
 "./assets/CutViewer-D7THQu6w.js",
 "./assets/DrawerBoxPage-D0_wtXfQ.js",
 "./assets/DrawingSet-BaYsTyeQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CbF3va7h.js",
 "./assets/FeatureMenu-DHRA1Oqz.js",
 "./assets/FitDialog-BqEtdztv.js",
 "./assets/FixtureCard-ma2VbGT_.js",
 "./assets/FridgePanelDialog-z8BhpykK.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-eFbBgs5G.js",
 "./assets/HoodPage-CVJHtMJc.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C6B89LrI.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BrP8YVHx.js",
 "./assets/IslandBack-CSLz_ZBv.js",
 "./assets/JobDetailsBox-BPqIp9yv.js",
 "./assets/LabelSheets-CpubgJif.js",
 "./assets/MachineSetup-DdIq48LJ.js",
 "./assets/MatchOverlay-C_D8_bq3.js",
 "./assets/MaterialSwap-BtDWrwCr.js",
 "./assets/MeasureRoom-BzUTuguJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BagQwW2W.js",
 "./assets/MoneyViews-DF817GQH.js",
 "./assets/NotComplete-C3eWjBeo.js",
 "./assets/OrdersView-lIwP0Bt5.js",
 "./assets/PartPicture-BTSRxLOz.js",
 "./assets/PatternDialog-hoxhxyUG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DY8iGNGE.js",
 "./assets/PurchasePanel-B2HKYBhy.js",
 "./assets/QuoteDialog-_46Zdlt9.js",
 "./assets/ReportDialog-CSeRaiFP.js",
 "./assets/RevisionsPanel-B4I-pEXZ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-x5FoveeQ.js",
 "./assets/RoomPanel-Bla0UGns.js",
 "./assets/RoomPlan-dstOQ7cX.js",
 "./assets/RunSheets-DRHzwp12.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bu2261SV.js",
 "./assets/SetUpCnc-B1Taw0fU.js",
 "./assets/ShapeCard-CxncZ8Hu.js",
 "./assets/ShapeMark-CObnCnG3.js",
 "./assets/ShopDrawingsDialog-CBX0UIbr.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Dqjmjzrm.js",
 "./assets/ShortcutSheet-Djc2q6gO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cqy3d7uo.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BERoQaUx.js",
 "./assets/TallDoorsDialog-Oe5AOUNp.js",
 "./assets/WallEditor-BBUtw57X.js",
 "./assets/WallElevation-DtBI2661.js",
 "./assets/WeekView-DJyIyDMS.js",
 "./assets/WhatYouMake-BS6z-Ypy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DjUMvwSM.js",
 "./assets/back-side--QJUDEeB.js",
 "./assets/backupRun-CfCE_kiW.js",
 "./assets/bad-spots-BYX8Sk7N.js",
 "./assets/bought-cabinets-DLYCiwRV.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-e2wehfTC.js",
 "./assets/change-order-837xSLgi.js",
 "./assets/changelog-BZ2c8egI.js",
 "./assets/cnc-CaWv2yka.js",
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
 "./assets/drawnStockNow-DG7eShjP.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CxWrifMW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C8JoZ24q.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BK7V9Hvz.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/index-i2doJV6L.js",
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
 "./assets/node.browser-WaXobx9m.js",
 "./assets/outlinesOut-BXtfXIiS.js",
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
 "./assets/plugins-CGTIOB_W.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-TqzFRGjF.js",
 "./assets/price-book-Bf3bLqkx.js",
 "./assets/priceBookStore-C982mmNW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-XdUmV0_b.js",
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
 "./assets/sketchExport-DXQH0JwT.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dm27xZ8A.js",
 "./assets/syncRun-DF9xZ_jj.js",
 "./assets/syncStatus-DhqsWEAv.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DxIUbja9.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CUvnFs6X.js",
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
