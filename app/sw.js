// CabinetCAD 0.6.63: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.63-277af946";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-BgYh8Hq2.js",
 "./assets/AssistantPanel-yYDhY5WD.js",
 "./assets/BackupPlace-Dq0f3ogG.js",
 "./assets/BallparkDialog-wnEG4D5X.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BZYWt8Rk.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-SNv6bM1N.js",
 "./assets/BuiltInDialog-FSVdmAZv.js",
 "./assets/CabinetDrawing-S8gMdjM2.js",
 "./assets/CabinetParts-BogvK44A.js",
 "./assets/CadImport-BsaaoDFK.js",
 "./assets/CarveDialog-CicLhRKP.js",
 "./assets/CheatSheet-iRc4mOBf.js",
 "./assets/CncPanel-B9Eor8hr.js",
 "./assets/CommandBox-1HC95qPn.js",
 "./assets/CommunityPanel-Dr3xe5E1.js",
 "./assets/CutListView-BxXzgj9x.js",
 "./assets/CutViewer-BqXlWdxe.js",
 "./assets/DrawingSet-BwFBtA5s.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BW8Rjko_.js",
 "./assets/FeatureMenu-ajS35qP5.js",
 "./assets/FitDialog-bEmgrTmr.js",
 "./assets/FixtureCard-BYu4wEfK.js",
 "./assets/FridgePanelDialog-BdriemHv.js",
 "./assets/HardwarePicker-4YVJgdEt.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-CwVDBhcQ.js",
 "./assets/InstallPacket-BYlpdvnU.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-A8kGkImC.js",
 "./assets/JobDetailsBox-ZeGszAUd.js",
 "./assets/LabelSheets-DEz_VJCK.js",
 "./assets/MachineSetup-BO_bYBOA.js",
 "./assets/MatchOverlay-CXWJYsdJ.js",
 "./assets/MaterialSwap-DSG6o_PJ.js",
 "./assets/MeasureRoom-CfQ-H0hz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-1vOCBrqp.js",
 "./assets/NotComplete-DIuiUH-7.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-DxiJgN-U.js",
 "./assets/PartPicture-DtqG7D-t.js",
 "./assets/PatternDialog-CSuPI6JN.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bknv03d4.js",
 "./assets/PurchasePanel-TrbNzhaJ.js",
 "./assets/QuoteDialog-DfLdGAbn.js",
 "./assets/ReportDialog-DqYc33t_.js",
 "./assets/RevisionsPanel-_BHejJpU.js",
 "./assets/Room3D-Bpmlh90B.js",
 "./assets/RoomPanel-C7JFIdKS.js",
 "./assets/RoomPlan-DRPAPHv_.js",
 "./assets/RunSheets-CfUqsUVC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CJLdFc0l.js",
 "./assets/SetUpCnc-CjfjlMgA.js",
 "./assets/ShapeCard-BEAOBlX6.js",
 "./assets/ShapeMark-oAguPr34.js",
 "./assets/ShopDrawingsDialog-B1B5tKMz.js",
 "./assets/ShopFloor-Bwcm2iLb.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-dsjITKyV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-NoaLJWXF.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-ehsB2IXU.js",
 "./assets/TallDoorsDialog-CpxdmSey.js",
 "./assets/WallEditor-k7xQloz8.js",
 "./assets/WallElevation-DMSlcTpT.js",
 "./assets/WeekView-Dkoqlx8o.js",
 "./assets/WhatYouMake-DreHg0U_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DfG7iojz.js",
 "./assets/backupRun-B7JsIH4H.js",
 "./assets/bad-spots-CkWaqbXs.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-Bbskzc7C.js",
 "./assets/build-sheet-BXaPjj2p.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B05hZI_1.js",
 "./assets/change-order-CB1CPfCV.js",
 "./assets/changelog-HNL1Zjm4.js",
 "./assets/commands-2vksJEIJ.js",
 "./assets/commands-eLmhCRyd.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-BDr37UY1.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BQ2G62Jc.js",
 "./assets/engine-DeThtHDv.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-BEYg6ez4.js",
 "./assets/gaps-D4fXeE58.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-exm_pntB.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/index-DuvdcQDY.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-I_hhVM_P.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-DizDiiom.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bm8Qp0yD.js",
 "./assets/model-DpUnt-pF.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-gTLt8FXG.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-HMU7e7Yn.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-DXTHQ-Fh.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-CYNgH92y.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-B6BtsZbA.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-aK1YmgVh.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-MVLdk0AN.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Bu-Un2vP.js",
 "./assets/shopViews-BLVmmvf8.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CmNzy9pJ.js",
 "./assets/sketchExport-D_lMiRWD.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CqwSVzDR.js",
 "./assets/syncRun-C4H_zv8J.js",
 "./assets/syncStatus-BLAxzMpF.js",
 "./assets/takeoff-BruGF1sD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages--unDDEGn.js",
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
