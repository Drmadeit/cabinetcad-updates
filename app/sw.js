// CabinetCAD 0.7.318: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.318-c2150fd7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DA8AvIaH.js",
 "./assets/AccessoryPicker-BaATC1FN.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-M6P27D69.js",
 "./assets/ArrangeTools--3EQqUeE.js",
 "./assets/AssistantPanel-BKRLUlkK.js",
 "./assets/BackupPlace-DtRlBDP2.js",
 "./assets/BallparkDialog-DbDdZS4n.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DzHUk4fo.js",
 "./assets/BuildSheets-9i2n9Q6a.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DJ6kF-8J.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DxE_i2WG.js",
 "./assets/CabinetDrawing-CK2waj8I.js",
 "./assets/CabinetParts-LgUMOMxB.js",
 "./assets/CadImport-BiyjVjPQ.js",
 "./assets/CarveDialog-CE6Be7Hk.js",
 "./assets/CheatSheet-CUg6Mc_s.js",
 "./assets/CncPanel-BchvvPwX.js",
 "./assets/CncQuoteDialog-07-04Thd.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CxxrffWf.js",
 "./assets/CommandBox-OUAT15kz.js",
 "./assets/CommunityPanel-emUy-pQz.js",
 "./assets/CutListView-5pZPp0Wz.js",
 "./assets/CutViewer-z0rz5tKH.js",
 "./assets/DrawerBoxPage-BsBzEAUt.js",
 "./assets/DrawingSet-DnYrRrYy.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CiMlJuoO.js",
 "./assets/FeatureMenu-fU8735Vz.js",
 "./assets/FitDialog-MWnDFNtL.js",
 "./assets/FixtureCard-DBhEfava.js",
 "./assets/FridgePanelDialog-CKVkD-kC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BoTuA_GB.js",
 "./assets/HoodPage-DP30lGo6.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-t0JogWOb.js",
 "./assets/InteriorEditor-D2T8_HWp.js",
 "./assets/IslandBack-Cwr9kjuu.js",
 "./assets/JobDetailsBox-Cau1YtaI.js",
 "./assets/LabelSheets-CB8bs-R2.js",
 "./assets/MachineSetup-TesLHPlc.js",
 "./assets/MatchOverlay-CmLYfHer.js",
 "./assets/MaterialSwap-CQyzUsuk.js",
 "./assets/MeasureRoom-DKaXWHXy.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-a9Zi14hH.js",
 "./assets/MoneyViews-h-dSHFeI.js",
 "./assets/NotComplete-BPqIkbpd.js",
 "./assets/OrdersView-66Vq2hRH.js",
 "./assets/PartPicture-B9ntJvtt.js",
 "./assets/PatternDialog-CrSxZ3R6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DcBfcb7O.js",
 "./assets/PurchasePanel-eMMxFoUM.js",
 "./assets/QuoteDialog-K_FbaCNI.js",
 "./assets/ReportDialog-CWCjVZyS.js",
 "./assets/RevisionsPanel-B_7iyOk3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-aiXVq_h7.js",
 "./assets/RoomPanel-HiXGQVmr.js",
 "./assets/RoomPlan-DHUocvOG.js",
 "./assets/RunSheets-BVTCFHvO.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BUKNX4xF.js",
 "./assets/SetUpCnc-CN_c520X.js",
 "./assets/ShapeCard-D1goxK4G.js",
 "./assets/ShapeMark-BFykJLcK.js",
 "./assets/ShopDrawingsDialog-BNmKOshx.js",
 "./assets/ShopFloor-B4djdyKz.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-Dshx9FJP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DEZMXk2H.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-opZLba2c.js",
 "./assets/TallDoorsDialog-DTXqu7k6.js",
 "./assets/WallEditor-BxZUqbsi.js",
 "./assets/WallElevation-CwTVgp7T.js",
 "./assets/WeekView-QIw1Z20e.js",
 "./assets/WhatYouMake-BGLF8XVy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DOdCUsmT.js",
 "./assets/assistant-BmLuRXOM.js",
 "./assets/backupRun-DXkK9uZ_.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-RvRmkxhD.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Du5y7Eqs.js",
 "./assets/change-order-Cmf4ij1p.js",
 "./assets/changelog-yWlITuzf.js",
 "./assets/cnc-BJ8T4OY-.js",
 "./assets/commands-CWUEBDfc.js",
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
 "./assets/drawnStockNow-KDyfptPC.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CuFzrXug.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DKNVmccm.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DJYGHFvB.js",
 "./assets/host-Bxmx7lV4.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-DzqUt5Ay.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-CWzAhtw7.js",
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
 "./assets/node.browser-BMsvoxg1.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-DBOQVzZk.js",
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
 "./assets/plugin-he8Px0As.js",
 "./assets/plugins-B5657xCp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bd48AL9Y.js",
 "./assets/price-book-CnQkb7TZ.js",
 "./assets/priceBookStore-QMAwBPzL.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BVUiYaN0.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DeD3Jt2j.js",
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
 "./assets/sheets-D43NUevI.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-q4djmvks.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DthNkEKG.js",
 "./assets/syncRun-V1yQb9zj.js",
 "./assets/syncStatus-CBTsZdbR.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-0riE6skE.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-pxQjkI8e.js",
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
