// CabinetCAD 0.7.20: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.20-4fe186ff";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-GueeMBeh.js",
 "./assets/AccessoryPicker-BXt2UrHn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BG1h_Df8.js",
 "./assets/ArrangeTools-Cpj-i2hO.js",
 "./assets/AssistantPanel-DBN8gkjN.js",
 "./assets/BackupPlace-CfWZrnjj.js",
 "./assets/BallparkDialog-DK4zJ2gn.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog--X_6EnjE.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-yXpz5gYt.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-0yRp24va.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BnmYEAse.js",
 "./assets/CabinetDrawing-C-VVYMtn.js",
 "./assets/CabinetParts-DV-_Ub5U.js",
 "./assets/CadImport-BLKpzylq.js",
 "./assets/CarveDialog-DT7wun-t.js",
 "./assets/CheatSheet-narz81yy.js",
 "./assets/CncPanel-xlx6g1aL.js",
 "./assets/CncQuoteDialog-DaR7Zdpc.js",
 "./assets/CommandBox-Ds8wqMAs.js",
 "./assets/CommunityPanel-DHb_C-5R.js",
 "./assets/CutListView-DiLMTBgQ.js",
 "./assets/CutViewer-pRMx_G6C.js",
 "./assets/DrawerBoxPage-C-F15ZVu.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DWrS9GQq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C4D0Ci6t.js",
 "./assets/FeatureMenu-BJQlPeme.js",
 "./assets/FitDialog-Gf8duZ94.js",
 "./assets/FixtureCard-BGvhGvsI.js",
 "./assets/FridgePanelDialog-5jW8znMh.js",
 "./assets/HardwarePicker-B7lkolnf.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D8ymKQ3M.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-CC3DhJk7.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C7apJsFu.js",
 "./assets/JobDetailsBox-Bbk4gtOK.js",
 "./assets/LabelSheets-D3iAOk42.js",
 "./assets/MachineSetup-B2X3WbKJ.js",
 "./assets/MatchOverlay-CChrP3nd.js",
 "./assets/MaterialSwap-Byb1dFtG.js",
 "./assets/MeasureRoom-DeP7p1cG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C1SZjIr8.js",
 "./assets/MoneyViews-wa-Rgy71.js",
 "./assets/NotComplete-Bt6roDNY.js",
 "./assets/OrdersView-C6UmJGy0.js",
 "./assets/PartPicture-Di4S2EWy.js",
 "./assets/PatternDialog-BFvSMxuA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BOv09KAA.js",
 "./assets/PurchasePanel-BQjVDJuh.js",
 "./assets/QuoteDialog-6XUd6Esi.js",
 "./assets/ReportDialog-CerR2XAy.js",
 "./assets/RevisionsPanel-Jhg06qFR.js",
 "./assets/Room3D-BP7suzZT.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-2ySJMhQR.js",
 "./assets/RoomPlan-CCPBAtWI.js",
 "./assets/RunSheets-DKJPq4kI.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CWB8gTLP.js",
 "./assets/SetUpCnc-CBcNUhFE.js",
 "./assets/ShapeCard-CZ8oqof0.js",
 "./assets/ShapeMark-Bqimqxn6.js",
 "./assets/ShopDrawingsDialog-DOaZgSFx.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-PsSSveXM.js",
 "./assets/ShortcutSheet-CssQlzGv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-c6sWmWfQ.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DbkBATC8.js",
 "./assets/TallDoorsDialog-BWciu8CM.js",
 "./assets/WallEditor-BNdrvO9y.js",
 "./assets/WallElevation-BgES5L9g.js",
 "./assets/WeekView-9rn19kGP.js",
 "./assets/WhatYouMake-BatVMQ1u.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DOjgHIw6.js",
 "./assets/backupRun-DP-CtH9O.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CI9425eD.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D8XI_KBy.js",
 "./assets/change-order-CjlyhK0S.js",
 "./assets/changelog-Ca7SBkHh.js",
 "./assets/cnc-CkYf_P-D.js",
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
 "./assets/drawnStockNow-BprhqHJx.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DI9XQAx_.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-ByCpaHot.js",
 "./assets/index-CJAy9E-G.css",
 "./assets/index-DypZ443v.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CcIPLf59.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BWXGM43z.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CPR-h8be.js",
 "./assets/outlinesOut-D0nsx63V.js",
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
 "./assets/plugins-J7J73I53.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C7fWT0lX.js",
 "./assets/price-book-C0o6RfNH.js",
 "./assets/priceBookStore-CxS-UsnK.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DjU2NJXN.js",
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
 "./assets/shopViews-B_1a7ukr.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-wLyDIUmO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-iFz8hdrl.js",
 "./assets/syncRun-CIVGK35J.js",
 "./assets/syncStatus-CsjyUkdf.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B3zm-LSE.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BeLiaGwg.js",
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
