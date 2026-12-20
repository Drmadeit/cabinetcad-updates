// CabinetCAD 0.7.309: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.309-47807ced";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BaxvU3CG.js",
 "./assets/AccessoryPicker-DbWWcvuO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DlKLWnoy.js",
 "./assets/ArrangeTools-DKdI6hNJ.js",
 "./assets/AssistantPanel-DJP5J8pT.js",
 "./assets/BackupPlace-D95QU5Fz.js",
 "./assets/BallparkDialog-CW4Zz9yI.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dmdm6EO0.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DtUkHMXH.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-mO5Ui3Hj.js",
 "./assets/BuiltInDialog-CkUGFYag.js",
 "./assets/CabinetDrawing-DxsHoJaO.js",
 "./assets/CabinetParts-D77meU6K.js",
 "./assets/CadImport-OPv3aqEh.js",
 "./assets/CarveDialog-UJSmaMW_.js",
 "./assets/CheatSheet-Csvfhotl.js",
 "./assets/CncPanel-BzDFZjGB.js",
 "./assets/CncQuoteDialog-OX2Uc_Fx.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BSBKefr7.js",
 "./assets/CommandBox-DxUOkGTz.js",
 "./assets/CommunityPanel-CDhG-lNH.js",
 "./assets/CutListView-BuURGm4q.js",
 "./assets/CutViewer-DEpUSY6V.js",
 "./assets/DrawerBoxPage-Bh0WWZvp.js",
 "./assets/DrawingSet-DCwgYJzh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-60FCtyAQ.js",
 "./assets/FeatureMenu-CyQpoqlB.js",
 "./assets/FitDialog-B3imIwm9.js",
 "./assets/FixtureCard-WiAxrKY4.js",
 "./assets/FridgePanelDialog-Bj2ASsZq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DhuGfsAG.js",
 "./assets/HoodPage-C7YWopYB.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DqdRmELx.js",
 "./assets/InteriorEditor-BF-sVsBV.js",
 "./assets/IslandBack-WGhbkdyw.js",
 "./assets/JobDetailsBox-BtDYNYJG.js",
 "./assets/LabelSheets-C67vot31.js",
 "./assets/MachineSetup-CYHV2k9s.js",
 "./assets/MatchOverlay-AQil0hWi.js",
 "./assets/MaterialSwap-CP-CvtPW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-XNjPsz_H.js",
 "./assets/Model3D-DYcxwYkI.js",
 "./assets/MoneyViews-DflcqNH2.js",
 "./assets/NotComplete-CudRjMO8.js",
 "./assets/OrdersView-BCj9Czmm.js",
 "./assets/PartPicture-WNMLQ7GL.js",
 "./assets/PatternDialog-D8iwCpdH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DX4pr4uA.js",
 "./assets/PurchasePanel-CvgAnyaA.js",
 "./assets/QuoteDialog-DGNXLeGT.js",
 "./assets/ReportDialog-BcUUxjwo.js",
 "./assets/RevisionsPanel-CwkH6vx9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-U8FFdWYe.js",
 "./assets/RoomPanel-CIIXQ6T8.js",
 "./assets/RoomPlan-DE-MA7zW.js",
 "./assets/RunSheets-6GRKGj3u.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cxy3P4lx.js",
 "./assets/SetUpCnc-CP7f6nYA.js",
 "./assets/ShapeCard-DQk9JSEU.js",
 "./assets/ShapeMark-WE2M2Xhw.js",
 "./assets/ShopDrawingsDialog-DZplL7T1.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cpqa9wkT.js",
 "./assets/ShortcutSheet-DcaPp5aF.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C9TqY3cF.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B-sL5v5W.js",
 "./assets/TallDoorsDialog-BV2t5wj7.js",
 "./assets/WallEditor-bR0EKRBY.js",
 "./assets/WallElevation-DksPWL_F.js",
 "./assets/WeekView-Rif9xaIQ.js",
 "./assets/WhatYouMake-C5AyzMqz.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BEkag_C6.js",
 "./assets/backupRun-D1ppMAgh.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CE9qJIiA.js",
 "./assets/change-order-YT2xp_2W.js",
 "./assets/changelog-BMewbvaY.js",
 "./assets/cnc-Df2MwvG9.js",
 "./assets/commands-CCkBAFZ2.js",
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
 "./assets/drawnStockNow-C3l2XzVW.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DhrAJfLQ.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DbGnUkzp.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DVRTjyiw.js",
 "./assets/host-CvPZlo4a.js",
 "./assets/index-CqbihXmD.js",
 "./assets/index-H7FC4xlj.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-UW7DzkyZ.js",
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
 "./assets/node.browser-BW7020Gx.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-D-nNFTvK.js",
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
 "./assets/plugins-BZarpByz.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-FWbsTQfN.js",
 "./assets/price-book-CIafEBHX.js",
 "./assets/priceBookStore-C272Q0b4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D4BCoQdK.js",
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
 "./assets/sheets-DfVn-yfB.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-B6Bwb6Ja.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CtBnX48C.js",
 "./assets/syncRun-CQEoRCiw.js",
 "./assets/syncStatus-CoQ0oVhN.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CKFQyrXR.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Cfq64GWc.js",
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
