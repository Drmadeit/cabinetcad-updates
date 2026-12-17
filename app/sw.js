// CabinetCAD 0.7.251: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.251-cb354c33";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D1Rcfnjq.js",
 "./assets/AccessoryPicker-BRlLoIOp.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DwlaUURb.js",
 "./assets/ArrangeTools-CH4xBH6c.js",
 "./assets/AssistantPanel-DqzVqp2A.js",
 "./assets/BackupPlace-BGcMTS2_.js",
 "./assets/BallparkDialog-CpdDyjTq.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CVoNNeTB.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DEhE1y4M.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D4jKzZ0c.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BfkZuWed.js",
 "./assets/CabinetDrawing-CLvW_GHp.js",
 "./assets/CabinetParts-_nRjUPhb.js",
 "./assets/CadImport-DQ2EJUjw.js",
 "./assets/CarveDialog-Ct6-bEzt.js",
 "./assets/CheatSheet-M453KZhG.js",
 "./assets/CncPanel-BAn_3ITS.js",
 "./assets/CncQuoteDialog-jmNHKL8R.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Dz3Bpi-R.js",
 "./assets/CommandBox-BelwmIyK.js",
 "./assets/CommunityPanel-V5Pa_irG.js",
 "./assets/CutListView-JZ8QATZu.js",
 "./assets/CutViewer-Cz-MzI-5.js",
 "./assets/DrawerBoxPage-Boumhk9T.js",
 "./assets/DrawingSet-DIc9iwks.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DF-t0sFL.js",
 "./assets/FeatureMenu-BIO7OF4W.js",
 "./assets/FitDialog-A1Ny0KRA.js",
 "./assets/FixtureCard-DADMatTS.js",
 "./assets/FridgePanelDialog-atklgNIH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-ZwSrzXU2.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CtzctbWf.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-B-AkVkgU.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-4ZR3QtPS.js",
 "./assets/JobDetailsBox-C8DYBgDD.js",
 "./assets/LabelSheets-lueH8TQa.js",
 "./assets/MachineSetup-qBm40c8E.js",
 "./assets/MatchOverlay-CdXYwpUV.js",
 "./assets/MaterialSwap-Bg-csRhc.js",
 "./assets/MeasureRoom-CD9LEBok.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DCGOw8c5.js",
 "./assets/MoneyViews-CXasHFLh.js",
 "./assets/NotComplete-vUUYctJg.js",
 "./assets/OrdersView-CFN5VegS.js",
 "./assets/PartPicture-DcXHeGs1.js",
 "./assets/PatternDialog-lQN0BHLH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dt5I2a8S.js",
 "./assets/PurchasePanel-B_n8oqiR.js",
 "./assets/QuoteDialog-Dk9QMTCk.js",
 "./assets/ReportDialog-DM-w5EQF.js",
 "./assets/RevisionsPanel-Dgg2aKAE.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-uUd_xpm6.js",
 "./assets/RoomPanel-C7zTC0I3.js",
 "./assets/RoomPlan-CPta-glS.js",
 "./assets/RunSheets-Baq6Lwnq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ByyapCLZ.js",
 "./assets/SetUpCnc-eurQZAPW.js",
 "./assets/ShapeCard-CJenPH4c.js",
 "./assets/ShapeMark-DTAXgFXn.js",
 "./assets/ShopDrawingsDialog-bB2wqkJm.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D0lmhEw4.js",
 "./assets/ShortcutSheet-BEFSDMdO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DWQ7j-kF.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BOrTlpYG.js",
 "./assets/TallDoorsDialog-CgLeS2Fz.js",
 "./assets/WallEditor-CLOWoS63.js",
 "./assets/WallElevation-DrIu_BMN.js",
 "./assets/WeekView-Dp0uknsN.js",
 "./assets/WhatYouMake-B4AzNOH_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CigZsj96.js",
 "./assets/backupRun-fLCccp73.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BlG9o24N.js",
 "./assets/change-order-vIqOCEhL.js",
 "./assets/changelog-00ziu2xe.js",
 "./assets/cnc-CqlXK3mU.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CKq3tt0r.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DpxA-5oW.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-B646Rqml.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-CXVBIpTv.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DcclPQUu.js",
 "./assets/outlinesOut-DqAQpYyI.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-D1ThDWN4.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C4I4WzHO.js",
 "./assets/price-book-DowoQVto.js",
 "./assets/priceBookStore-anLXYsOz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CyxOpQdd.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-0wmcNL8l.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-d9KCgzbq.js",
 "./assets/syncRun-D4NafhkF.js",
 "./assets/syncStatus-Bo-74MvQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-kQmNEMV7.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DlAYgnGx.js",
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
