// CabinetCAD 0.7.305: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.305-94e20390";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DiSxSyB2.js",
 "./assets/AccessoryPicker-CZuUfKjG.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BZk3SyOH.js",
 "./assets/ArrangeTools-DgbWJM4n.js",
 "./assets/AssistantPanel-Cr4P0S-C.js",
 "./assets/BackupPlace-DZCptze3.js",
 "./assets/BallparkDialog-CuLYeYFV.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CUQfwbyQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B8YaiKi9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DOIhGqd7.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D69pvu42.js",
 "./assets/CabinetDrawing-_ZRuJeRb.js",
 "./assets/CabinetParts-BjhFOkFp.js",
 "./assets/CadImport-Bci5KUDP.js",
 "./assets/CarveDialog-hZIjA7OI.js",
 "./assets/CheatSheet-C_WG5wCQ.js",
 "./assets/CncPanel-DygrbGdq.js",
 "./assets/CncQuoteDialog-FuHx7c5A.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DD2YT2SI.js",
 "./assets/CommandBox-DSFgM3lk.js",
 "./assets/CommunityPanel-CCbuya8x.js",
 "./assets/CutListView-Buv8f53A.js",
 "./assets/CutViewer-BdG-oP3z.js",
 "./assets/DrawerBoxPage-B1XWBa8K.js",
 "./assets/DrawingSet-B_3t2g_P.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BxyyiuLR.js",
 "./assets/FeatureMenu-C_vnkW31.js",
 "./assets/FitDialog-0ma4hEkV.js",
 "./assets/FixtureCard-1UmfZWan.js",
 "./assets/FridgePanelDialog-BuuwmRtb.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DXDFAugY.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-y00sXj27.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CNl-M81e.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-hBoCEr5w.js",
 "./assets/IslandBack-B6Y-IprF.js",
 "./assets/JobDetailsBox-BeA9uk6J.js",
 "./assets/LabelSheets-BRMC0GhH.js",
 "./assets/MachineSetup-C9zuo2eP.js",
 "./assets/MatchOverlay-CSgPf152.js",
 "./assets/MaterialSwap-CwvWKmWd.js",
 "./assets/MeasureRoom--ffiJWoU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cq0CNvx6.js",
 "./assets/MoneyViews-Bqolg36z.js",
 "./assets/NotComplete-DShRhzoj.js",
 "./assets/OrdersView-YAUJqflg.js",
 "./assets/PartPicture-j-1NQ2sn.js",
 "./assets/PatternDialog-CDmYQGbC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-W3cPh144.js",
 "./assets/PurchasePanel-C4r6NgUd.js",
 "./assets/QuoteDialog-CbBtvSL6.js",
 "./assets/ReportDialog-BCs_m9bW.js",
 "./assets/RevisionsPanel-Cg70GPNU.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CCfLEG1T.js",
 "./assets/RoomPanel-D2lCJszB.js",
 "./assets/RoomPlan-DOMYJCNF.js",
 "./assets/RunSheets-CtXoAnqC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DwYjBdZg.js",
 "./assets/SetUpCnc-qVOhHbLy.js",
 "./assets/ShapeCard-_emD_0jF.js",
 "./assets/ShapeMark-DcjOzsMs.js",
 "./assets/ShopDrawingsDialog-DG95V6Qm.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CIAQcXW2.js",
 "./assets/ShortcutSheet-D9R9ZeiW.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-r3BSrCXq.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-JazzaLdT.js",
 "./assets/TallDoorsDialog-l4A78CWT.js",
 "./assets/WallEditor-BzRQZDdK.js",
 "./assets/WallElevation-CebnpfiG.js",
 "./assets/WeekView-CQ-rc8ZT.js",
 "./assets/WhatYouMake-BJwjVzYe.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Z9mOrSXO.js",
 "./assets/backupRun-DxNUTaH5.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BkETDcIL.js",
 "./assets/change-order-CATVRrhz.js",
 "./assets/changelog-CsaMcrSm.js",
 "./assets/cnc-vVGoia4L.js",
 "./assets/commands-CeO9Yn1T.js",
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
 "./assets/drawnStockNow-I4YwOPtA.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-S6lPcyS5.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Diu7crOp.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-2pPqn_fr.js",
 "./assets/host-SQQVgz79.js",
 "./assets/index-CPcJwnZS.css",
 "./assets/index-RlugPmJx.js",
 "./assets/interior-BxcngLm3.js",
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
 "./assets/node.browser-CRBgSbfD.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-ZDd-p2TF.js",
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
 "./assets/plugins-5jfRuMzf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DtzImqov.js",
 "./assets/price-book-D5OkFFYJ.js",
 "./assets/priceBookStore-CJA24ygl.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D1fkZXlL.js",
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
 "./assets/sheets-DJZAG2ik.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-D6i34aRJ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CLArLhLU.js",
 "./assets/syncRun-DbxdyvSy.js",
 "./assets/syncStatus-Dlo0smk4.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-ZywocTQ9.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-AU-awgmj.js",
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
