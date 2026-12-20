// CabinetCAD 0.7.293: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.293-995bc6c4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BsR4-N5y.js",
 "./assets/AccessoryPicker-9nMfHHRn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DCgckjOS.js",
 "./assets/ArrangeTools-CHeeC0TI.js",
 "./assets/AssistantPanel-BstIKMMN.js",
 "./assets/BackupPlace-DW_hvtRA.js",
 "./assets/BallparkDialog-DDgyFxAK.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CftDj0-n.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C8f0Ss4y.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage--UAZgz53.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D5nKX7UU.js",
 "./assets/CabinetDrawing-CfV-gaQI.js",
 "./assets/CabinetParts-IMPC6gQr.js",
 "./assets/CadImport-B_rbn34o.js",
 "./assets/CarveDialog-CWJNg7LK.js",
 "./assets/CheatSheet-SWXn1RAh.js",
 "./assets/CncPanel-DSy_t50B.js",
 "./assets/CncQuoteDialog-1vq6KfGv.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Dv4J2MPI.js",
 "./assets/CommandBox-BNqXRL-h.js",
 "./assets/CommunityPanel-B7vLZVP4.js",
 "./assets/CutListView-9-OQ9gZB.js",
 "./assets/CutViewer-BoMpf-DN.js",
 "./assets/DrawerBoxPage-DtbO4ML5.js",
 "./assets/DrawingSet-CyG045DD.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C0ueHjCc.js",
 "./assets/FeatureMenu-CaWPbGz0.js",
 "./assets/FitDialog-CkYwGhTT.js",
 "./assets/FixtureCard-Bd3gSSpQ.js",
 "./assets/FridgePanelDialog-DMk8YmK0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cy-zRA9R.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-ghWa52to.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D72-nWeN.js",
 "./assets/InteriorEditor-VIdB2eaE.js",
 "./assets/JobDetailsBox-BfQULDrI.js",
 "./assets/LabelSheets-Dxxp3SaI.js",
 "./assets/MachineSetup-Dz2LnQuY.js",
 "./assets/MatchOverlay-rwDms0bG.js",
 "./assets/MaterialSwap-CpOkNp1W.js",
 "./assets/MeasureRoom-Cikx1zVO.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DVipwHE6.js",
 "./assets/MoneyViews-DM1zVhPO.js",
 "./assets/NotComplete-BnkH5lUS.js",
 "./assets/OrdersView-DJ-wFyZw.js",
 "./assets/PartPicture-DkJwdsTq.js",
 "./assets/PatternDialog-BLBk8RoE.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BFz_5TF1.js",
 "./assets/PurchasePanel-C4QSsoWh.js",
 "./assets/QuoteDialog-CmbyZ3R2.js",
 "./assets/ReportDialog-BNvfsmPD.js",
 "./assets/RevisionsPanel-CqDA0Zmj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BXRxUtnH.js",
 "./assets/RoomPanel-7d53gXDH.js",
 "./assets/RoomPlan-BpKkHFTL.js",
 "./assets/RunSheets-BvGCSBgW.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C08e2Dqk.js",
 "./assets/SetUpCnc-DCKq7eL4.js",
 "./assets/ShapeCard-orHqDbcl.js",
 "./assets/ShapeMark-DFK7PH4a.js",
 "./assets/ShopDrawingsDialog-CQqI_XFT.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CG9MpsnV.js",
 "./assets/ShortcutSheet-IJ_HMRAA.js",
 "./assets/SignOffDialog-BaGpgo9d.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Ct3FH1ps.js",
 "./assets/TallDoorsDialog-stS38jL-.js",
 "./assets/WallEditor-DQbveGp8.js",
 "./assets/WallElevation-C53mmffy.js",
 "./assets/WeekView-Btu6nptZ.js",
 "./assets/WhatYouMake-DY1p1VlB.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BppuDq3d.js",
 "./assets/backupRun-s4lTJSs3.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DR41ENGd.js",
 "./assets/change-order-uoXVFlcA.js",
 "./assets/changelog-BSTZDfEE.js",
 "./assets/cnc-4TOVCzem.js",
 "./assets/commands-BI3P2G4y.js",
 "./assets/commands-D2Zkgegp.js",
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
 "./assets/drawnStockNow-y_wNecei.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B0y1FoFL.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-KT0-Hybw.js",
 "./assets/index-Cu8N3Lv2.css",
 "./assets/index-GQwzna73.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Co_84x_Z.js",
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
 "./assets/node.browser-BGgV3cWe.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D-dhu4NU.js",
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
 "./assets/plugins-OCaMRewY.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CE3rkn5m.js",
 "./assets/price-book-D5Z38bL1.js",
 "./assets/priceBookStore-BkjLk_35.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DAqrbvZV.js",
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
 "./assets/sketchExport-BN4skU5E.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-T1RksxLf.js",
 "./assets/syncRun-DJ_ildcE.js",
 "./assets/syncStatus-BZObLP9u.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BHqXuCIF.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DaWXyN3F.js",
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
