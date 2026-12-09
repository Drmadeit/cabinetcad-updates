// CabinetCAD 0.7.104: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.104-580e9772";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-QZo5NxSq.js",
 "./assets/AccessoryPicker-Do-Zw7dy.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CbkI9_oJ.js",
 "./assets/ArrangeTools-1ZIT_VHU.js",
 "./assets/AssistantPanel-DMVUkpgj.js",
 "./assets/BackupPlace-BkZkNyCE.js",
 "./assets/BallparkDialog-BneJkNwo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CQp13ZKb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-U6Sfcwb5.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Ca4xzRho.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DwBNoRHO.js",
 "./assets/CabinetDrawing-C0lPC3sF.js",
 "./assets/CabinetParts-Dug0NEuI.js",
 "./assets/CadImport-B4UlcVPB.js",
 "./assets/CarveDialog-D_eYZ3ED.js",
 "./assets/CheatSheet-Bhx9FOPE.js",
 "./assets/CncPanel-ElhmYue8.js",
 "./assets/CncQuoteDialog-DnvBpm3E.js",
 "./assets/CommandBox-CWZeJcC5.js",
 "./assets/CommunityPanel-CqXnfR38.js",
 "./assets/CutListView-DBjz6a1l.js",
 "./assets/CutViewer-BzlaeDUE.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DLAZzPUv.js",
 "./assets/DrawingSet-VDosRIi9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DPRJsVWT.js",
 "./assets/FeatureMenu-IcLSn2sf.js",
 "./assets/FitDialog-_Ce3CQ48.js",
 "./assets/FixtureCard-BobTo-6f.js",
 "./assets/FridgePanelDialog-Crrr9jhN.js",
 "./assets/HardwarePicker-BRRLSa9K.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DqQLLxWQ.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-C7jE9S-j.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-ezykVS1h.js",
 "./assets/JobDetailsBox-CbuF5uoK.js",
 "./assets/LabelSheets-C2pbGdcY.js",
 "./assets/MachineSetup-C-KUg2bW.js",
 "./assets/MatchOverlay-BHoV-C-d.js",
 "./assets/MaterialSwap-C4AOr6Tr.js",
 "./assets/MeasureRoom-D_YbDPVY.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DigIncoO.js",
 "./assets/MoneyViews-D-KIbM8L.js",
 "./assets/NotComplete-C0Gulffe.js",
 "./assets/OrdersView-BCMfapiD.js",
 "./assets/PartPicture-BxmtgTdb.js",
 "./assets/PatternDialog-CEAbmCZ6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BxAVE8Q5.js",
 "./assets/PurchasePanel-ByijJX2T.js",
 "./assets/QuoteDialog-DZthfnoH.js",
 "./assets/ReportDialog-p-ebjVZr.js",
 "./assets/RevisionsPanel-D0Vjvguq.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-xS7ghJJO.js",
 "./assets/RoomPanel-BZyi3mcJ.js",
 "./assets/RoomPlan-DHUJaXIX.js",
 "./assets/RunSheets-HSEdKwWt.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-3u2ARiiJ.js",
 "./assets/SetUpCnc-D6JoWI8t.js",
 "./assets/ShapeCard-DgurQTH-.js",
 "./assets/ShapeMark-DHgSRaCI.js",
 "./assets/ShopDrawingsDialog-BfPC4m3z.js",
 "./assets/ShopFloor-Bdl6ZI-H.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CAqr7lzL.js",
 "./assets/SignOffDialog-BWO1_WpE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D9eAAEy_.js",
 "./assets/TallDoorsDialog-BOqaQc7T.js",
 "./assets/WallEditor-CgJx1Lpp.js",
 "./assets/WallElevation-CQmLjxof.js",
 "./assets/WeekView-DX0jvLVM.js",
 "./assets/WhatYouMake-DT4Yq9ws.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DuQ7-CDb.js",
 "./assets/backupRun-BqQ_kSW3.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Baan_io-.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-gzg_T_M4.js",
 "./assets/change-order-CLOgUPHx.js",
 "./assets/changelog-DaRlSpI-.js",
 "./assets/cnc-BwKZjQpM.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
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
 "./assets/drawnStockNow-DN_PqQxV.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BQZeX5wz.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CXmWbwGH.js",
 "./assets/index-BPp990yZ.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-rqllhXTU.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DuxMVWCW.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-ig93ivYt.js",
 "./assets/outlinesOut-CqPAJZZZ.js",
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
 "./assets/plugins-Be4vyke3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-YIPJJCls.js",
 "./assets/price-book-De8Sy_Gu.js",
 "./assets/priceBookStore-B81XR3F1.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bx2rOQsh.js",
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
 "./assets/shopViews-BF9faTCO.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CY2DJHLc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C-rbNzBB.js",
 "./assets/syncRun-r-Py2C-L.js",
 "./assets/syncStatus-D0wmIsHc.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-ZjtvRlby.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B1FukSho.js",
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
