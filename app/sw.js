// CabinetCAD 0.6.94: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.94-30c0f85e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-yCa2nGmk.js",
 "./assets/AccessoryPicker-MDyaRMxc.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DeG3IIWR.js",
 "./assets/ArrangeTools-CymxYDQQ.js",
 "./assets/AssistantPanel-C7onZEUX.js",
 "./assets/BackupPlace-DybjcQnb.js",
 "./assets/BallparkDialog-W7_jcI03.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B5yymMb4.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D-gFHWjn.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Cb8mFj6O.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BahQJ-wD.js",
 "./assets/CabinetDrawing-CHfSFIqb.js",
 "./assets/CabinetParts-40B7RPjA.js",
 "./assets/CadImport-CWHj8Amv.js",
 "./assets/CarveDialog-CTroo7WY.js",
 "./assets/CheatSheet-BZNpvWv6.js",
 "./assets/CncPanel-BfdBMuge.js",
 "./assets/CommandBox-DqCuHask.js",
 "./assets/CommunityPanel-B_KLCMom.js",
 "./assets/CutListView-CHKL5d1i.js",
 "./assets/CutViewer-xTX3jnGa.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Qv-oDpTy.js",
 "./assets/DrawingSet-kfOmo9k4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bn7aKMrM.js",
 "./assets/FeatureMenu-BbU7U1aC.js",
 "./assets/FitDialog-CZ6cjGV6.js",
 "./assets/FixtureCard-B4cvCDgL.js",
 "./assets/FridgePanelDialog-DxRRBZUq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DtTHKKXe.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodPage-fYLabHOm.js",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-BFnBkcsp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DYOXRSoK.js",
 "./assets/JobDetailsBox-jCbZkjP3.js",
 "./assets/LabelSheets-CuM90hr6.js",
 "./assets/MachineSetup-DsNIeG98.js",
 "./assets/MatchOverlay-CHOdXTW5.js",
 "./assets/MaterialSwap-D1bz3SLk.js",
 "./assets/MeasureRoom-1k6Zp08R.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-yOJ9Dv09.js",
 "./assets/NotComplete-AdvPDS-8.js",
 "./assets/OrdersView-qU4RXrS2.js",
 "./assets/PartPicture-DyQEmtvk.js",
 "./assets/PatternDialog-BOJSbd00.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C5CupR67.js",
 "./assets/PurchasePanel-CbwystBZ.js",
 "./assets/QuoteDialog-BdpXHuQ1.js",
 "./assets/ReportDialog-rLiM86EU.js",
 "./assets/RevisionsPanel-j9-baiDw.js",
 "./assets/Room3D-B6qrA-cb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-ONf_5DwZ.js",
 "./assets/RoomPlan-B_Llrxr_.js",
 "./assets/RunSheets-C67kkIB7.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BiJcXIuH.js",
 "./assets/SetUpCnc-Bw7gItPT.js",
 "./assets/ShapeCard-Dd5xUg5n.js",
 "./assets/ShapeMark-ARssylyX.js",
 "./assets/ShopDrawingsDialog-BuDWxKii.js",
 "./assets/ShopFloor-Ft8842pg.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BdLMiPuN.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-eOB4DMt8.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BovcBoTz.js",
 "./assets/TallDoorsDialog-Bru4xx7K.js",
 "./assets/WallEditor-BbgolpvP.js",
 "./assets/WallElevation-BqzTPk2E.js",
 "./assets/WeekView-C1EEE1GW.js",
 "./assets/WhatYouMake-Baqo2pKf.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DEThN0Ab.js",
 "./assets/backupRun-Dv0Ezwia.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BAb8vszF.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DtjwL9WI.js",
 "./assets/change-order-ChkdAHte.js",
 "./assets/changelog-Bk0DNVlE.js",
 "./assets/cnc-KLKx3Isj.js",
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
 "./assets/drawnStockNow-CgIzmzAb.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-dHTu-gkj.js",
 "./assets/index-BXqVDfxT.css",
 "./assets/index-D541rFYw.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdDG4f1M.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-OlMfd6Vk.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-oRyGvlmm.js",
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
 "./assets/plugins-D9OrT-s-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DE7caKWu.js",
 "./assets/price-book-KyuU4wET.js",
 "./assets/priceBookStore-BrSmysdf.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BdZPyh2q.js",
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
 "./assets/shopViews-BHKHnkXL.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BqpasDYc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C1b-ZuTl.js",
 "./assets/syncRun-B6wi542V.js",
 "./assets/syncStatus-C6hG36ot.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-bmmlFU09.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DO2GydTd.js",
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
