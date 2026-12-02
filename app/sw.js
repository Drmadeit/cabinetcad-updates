// CabinetCAD 0.7.2: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.2-78611fb9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BHfAwns3.js",
 "./assets/AccessoryPicker-B2EvvPFP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-yWf8Z--K.js",
 "./assets/ArrangeTools-CThwzLOa.js",
 "./assets/AssistantPanel-CYdemMxW.js",
 "./assets/BackupPlace-C-3d7Pte.js",
 "./assets/BallparkDialog-O0BVswBt.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-McEk_1tP.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CC_diRlt.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Da08A1CU.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cpj0_umk.js",
 "./assets/CabinetDrawing-1tvFQxxo.js",
 "./assets/CabinetParts-DPICfaW7.js",
 "./assets/CadImport-DGoFfP1s.js",
 "./assets/CarveDialog-Cw292OEd.js",
 "./assets/CheatSheet-BG0F4cN4.js",
 "./assets/CncPanel-BBjNqjbU.js",
 "./assets/CncQuoteDialog-CF7n74bv.js",
 "./assets/CommandBox-NnMvTR69.js",
 "./assets/CommunityPanel-QMl-vuhv.js",
 "./assets/CutListView-B0ERgtxc.js",
 "./assets/CutViewer-yHNYZxHE.js",
 "./assets/DrawerBoxPage-BsYStcaW.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-ClzyxR01.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DW8_dnlQ.js",
 "./assets/FeatureMenu-CtQpyRPe.js",
 "./assets/FitDialog-CcTvZ7MK.js",
 "./assets/FixtureCard-Ce73Bm5J.js",
 "./assets/FridgePanelDialog-B1IHNcze.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BvEeRH3P.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-IdiTVYt_.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cr4jSYM5.js",
 "./assets/InteriorEditor-CnFh2NNM.js",
 "./assets/JobDetailsBox-D0tvfu0E.js",
 "./assets/LabelSheets-BQ6SOn8Y.js",
 "./assets/MachineSetup-BqlGilFf.js",
 "./assets/MatchOverlay-DoQWDgDN.js",
 "./assets/MaterialSwap-BEDgDeEB.js",
 "./assets/MeasureRoom-DXQIwKFM.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D04SKTtt.js",
 "./assets/MoneyViews-5vH2ez1M.js",
 "./assets/NotComplete-B9-YeDZZ.js",
 "./assets/OrdersView-GRr6r-z1.js",
 "./assets/PartPicture-Df7AFt1q.js",
 "./assets/PatternDialog-DiORCe2Y.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BQ7L_gXs.js",
 "./assets/PurchasePanel-D5_-qdRG.js",
 "./assets/QuoteDialog-DKhLs99M.js",
 "./assets/ReportDialog-dIog5yGY.js",
 "./assets/RevisionsPanel-BiEyUJsX.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-u2aniSwX.js",
 "./assets/RoomPanel-Bzb2EnXm.js",
 "./assets/RoomPlan-D5UbrawZ.js",
 "./assets/RunSheets-FfFe2CRc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bn5cVmIR.js",
 "./assets/SetUpCnc-DkS45R3e.js",
 "./assets/ShapeCard-wH1EbWRL.js",
 "./assets/ShapeMark-CUjC6xTC.js",
 "./assets/ShopDrawingsDialog-CGMFkUgT.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-kenYLgCa.js",
 "./assets/ShortcutSheet-ZLHCShGq.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D_blBRIR.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DAfMoMnu.js",
 "./assets/TallDoorsDialog-l-8a6qrH.js",
 "./assets/WallEditor-Bf4KKOhE.js",
 "./assets/WallElevation-Be4FxUkp.js",
 "./assets/WeekView-C77AV9-G.js",
 "./assets/WhatYouMake-ero2zvpu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DEwCJzsI.js",
 "./assets/backupRun-J9XXpyYr.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BL-ehGTI.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BlE8VaTh.js",
 "./assets/change-order-D2Boixvm.js",
 "./assets/changelog-Dv7hfU5c.js",
 "./assets/cnc-DcWSZSfF.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-7QqJLNJ-.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-i_bjYKRf.js",
 "./assets/index-Bg_28B3r.css",
 "./assets/index-DOitfeSa.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-UZuf4f_5.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Dfd5jkCY.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-BMBEGsw_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-bP37jzR6.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-2qDsOGis.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B7Z7mO7-.js",
 "./assets/price-book-DaUvVByF.js",
 "./assets/priceBookStore-DCUvlxZf.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Ce_wiT1s.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Ck264KH6.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DwFb-HI9.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Ds6zQPfb.js",
 "./assets/syncRun-D7ab14fm.js",
 "./assets/syncStatus-BB6H9bJW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dq3NUF3c.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DJyOwILv.js",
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
