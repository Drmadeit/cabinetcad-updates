// CabinetCAD 0.7.19: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.19-1b8d3f18";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DbmGL2pQ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-kv6q1izN.js",
 "./assets/AccountPlace-V9uvudan.js",
 "./assets/ArrangeTools-fFOptN_N.js",
 "./assets/AssistantPanel-CPFEQ8L3.js",
 "./assets/BackupPlace-CFt8OFTC.js",
 "./assets/BallparkDialog-CblXiS8r.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D2tKU04c.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CTT-GMrl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Dqks8g4u.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DFhtQ9LP.js",
 "./assets/CabinetDrawing-XBoJw68t.js",
 "./assets/CabinetParts-CUP6rodX.js",
 "./assets/CadImport-BRLKIudu.js",
 "./assets/CarveDialog-Nd3cYcUc.js",
 "./assets/CheatSheet-0gCq9e3x.js",
 "./assets/CncPanel-DmOD4LvZ.js",
 "./assets/CncQuoteDialog-DLJZXuok.js",
 "./assets/CommandBox-DHBumhIy.js",
 "./assets/CommunityPanel-Bze_l8_p.js",
 "./assets/CutListView-G81IB21P.js",
 "./assets/CutViewer-B4cezOky.js",
 "./assets/DrawerBoxPage-B2A8hAv6.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-D60id2uO.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bk0liNBT.js",
 "./assets/FeatureMenu-DxsrYwaT.js",
 "./assets/FitDialog-CdniYbBy.js",
 "./assets/FixtureCard-BRbklTvM.js",
 "./assets/FridgePanelDialog-XQA5vdY3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-UdREv5Ha.js",
 "./assets/HoodPage-BIUPOg7J.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-byLFxh_9.js",
 "./assets/InstallPacket-B4OQj_OC.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-gSHqHp_I.js",
 "./assets/JobDetailsBox-alNvzV3Y.js",
 "./assets/LabelSheets-DtRv1nen.js",
 "./assets/MachineSetup-BlSdUS1C.js",
 "./assets/MatchOverlay-Db65I9aX.js",
 "./assets/MaterialSwap-DKLZmJIB.js",
 "./assets/MeasureRoom-BI9VRqkG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-PwCPFhcI.js",
 "./assets/MoneyViews-BwWTzONd.js",
 "./assets/NotComplete-CK3qgPA6.js",
 "./assets/OrdersView-BBo_zUtN.js",
 "./assets/PartPicture-Cr1LXiHr.js",
 "./assets/PatternDialog-CloRkQfA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BLkRlC7M.js",
 "./assets/PurchasePanel-Cjgl2QEe.js",
 "./assets/QuoteDialog-C-ZK3eZG.js",
 "./assets/ReportDialog-m8XN2m1W.js",
 "./assets/RevisionsPanel-B3ucWwh4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CNJSnrot.js",
 "./assets/RoomPanel-QbK0qMwN.js",
 "./assets/RoomPlan-BQUuW4MO.js",
 "./assets/RunSheets-CiXRZPmq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DAxFN2V4.js",
 "./assets/SetUpCnc-Cdyix7sw.js",
 "./assets/ShapeCard-dchdR1pH.js",
 "./assets/ShapeMark-DSes6Crg.js",
 "./assets/ShopDrawingsDialog-ro3UtsYJ.js",
 "./assets/ShopFloor-Ba13OsIG.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CrCjkTAn.js",
 "./assets/SignOffDialog-C4NCcRdg.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-kO6Fj6Dc.js",
 "./assets/TallDoorsDialog-Tm-9sP10.js",
 "./assets/WallEditor-DQu57XOj.js",
 "./assets/WallElevation-DqcGAMP-.js",
 "./assets/WeekView-ByRd1PAy.js",
 "./assets/WhatYouMake-CxZbDfB9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CT7_HPMC.js",
 "./assets/backupRun-D0Q048Yj.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-C_6DuXbO.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DYfhFZcY.js",
 "./assets/change-order-DBFbmybO.js",
 "./assets/changelog-8BdktdtX.js",
 "./assets/cnc-7cUn8duJ.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-up0BLWM9.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BLZdCPZ9.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B6ixjLGr.js",
 "./assets/hood-builder-DkQ5dPjO.js",
 "./assets/hoodParts-BgUR33UR.js",
 "./assets/index-CDSnqIn_.js",
 "./assets/index-CHrVZu5z.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-G7mYHlps.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-B2fvsnlz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-B6GJUUlW.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CeRFY1X9.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-adM0OxnG.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DYGE69f7.js",
 "./assets/price-book-zj7YGlQ_.js",
 "./assets/priceBookStore-BSUtAvDt.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CTMU5vc5.js",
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
 "./assets/shopViews-CEgkYGuo.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CRxxCku3.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-SaunXALC.js",
 "./assets/syncRun-fAhBwbSE.js",
 "./assets/syncStatus-CSGPiJvI.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BK6Kz3e_.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C-gxSF0E.js",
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
