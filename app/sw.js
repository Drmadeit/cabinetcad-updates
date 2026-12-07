// CabinetCAD 0.7.57: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.57-5fefb731";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CPT9wGzQ.js",
 "./assets/AccessoryPicker-DQlFkvU-.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bde7FAiO.js",
 "./assets/ArrangeTools-2pALvHu2.js",
 "./assets/AssistantPanel-DRweuSoe.js",
 "./assets/BackupPlace-Bv-NafeU.js",
 "./assets/BallparkDialog-7uXP4l0Q.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BpHL9XrK.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D1Z1fO4Z.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DMxWKo_Z.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BJKXH7UP.js",
 "./assets/CabinetDrawing-O-5P4EKi.js",
 "./assets/CabinetParts-DNrmPn-l.js",
 "./assets/CadImport-2oCrxjtl.js",
 "./assets/CarveDialog-CQHiCWGW.js",
 "./assets/CheatSheet-ojMCEpFc.js",
 "./assets/CncPanel-DUclT3NU.js",
 "./assets/CncQuoteDialog-BK68Nx9X.js",
 "./assets/CommandBox-CwuiWr1P.js",
 "./assets/CommunityPanel-Bl-amaVS.js",
 "./assets/CutListView-DqQdMHV9.js",
 "./assets/CutViewer-D-VDmv60.js",
 "./assets/DrawerBoxPage-BgEuNsuV.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CBw-q_1P.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BJvY9OKs.js",
 "./assets/FeatureMenu-Dp2wCiq8.js",
 "./assets/FitDialog-DY_kMj7u.js",
 "./assets/FixtureCard-CxlRgPDn.js",
 "./assets/FridgePanelDialog-BAV8Zbjx.js",
 "./assets/HardwarePicker-BRJlVojL.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DHhbI4Rf.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-1oRaib7w.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-5WdEJaMQ.js",
 "./assets/JobDetailsBox-BZr8EJ0w.js",
 "./assets/LabelSheets-Ui566c0P.js",
 "./assets/MachineSetup-CVofKlTv.js",
 "./assets/MatchOverlay-3aDfjtaJ.js",
 "./assets/MaterialSwap-Cb5jHOWP.js",
 "./assets/MeasureRoom-DtKFJZnc.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-pCSS0JaS.js",
 "./assets/MoneyViews-X1AWsGbO.js",
 "./assets/NotComplete-D5jTQra4.js",
 "./assets/OrdersView-DYqDm6HC.js",
 "./assets/PartPicture-ljYXFCnn.js",
 "./assets/PatternDialog-GIkubJBt.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C_D4gHcC.js",
 "./assets/PurchasePanel-BtV0B47O.js",
 "./assets/QuoteDialog-CCpA8nh3.js",
 "./assets/ReportDialog-B_RgRnNt.js",
 "./assets/RevisionsPanel-DONRWMQ3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CkcRKqw8.js",
 "./assets/RoomPanel-CiXriS27.js",
 "./assets/RoomPlan-bwXnvkSE.js",
 "./assets/RunSheets-2Qbm9Etn.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-c4tsM57c.js",
 "./assets/SetUpCnc-CoWpi3MD.js",
 "./assets/ShapeCard-YmtNO3_j.js",
 "./assets/ShapeMark-DpqMh5nA.js",
 "./assets/ShopDrawingsDialog-iCi3p53r.js",
 "./assets/ShopFloor-CznmDYaY.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-iuBcQuAT.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CMkvzQDO.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BCq_q9cH.js",
 "./assets/TallDoorsDialog-W5iE9PrS.js",
 "./assets/WallEditor-DyoNoEvB.js",
 "./assets/WallElevation-C12xUTpL.js",
 "./assets/WeekView-DCDwSq-M.js",
 "./assets/WhatYouMake-DhBt43g0.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C6Tj03sj.js",
 "./assets/backupRun-DBXHhnmn.js",
 "./assets/bad-spots-DR0vK-RK.js",
 "./assets/brep-UYQHlZNb.js",
 "./assets/build-sheet-4L1Plc8z.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DwcLwWuV.js",
 "./assets/change-order-BFwNSpvM.js",
 "./assets/changelog-CwjSI9QO.js",
 "./assets/cnc-C9mPuI_7.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DHQO85kG.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-Brxx7lgl.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DIyJRFJK.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D1er15ib.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BP9-pLWm.js",
 "./assets/index-D_IDHGtD.js",
 "./assets/index-D_j2apim.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cuo_-Een.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BQGEljxI.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-jjfT0SJ1.js",
 "./assets/outlinesOut-BoWlK1xr.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BFdgc4Dn.js",
 "./assets/pattern-DIpbPPOC.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-MbBAo99g.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BRfNPycl.js",
 "./assets/price-book-9oetJ9d7.js",
 "./assets/priceBookStore-BAxA-led.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bi5lvV_H.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DH4ZiIWr.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DXCFS67z.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-R8HvFrnI.js",
 "./assets/sketchExport-tp6FawPM.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CdDvO4EE.js",
 "./assets/syncRun-tpxF_S7c.js",
 "./assets/syncStatus-CLiHpQn5.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-7vEiGrqL.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CQn6MWGA.js",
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
