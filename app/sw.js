// CabinetCAD 0.7.299: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.299-7e80c2f2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-_1DEKH0S.js",
 "./assets/AccessoryPicker-DUwE_scj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D_Mez667.js",
 "./assets/ArrangeTools-BJgEwpVJ.js",
 "./assets/AssistantPanel-Cra7RSJN.js",
 "./assets/BackupPlace-BAadRlN5.js",
 "./assets/BallparkDialog-waO-kRXW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DQkAUMol.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-W0hq5C6d.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DkiZ-WHA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D80yq5xt.js",
 "./assets/CabinetDrawing-B_vr4Re9.js",
 "./assets/CabinetParts-CGF4D5Hh.js",
 "./assets/CadImport-CUB88Uv7.js",
 "./assets/CarveDialog-CtFz47Dg.js",
 "./assets/CheatSheet-ExMrKS9u.js",
 "./assets/CncPanel-BvLPAZA6.js",
 "./assets/CncQuoteDialog-DkI4g6tA.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BJiuEiSK.js",
 "./assets/CommandBox-DVbs2jCz.js",
 "./assets/CommunityPanel-DqtdwT2s.js",
 "./assets/CutListView-CV3CrHvv.js",
 "./assets/CutViewer-Cx4iZEMt.js",
 "./assets/DrawerBoxPage-D7ch5M1T.js",
 "./assets/DrawingSet-BUWgUFVX.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DIJtrIWG.js",
 "./assets/FeatureMenu-DEVCRIbZ.js",
 "./assets/FitDialog--gzT0wo_.js",
 "./assets/FixtureCard-BPj_Qod0.js",
 "./assets/FridgePanelDialog-CfpP2Dz4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-GohrzpkV.js",
 "./assets/HoodPage-Cvq5Tjqq.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C0SVIUZn.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BqYZPxJL.js",
 "./assets/IslandBack-CT_9vzue.js",
 "./assets/JobDetailsBox-vikVchn1.js",
 "./assets/LabelSheets-BFE3UvT5.js",
 "./assets/MachineSetup-DDFdsDy2.js",
 "./assets/MatchOverlay-EZQp5RaV.js",
 "./assets/MaterialSwap-aIL9MbnO.js",
 "./assets/MeasureRoom-BFvxsLBa.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DPsw2Uc9.js",
 "./assets/MoneyViews-Dshijh85.js",
 "./assets/NotComplete-DWhqwYmJ.js",
 "./assets/OrdersView-CGkAT9sz.js",
 "./assets/PartPicture-CY4Q1yBO.js",
 "./assets/PatternDialog-Bmn-q4td.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BD_uEePB.js",
 "./assets/PurchasePanel-CFcjQv0q.js",
 "./assets/QuoteDialog-BmcLRzd9.js",
 "./assets/ReportDialog-DWam93qW.js",
 "./assets/RevisionsPanel-CxoGwS3v.js",
 "./assets/Room3D-0OUSaXmx.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-rYc_4HdY.js",
 "./assets/RoomPlan-X-K62GZ2.js",
 "./assets/RunSheets-Dqm4Nzt7.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CCbwXYD7.js",
 "./assets/SetUpCnc-tGLkdGCn.js",
 "./assets/ShapeCard-CZk5HmlW.js",
 "./assets/ShapeMark-DumPSrod.js",
 "./assets/ShopDrawingsDialog-BaK2jDao.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CwFQWpF-.js",
 "./assets/ShortcutSheet-rv0xvTj8.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C_JjK9fl.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DdIjN7dU.js",
 "./assets/TallDoorsDialog-GOZXaheS.js",
 "./assets/WallEditor-Cr5CHFzS.js",
 "./assets/WallElevation-BA5Qj98g.js",
 "./assets/WeekView-CxDXFlaF.js",
 "./assets/WhatYouMake-DUf-kHxN.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-OTTBB35-.js",
 "./assets/back-side-_VCrxssm.js",
 "./assets/backupRun-DOFfaOm8.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/bought-cabinets-CN0nj3mp.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C0MlWDXV.js",
 "./assets/change-order-CLA-WWDE.js",
 "./assets/changelog-BWuWqics.js",
 "./assets/cnc-CJTHUKoH.js",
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
 "./assets/drawnStockNow-CC0IcL8I.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CG7SwCR-.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dp0RKGFf.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Ct-G0Ra6.js",
 "./assets/index-DQ3-vGz3.js",
 "./assets/index-DjYnn4Ld.css",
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
 "./assets/node.browser-DRty6Z_P.js",
 "./assets/outlinesOut-Cup_9kkr.js",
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
 "./assets/plugins-DK6vRA3T.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-KHpXVG4q.js",
 "./assets/price-book-BOj2MOfl.js",
 "./assets/priceBookStore-CcMp4cF0.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B0-HejaL.js",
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
 "./assets/sketchExport-BaEBpl7b.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DPma-Cr7.js",
 "./assets/syncRun-DzMeE3Oy.js",
 "./assets/syncStatus-DbTHqnsE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BmT4fKZa.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DE66lkk2.js",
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
