// CabinetCAD 0.7.383: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.383-b5a31560";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CSkMZBSw.js",
 "./assets/AccessoryPicker-B1BNkUkF.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D15TNUn-.js",
 "./assets/ArrangeTools-Cl1fRCvD.js",
 "./assets/AssistantPanel-C3qHfNqa.js",
 "./assets/BackupPlace-39bEhQnQ.js",
 "./assets/BallparkDialog-OhivH7Md.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BQaC2H0A.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DYoF9LQT.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BadiDH51.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CqWI7sVt.js",
 "./assets/CabinetDrawing-Bbye1eiU.js",
 "./assets/CabinetParts-CNAr75dh.js",
 "./assets/CadImport-YxM9U6HV.js",
 "./assets/CarveDialog-BOas--Bw.js",
 "./assets/CheatSheet-C5FzabUW.js",
 "./assets/CncPanel-BbPsUjTb.js",
 "./assets/CncQuoteDialog-A_r0U1_j.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BQg2_kBm.js",
 "./assets/CommandBox-CgtMt2xd.js",
 "./assets/CommunityPanel-377VXFBC.js",
 "./assets/CutListView-dv-nfqI2.js",
 "./assets/CutViewer-BqxtJ3GZ.js",
 "./assets/DrawerBoxPage-BxbYSSW3.js",
 "./assets/DrawingSet-B96SqbSD.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dqu8FBff.js",
 "./assets/FeatureMenu-DUawmP9d.js",
 "./assets/FitDialog-egLTA5eS.js",
 "./assets/FixtureCard-D9t5VYsJ.js",
 "./assets/FridgePanelDialog-D8nuTd1s.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cqs9-PWB.js",
 "./assets/HoodPage-BvRUBhMs.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-faX6GQ7I.js",
 "./assets/InteriorEditor-BXxYoZ5n.js",
 "./assets/IslandBack-DIhFMTvQ.js",
 "./assets/JobDetailsBox-nBMGOUfu.js",
 "./assets/LabelSheets-CFhEB4ad.js",
 "./assets/MachineSetup-DV-RkyOt.js",
 "./assets/MatchOverlay-De9CJGqJ.js",
 "./assets/MaterialSwap-DN45rPwj.js",
 "./assets/MeasureRoom-BGkyvvmd.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-oESgftav.js",
 "./assets/MoneyViews-CnRADOe9.js",
 "./assets/NotComplete-DbleazAG.js",
 "./assets/OrdersView-BeNnvOef.js",
 "./assets/PartPicture-BwJOO0Ii.js",
 "./assets/PatternDialog-BiuG8Lph.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-yECMrkyr.js",
 "./assets/PurchasePanel-DiWOGAtd.js",
 "./assets/QuoteDialog-Rz5ihp3T.js",
 "./assets/ReportDialog-DoSy9bGG.js",
 "./assets/RevisionsPanel-Bmhr3AK0.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bo0DhGqh.js",
 "./assets/RoomPanel-DpR1DR2l.js",
 "./assets/RoomPlan-B0L5nZj-.js",
 "./assets/RunSheets-BgoT3mFC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-xGyQKt3n.js",
 "./assets/SetUpCnc-CSoqzBHm.js",
 "./assets/ShapeCard-Cfcxu2ec.js",
 "./assets/ShapeMark-DMT94_IB.js",
 "./assets/ShopDrawingsDialog-BaVeIUTV.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-S0dEw9Il.js",
 "./assets/ShortcutSheet-Dg-93iyp.js",
 "./assets/SignOffDialog-BNQ_gqRm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Bqxpe97M.js",
 "./assets/TallDoorsDialog-B1FmOSf0.js",
 "./assets/WallEditor-CTrchexX.js",
 "./assets/WallElevation-kvJNtW_w.js",
 "./assets/WeekView-CYlcaoOU.js",
 "./assets/WhatYouMake-CnqW5Ez_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-D2EH3j0d.js",
 "./assets/assistant-G931v0Rj.js",
 "./assets/backupRun-Cp0jX6fk.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-D7ZH7R-_.js",
 "./assets/bought-cabinets-aAaDCYvD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Besv0Ael.js",
 "./assets/change-order-MOnQU5h3.js",
 "./assets/changelog-Bi3oKgxs.js",
 "./assets/cnc-CBoA89xz.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-DJNxNYi_.js",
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
 "./assets/drawnStockNow-DRwgsLqZ.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BAo_r_by.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B4QfGDpt.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-BntPvMOn.js",
 "./assets/host-CijOeXbk.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-EHXzZAIa.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-_9uFqSco.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D1hT64WO.js",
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
 "./assets/node.browser-BtMHASrf.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-Dw1ivHTG.js",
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
 "./assets/plugin-DVeB0otA.js",
 "./assets/plugins-Ba4l6r5R.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-1P5uIFtX.js",
 "./assets/price-book-Cf1BxxMl.js",
 "./assets/priceBookStore-DwRWRxpP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-C3J4meDq.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DAPJy1fY.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-BECih32B.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-DdOFKjZa.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BN9qWVSP.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-lorDFBAJ.js",
 "./assets/syncRun-CkXPGPLv.js",
 "./assets/syncStatus-CFhQm6Kf.js",
 "./assets/template-YQ2j5KsT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Bote0K9g.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DtPM3FQX.js",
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
