// CabinetCAD 0.7.376: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.376-9dbdbeef";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dkf4E1Tw.js",
 "./assets/AccessoryPicker-D9xVMkvH.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bkaz45zk.js",
 "./assets/ArrangeTools-C433c2_W.js",
 "./assets/AssistantPanel-BjUXLT8n.js",
 "./assets/BackupPlace-B11Ss0yo.js",
 "./assets/BallparkDialog-DPi7eZoZ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CA8aFeBD.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Z-3sBhZk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-86cwdqVW.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CcQietO6.js",
 "./assets/CabinetDrawing-yQumTKiz.js",
 "./assets/CabinetParts-Du_TwFuI.js",
 "./assets/CadImport-gYQIJruQ.js",
 "./assets/CarveDialog-C3Jnn9-k.js",
 "./assets/CheatSheet-C147MCuP.js",
 "./assets/CncPanel-TYW72Wnj.js",
 "./assets/CncQuoteDialog-CJvJoV_m.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BeDinFH7.js",
 "./assets/CommandBox-yaw8l3tB.js",
 "./assets/CommunityPanel-oijAgybs.js",
 "./assets/CutListView-B4H1iP_x.js",
 "./assets/CutViewer-BLnnYkUj.js",
 "./assets/DrawerBoxPage-WrXmXwRK.js",
 "./assets/DrawingSet-_jw9WRj-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-EYSgA9P6.js",
 "./assets/FeatureMenu-t6LjyKX7.js",
 "./assets/FitDialog-bapfZkiG.js",
 "./assets/FixtureCard-BNDMO6-K.js",
 "./assets/FridgePanelDialog-DtA9ikeT.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BiWD0tYt.js",
 "./assets/HoodPage-CcQrJwcp.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DviAyGld.js",
 "./assets/InteriorEditor-T4MbmyzG.js",
 "./assets/IslandBack-3rBPydvv.js",
 "./assets/JobDetailsBox-BJF97KbI.js",
 "./assets/LabelSheets-BpKZdT-d.js",
 "./assets/MachineSetup-CDMe7y82.js",
 "./assets/MatchOverlay-B49CF3QM.js",
 "./assets/MaterialSwap-DwRme_7j.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-WXhJKIMH.js",
 "./assets/Model3D-DqckxusJ.js",
 "./assets/MoneyViews-DyQKph6Q.js",
 "./assets/NotComplete-C_Dv452B.js",
 "./assets/OrdersView-qj8sYslS.js",
 "./assets/PartPicture-B9bAcELr.js",
 "./assets/PatternDialog-CmU-zKEa.js",
 "./assets/Photos-5IWSx0qa.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Dp03oerH.js",
 "./assets/QuoteDialog-CLlJHHTL.js",
 "./assets/ReportDialog-BMGqSZqF.js",
 "./assets/RevisionsPanel-Cr8MFP_j.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CWAsR46S.js",
 "./assets/RoomPanel-D_-LKJYY.js",
 "./assets/RoomPlan-C8rIYGD4.js",
 "./assets/RunSheets-BuilmEXQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CPNitKnB.js",
 "./assets/SetUpCnc-B8wfK0iC.js",
 "./assets/ShapeCard-DJX0lhgq.js",
 "./assets/ShapeMark-4xR9tX-Y.js",
 "./assets/ShopDrawingsDialog-D-tAUC0y.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BjwsD-jb.js",
 "./assets/ShortcutSheet-BCCXx6FC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DrwbsmMf.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-TFWpszvR.js",
 "./assets/TallDoorsDialog-Hl5kGWzu.js",
 "./assets/WallEditor-DVbSTyQT.js",
 "./assets/WallElevation-CJVYT7L_.js",
 "./assets/WeekView-BhSLpMNS.js",
 "./assets/WhatYouMake-Dm8gU_fE.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DqDeRpoF.js",
 "./assets/assistant-BIwcjOKs.js",
 "./assets/backupRun-q-WZFIbn.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CLn3n3xm.js",
 "./assets/bought-cabinets-g5UrKePR.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BZoTBkuO.js",
 "./assets/change-order-DZkxPTPI.js",
 "./assets/changelog-qV1KrXO1.js",
 "./assets/cnc-cLZe_1lq.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-Doi6V_j1.js",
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
 "./assets/drawnStockNow-DyaNnEbr.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CORgi5Rr.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CoNqehcc.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-BqAOpham.js",
 "./assets/host-DA_9SC-z.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CWEBkNIm.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-FvISDIaS.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-sWO7AYn0.js",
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
 "./assets/node.browser-C0TNO2mm.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-9tH0Cfyb.js",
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
 "./assets/plugin-DR8eE_oB.js",
 "./assets/plugins-ezEzl4dA.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BPyFLXWn.js",
 "./assets/price-book-4puGfH3s.js",
 "./assets/priceBookStore-BQ7ciZQi.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B1DpU_8S.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DyDvOgoW.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-dUz6Ega1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-BdZkT3ze.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-DhbzIXXG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BCzBMzcU.js",
 "./assets/syncRun-CXJocyat.js",
 "./assets/syncStatus-CcYtiGpE.js",
 "./assets/template-F866tIe3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C8UChhzm.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-rCTcafSy.js",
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
