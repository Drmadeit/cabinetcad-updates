// CabinetCAD 0.7.96: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.96-677e7050";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B0nQNKrO.js",
 "./assets/AccessoryPicker-DUt-NzCM.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D6Pyafkl.js",
 "./assets/ArrangeTools-CZH47qkq.js",
 "./assets/AssistantPanel-B6Oz2QB9.js",
 "./assets/BackupPlace-KuATY7hj.js",
 "./assets/BallparkDialog-DdtWqWAx.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D8K0e6_K.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C5bNJ4TE.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DYZo6ef9.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B1l0p1J8.js",
 "./assets/CabinetDrawing-BfHYFJZm.js",
 "./assets/CabinetParts-DhqmVgVo.js",
 "./assets/CadImport-CfWSB51c.js",
 "./assets/CarveDialog-DuxOU7Qo.js",
 "./assets/CheatSheet-DM8ZxclR.js",
 "./assets/CncPanel-D8Y7m36L.js",
 "./assets/CncQuoteDialog-CudpM5ws.js",
 "./assets/CommandBox-BDwwljpo.js",
 "./assets/CommunityPanel-B9dK-xpg.js",
 "./assets/CutListView-LHg22Hyi.js",
 "./assets/CutViewer-BFyQu1C8.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Dik5tUrs.js",
 "./assets/DrawingSet-Bt7fQHPm.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BoIbFAol.js",
 "./assets/FeatureMenu-CRf8UrLK.js",
 "./assets/FitDialog-CKFdw8uH.js",
 "./assets/FixtureCard-TmLFLP9A.js",
 "./assets/FridgePanelDialog-BvGdpGnm.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-o7cHylpq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-hy00YTDN.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-KBpBQA-F.js",
 "./assets/InteriorEditor-Dc7JtAyw.js",
 "./assets/JobDetailsBox-nbwsJMGN.js",
 "./assets/LabelSheets-Cn_jObfE.js",
 "./assets/MachineSetup-DlVUrrjO.js",
 "./assets/MatchOverlay-DMYdstqJ.js",
 "./assets/MaterialSwap-Btof2-Wk.js",
 "./assets/MeasureRoom-Cz6AvNr4.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BqtpBRwE.js",
 "./assets/MoneyViews-BlY-bqEH.js",
 "./assets/NotComplete-CmSflUEW.js",
 "./assets/OrdersView-CXZkqpLx.js",
 "./assets/PartPicture-BbpVw6Qm.js",
 "./assets/PatternDialog-DcC1jMTu.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C1glPsAz.js",
 "./assets/PurchasePanel-DX5Au-Yk.js",
 "./assets/QuoteDialog-D15SVuoo.js",
 "./assets/ReportDialog-DOXGP5eL.js",
 "./assets/RevisionsPanel-CngN_AiW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CFkMcZSw.js",
 "./assets/RoomPanel-DqGvetev.js",
 "./assets/RoomPlan-0sNbb__O.js",
 "./assets/RunSheets-DgkTcJlM.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-rFMTMB_2.js",
 "./assets/SetUpCnc-k4x0r4rw.js",
 "./assets/ShapeCard-WtteHFbe.js",
 "./assets/ShapeMark-C-VI8Nad.js",
 "./assets/ShopDrawingsDialog-cx3UhJGw.js",
 "./assets/ShopFloor-BDsDUqa6.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DkZnB_eC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CrW5vuy7.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B_Xnn_66.js",
 "./assets/TallDoorsDialog-CqI_95md.js",
 "./assets/WallEditor-j8vhV2Jo.js",
 "./assets/WallElevation-BbJIveFn.js",
 "./assets/WeekView-B7sqewiu.js",
 "./assets/WhatYouMake-BuxH_CuS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DH1_FASq.js",
 "./assets/backupRun-BuQmKr8B.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-C7ZxGSpe.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BjWVyyXq.js",
 "./assets/change-order-m7ILe6ET.js",
 "./assets/changelog-Cn80sndR.js",
 "./assets/cnc-gqqpnqHk.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DMP8uyiK.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BnhUceG6.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DhSfIG78.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-CQnZ21Iu.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DrwZuTAn.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CTluNp2R.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D3jwfAHl.js",
 "./assets/outlinesOut-CbT1FZJT.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-CaanUNDx.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CxJStjtR.js",
 "./assets/price-hIH90Rhg.js",
 "./assets/priceBookStore-DUDhxrem.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BSm_zo5y.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D5vDK31E.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DZ0AvOtv.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dru9HMiy.js",
 "./assets/syncRun-BYGN6vRX.js",
 "./assets/syncStatus-CETJPpT7.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BNm3nNBc.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CwEPkOZP.js",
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
