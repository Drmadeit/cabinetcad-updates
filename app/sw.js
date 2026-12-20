// CabinetCAD 0.7.312: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.312-7a0fe91d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BqRycT6W.js",
 "./assets/AccessoryPicker-C_HRzvYh.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DfkDGCIy.js",
 "./assets/ArrangeTools-LIwI_8-b.js",
 "./assets/AssistantPanel-DkwywiNL.js",
 "./assets/BackupPlace-Bmpd07dc.js",
 "./assets/BallparkDialog-u3u6BzMZ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DKF4Bd0E.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BEpgtKZp.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-WoCVv3pI.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DUlG1zkc.js",
 "./assets/CabinetDrawing-D0MhHwYx.js",
 "./assets/CabinetParts--sVBwKn5.js",
 "./assets/CadImport-B8yKi2A2.js",
 "./assets/CarveDialog-2UXyhv8i.js",
 "./assets/CheatSheet-CfFLBXDm.js",
 "./assets/CncPanel-DH-IuTi9.js",
 "./assets/CncQuoteDialog-CjRkx_hJ.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CJxJj3j_.js",
 "./assets/CommandBox-8FdZ2TqV.js",
 "./assets/CommunityPanel-C_6DAQws.js",
 "./assets/CutListView-CH_YESRz.js",
 "./assets/CutViewer-DdEQVi8F.js",
 "./assets/DrawerBoxPage-DINFAxf2.js",
 "./assets/DrawingSet-CdnIy-iO.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Di1VBBYY.js",
 "./assets/FeatureMenu-CanUp5S7.js",
 "./assets/FitDialog-BTmSQzhK.js",
 "./assets/FixtureCard-D4A_5IOP.js",
 "./assets/FridgePanelDialog-HnyqV3bQ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BtwEhRX4.js",
 "./assets/HoodPage-Dh-73Vum.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D_J3lksW.js",
 "./assets/InteriorEditor-WHPm9bbL.js",
 "./assets/IslandBack-CofcfaYb.js",
 "./assets/JobDetailsBox-CHAeKU6k.js",
 "./assets/LabelSheets-BpfH4mwy.js",
 "./assets/MachineSetup-CJyZp02x.js",
 "./assets/MatchOverlay-p_vpsO8r.js",
 "./assets/MaterialSwap-Cmg2Q8m0.js",
 "./assets/MeasureRoom-BjeQqgnJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Br7IWxWk.js",
 "./assets/MoneyViews-B1ra3w94.js",
 "./assets/NotComplete-RblzsmaH.js",
 "./assets/OrdersView-PlAptkJb.js",
 "./assets/PartPicture-BnY9wkGT.js",
 "./assets/PatternDialog-DNOm3b0y.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C6fwpsPN.js",
 "./assets/PurchasePanel-B14Qiw1b.js",
 "./assets/QuoteDialog-CrqAJujr.js",
 "./assets/ReportDialog-BprxExX2.js",
 "./assets/RevisionsPanel-uMdicZJN.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CwUSyP5f.js",
 "./assets/RoomPanel-Y5JIeVih.js",
 "./assets/RoomPlan-kaK07oxZ.js",
 "./assets/RunSheets-2jUpVr-0.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ZNXsAPzN.js",
 "./assets/SetUpCnc-C0-ct05X.js",
 "./assets/ShapeCard-BMYclqiz.js",
 "./assets/ShapeMark-CVI5kpOe.js",
 "./assets/ShopDrawingsDialog-BmRISC7R.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BL86SPE_.js",
 "./assets/ShortcutSheet-C6np-qDk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-VgAPrw_F.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DwQiILqE.js",
 "./assets/TallDoorsDialog-Be_wtRfs.js",
 "./assets/WallEditor-CHIRq5gQ.js",
 "./assets/WallElevation-BQx-FoDI.js",
 "./assets/WeekView-DnEJsiZD.js",
 "./assets/WhatYouMake-DgdVdiyH.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BaMWfO8H.js",
 "./assets/backupRun-COfYfL-9.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BAYO6UuH.js",
 "./assets/change-order-Bcb8bch2.js",
 "./assets/changelog-DvSasRlH.js",
 "./assets/cnc-CZFh7po-.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-DbDLVxZh.js",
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
 "./assets/drawnStockNow-C4p9ZUNQ.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BOus7qBw.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DtR_pUJM.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cb8Ext9F.js",
 "./assets/host-DgpZBV9-.js",
 "./assets/index-BfNLwXg7.js",
 "./assets/index-H7FC4xlj.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-CXzd2FQW.js",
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
 "./assets/node.browser-CFnHoma8.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-jEMeUXed.js",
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
 "./assets/plugins-BP3AgFki.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D6LcGpqW.js",
 "./assets/price-book-BG651dVs.js",
 "./assets/priceBookStore-Cu1_XIug.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BDCJeoJv.js",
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
 "./assets/sheets-5ASjcvZe.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-DgARFBIo.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B11tlpuf.js",
 "./assets/syncRun-6zSR_H_e.js",
 "./assets/syncStatus-DD71PuBh.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-D_1jGkWS.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DuZ4ObYq.js",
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
