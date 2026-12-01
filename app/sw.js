// CabinetCAD 0.6.88: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.88-0474abdd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B0W-LfmC.js",
 "./assets/AccessoryPicker-30sQXI4U.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-CZ5zNKVM.js",
 "./assets/ArrangeTools-CZfXitfm.js",
 "./assets/AssistantPanel-C9Wjx6_5.js",
 "./assets/BackupPlace-CtOpdOtd.js",
 "./assets/BallparkDialog-BnCRz0Db.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-mHDQ1ueG.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D0v2SbxM.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-C2y4bidP.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BCULViGK.js",
 "./assets/CabinetDrawing-CmUMVewF.js",
 "./assets/CabinetParts-C8aqumLW.js",
 "./assets/CadImport-BEvXPig0.js",
 "./assets/CarveDialog-D8s7q9UH.js",
 "./assets/CheatSheet--o9E9v12.js",
 "./assets/CncPanel-CSf-YwIE.js",
 "./assets/CommandBox-BhgxDCUg.js",
 "./assets/CommunityPanel-CBaCqVhC.js",
 "./assets/CutListView-DjAWtCi4.js",
 "./assets/CutViewer-D0g-coa4.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-D0eyJrOz.js",
 "./assets/DrawingSet-CxR30p-a.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Br4yPCqV.js",
 "./assets/FeatureMenu-hi-G8j5y.js",
 "./assets/FitDialog-DKlcqOHj.js",
 "./assets/FixtureCard-DqKjqvZP.js",
 "./assets/FridgePanelDialog-CdFdJIc9.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D72lSXIv.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodPage-o4492YQw.js",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-CCEt2V3C.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C-L-dpd-.js",
 "./assets/JobDetailsBox-BPrx0KTf.js",
 "./assets/LabelSheets-6uQCy9xh.js",
 "./assets/MachineSetup-uwFjvRWA.js",
 "./assets/MatchOverlay-CdqnHWCA.js",
 "./assets/MaterialSwap-CjRDTzGt.js",
 "./assets/MeasureRoom-CBwlJ3KR.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-Ctdk6pnJ.js",
 "./assets/NotComplete-DBUbnTmt.js",
 "./assets/OrdersView-Dd-ntQmP.js",
 "./assets/PartPicture-DoAL7XtO.js",
 "./assets/PatternDialog-Bsc_i_2Q.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-ZzRA0W1B.js",
 "./assets/PurchasePanel-BqfHJJgv.js",
 "./assets/QuoteDialog-DDhH97f5.js",
 "./assets/ReportDialog-DXCUrsQW.js",
 "./assets/RevisionsPanel--_bIriq5.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-k5N2MKQG.js",
 "./assets/RoomPanel-Cinzdq6O.js",
 "./assets/RoomPlan-Bi9er6ZD.js",
 "./assets/RunSheets-CheucwB2.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DWYD0r1T.js",
 "./assets/SetUpCnc-DF-j4Cze.js",
 "./assets/ShapeCard-DRIQnW3a.js",
 "./assets/ShapeMark-CuHT2okV.js",
 "./assets/ShopDrawingsDialog-CTdOWaHx.js",
 "./assets/ShopFloor-DIA3Ktn4.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DfzhQ0uL.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DuFWtZOe.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BJi73ytj.js",
 "./assets/TallDoorsDialog-Grg1aFpX.js",
 "./assets/WallEditor-DFuRqArI.js",
 "./assets/WallElevation-imhqn3ua.js",
 "./assets/WeekView-CXwrLP6e.js",
 "./assets/WhatYouMake-BjQqh7Lu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-8BL0FcST.js",
 "./assets/backupRun-D-hcvF-E.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BqAmX_cP.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Bbyu1dBv.js",
 "./assets/change-order-DhZdrocz.js",
 "./assets/changelog-6mLtOVsw.js",
 "./assets/cnc-CY5oAqNP.js",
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
 "./assets/drawnStockNow-DWPaZCMl.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-fV8Emy7O.js",
 "./assets/index-CS5kb3kb.js",
 "./assets/index-DFI0JJTE.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-bSBS4O27.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BZ2wQenq.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-BN53yrOJ.js",
 "./assets/node.browser-CGfFuoKj.js",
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
 "./assets/plugins-B_wdv0_7.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C5QD96yP.js",
 "./assets/price-book-Bgn1LChn.js",
 "./assets/priceBookStore-C8GC0-ba.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cdd0bq4E.js",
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
 "./assets/shopViews-CG0EKZCG.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-Cro9Pyhe.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-rKit8jZj.js",
 "./assets/syncRun-TvWlnR0A.js",
 "./assets/syncStatus-Dn5jRKO0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BlSiExRF.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Djb-m4pW.js",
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
