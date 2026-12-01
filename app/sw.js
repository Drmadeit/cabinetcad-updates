// CabinetCAD 0.6.96: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.96-f1afff23";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CJvweWG_.js",
 "./assets/AccessoryPicker-DDydb5ch.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DvzeTEtS.js",
 "./assets/ArrangeTools-obZTYS27.js",
 "./assets/AssistantPanel-BwKaSeny.js",
 "./assets/BackupPlace-B-qqj3Jp.js",
 "./assets/BallparkDialog-CwgL0HjG.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D-hoejZM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ZxEQY4PO.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CQ-SKJ42.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CUfAEwcf.js",
 "./assets/CabinetDrawing-D0lKIPXM.js",
 "./assets/CabinetParts-DUJ_Y6Av.js",
 "./assets/CadImport-ocyHuhRi.js",
 "./assets/CarveDialog-CxS-nSEo.js",
 "./assets/CheatSheet-BopU3Cex.js",
 "./assets/CncPanel-CQqtdzPm.js",
 "./assets/CommandBox-FAvlOOVq.js",
 "./assets/CommunityPanel-OQmgaSrd.js",
 "./assets/CutListView-BBOqQzhZ.js",
 "./assets/CutViewer-CNQ_cRRM.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-vwg97AYk.js",
 "./assets/DrawingSet-C4UDa8sh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DtTZrF9d.js",
 "./assets/FeatureMenu-oyw9iPkK.js",
 "./assets/FitDialog-CTBo7aDe.js",
 "./assets/FixtureCard-BQOTpLED.js",
 "./assets/FridgePanelDialog-DAPmkx36.js",
 "./assets/HardwarePicker-0y-oGL7t.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CA7gZR3p.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-CV1DlHik.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C9MTV1Hk.js",
 "./assets/JobDetailsBox-DGh5znyc.js",
 "./assets/LabelSheets-l-Y7-Av5.js",
 "./assets/MachineSetup-0YNKqRjg.js",
 "./assets/MatchOverlay-YMjzRgR8.js",
 "./assets/MaterialSwap-7kMg29wW.js",
 "./assets/MeasureRoom-Cc0Z2Rmz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-4GGJP_CB.js",
 "./assets/NotComplete-4X_-vxrs.js",
 "./assets/OrdersView-unRco5ja.js",
 "./assets/PartPicture-DdlGwvtG.js",
 "./assets/PatternDialog-Cx8xJOos.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cyt_RpTI.js",
 "./assets/PurchasePanel-ttjTyiH5.js",
 "./assets/QuoteDialog-C6wYAtq8.js",
 "./assets/ReportDialog-DzN5ITg-.js",
 "./assets/RevisionsPanel-DgLL6AHd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D4-rYGuD.js",
 "./assets/RoomPanel-BKDRymDX.js",
 "./assets/RoomPlan-BnWU7as-.js",
 "./assets/RunSheets-DKR1d3Rm.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-JOsB7Vrk.js",
 "./assets/SetUpCnc-BZMKY4oy.js",
 "./assets/ShapeCard-DEOqypNN.js",
 "./assets/ShapeMark-b2nE3701.js",
 "./assets/ShopDrawingsDialog-xV77XO22.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-b8yv5qDz.js",
 "./assets/ShortcutSheet-BCJiNpdz.js",
 "./assets/SignOffDialog-BS3IDDy_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CNjLx2lF.js",
 "./assets/TallDoorsDialog-DW-MXAiu.js",
 "./assets/WallEditor-CpGfG5Y9.js",
 "./assets/WallElevation-DXcXtrj9.js",
 "./assets/WeekView-Ch0CObmG.js",
 "./assets/WhatYouMake-uW8NiVW2.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DYjJQMf_.js",
 "./assets/backupRun-C_tLvqvk.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-WyHpIX2R.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-S4NZ4XDK.js",
 "./assets/change-order-BslqyL2Z.js",
 "./assets/changelog-Bs9DP8-H.js",
 "./assets/cnc-ti02CmVw.js",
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
 "./assets/drawnStockNow-CGqKwe2H.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-D3CgvhqD.js",
 "./assets/index-8e3Cy1Sh.js",
 "./assets/index-BXqVDfxT.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-uFVBt4y8.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BNFn91RO.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CrLK4hRB.js",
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
 "./assets/plugins-BXvhl6HQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-6NRl1-pY.js",
 "./assets/price-book-Bet_7IzG.js",
 "./assets/priceBookStore-D2nC1qr9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-yG9jWJJQ.js",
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
 "./assets/shopViews-DHFOhJok.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-9JifUHVh.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-zlwW8HZ7.js",
 "./assets/syncRun-7MSrVPRb.js",
 "./assets/syncStatus-D2BwKhSW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Tci6ewkY.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Crsjl236.js",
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
