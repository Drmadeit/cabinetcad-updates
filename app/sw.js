// CabinetCAD 0.7.237: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.237-12e3b192";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BxDesbx6.js",
 "./assets/AccessoryPicker-DC5x5rRr.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-p5hepmMN.js",
 "./assets/ArrangeTools-Dj8sUufm.js",
 "./assets/AssistantPanel-CRByUTUT.js",
 "./assets/BackupPlace-CxoURbkc.js",
 "./assets/BallparkDialog-DOKJyZW0.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DcMHqsBV.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C8WL9LKI.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Krfmu_mv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cbv-e6jg.js",
 "./assets/CabinetDrawing-DPczMWH4.js",
 "./assets/CabinetParts-D28zAOYr.js",
 "./assets/CadImport-CPuJWH2U.js",
 "./assets/CarveDialog-G0WYEkOr.js",
 "./assets/CheatSheet-DXUhXjpJ.js",
 "./assets/CncPanel-vdlDxgnT.js",
 "./assets/CncQuoteDialog-8oMViBtM.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-sp0L8w9p.js",
 "./assets/CommandBox-BubzuqiO.js",
 "./assets/CommunityPanel-BgT4dxBM.js",
 "./assets/CutListView-D2TWssL5.js",
 "./assets/CutViewer-C1bHeZjL.js",
 "./assets/DrawerBoxPage-tWsehJwf.js",
 "./assets/DrawingSet-DFZPkU7k.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D_gxo6gR.js",
 "./assets/FeatureMenu-zpLCGqaO.js",
 "./assets/FitDialog-lgo352Nf.js",
 "./assets/FixtureCard-BonO5grw.js",
 "./assets/FridgePanelDialog-bcKnsh0R.js",
 "./assets/HardwarePicker-B1BeC-OH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CECgnUnu.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BSIInLVO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-gfV0AlqF.js",
 "./assets/JobDetailsBox-DqH4MBbA.js",
 "./assets/LabelSheets-D-0U0g-M.js",
 "./assets/MachineSetup-B24nca0m.js",
 "./assets/MatchOverlay-C2eDAaId.js",
 "./assets/MaterialSwap-C9BIEkVx.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-dqiWxN6O.js",
 "./assets/Model3D-CpXJFr7Z.js",
 "./assets/MoneyViews-CimrxywL.js",
 "./assets/NotComplete-5MpSbAYk.js",
 "./assets/OrdersView-DMVd93l-.js",
 "./assets/PartPicture-D_D_2m2p.js",
 "./assets/PatternDialog-D_tAUWEq.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bg4CqyE3.js",
 "./assets/PurchasePanel-GWaD03QG.js",
 "./assets/QuoteDialog-8xxTdzVC.js",
 "./assets/ReportDialog-BQ3K9aFT.js",
 "./assets/RevisionsPanel-BtRtOd2c.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-l-7N90in.js",
 "./assets/RoomPanel-C7zQ4Zn_.js",
 "./assets/RoomPlan-Bjs5arEw.js",
 "./assets/RunSheets-B4hk1A8o.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-di5kVC_n.js",
 "./assets/SetUpCnc-16Z0HPym.js",
 "./assets/ShapeCard-CA22m4wq.js",
 "./assets/ShapeMark-NtpERx64.js",
 "./assets/ShopDrawingsDialog-CeN3fxll.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ByZlyrhX.js",
 "./assets/ShortcutSheet-CxuZiY7r.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D8rKdbyE.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BDXEANqT.js",
 "./assets/TallDoorsDialog-B6NTGSsw.js",
 "./assets/WallEditor-DvzAFJzB.js",
 "./assets/WallElevation-aUalqjEu.js",
 "./assets/WeekView-BQObKEF4.js",
 "./assets/WhatYouMake-CCmIW-5_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C-qkDeoW.js",
 "./assets/backupRun-D8WrbWBK.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BNahFE6N.js",
 "./assets/change-order-CUs_fLzH.js",
 "./assets/changelog-Bi9BdHyM.js",
 "./assets/cnc-BLiEyNjP.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/commands-vUwzoJrL.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CO_w1kGG.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Drug98_A.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DAELUk27.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-c31tMxNs.js",
 "./assets/index-Bx7he_vt.js",
 "./assets/index-D5EZeMVd.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Dc-ejNr5.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CE3_GNh3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bponan0N.js",
 "./assets/model-HkkueOjt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CoNnapnZ.js",
 "./assets/outlinesOut-9Tpp6z2N.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-B5qh3RPk.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DeT1TO_f.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DzFT8F6S.js",
 "./assets/plugins-BI8pNOpr.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CbUhTcjB.js",
 "./assets/price-book-CRsq6Hol.js",
 "./assets/priceBookStore-Dp5ku9E8.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DvgVSKTO.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CstF-ub8.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Dn2WYSux.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-5kDHV0gY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C6keTSeM.js",
 "./assets/sketchExport-Be_Fj3P_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CAsllYoP.js",
 "./assets/syncRun-BPbiqhMh.js",
 "./assets/syncStatus-BSq1NO10.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B6DdT1cV.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CPXUjs92.js",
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
