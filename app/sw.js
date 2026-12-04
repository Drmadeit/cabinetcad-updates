// CabinetCAD 0.7.26: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.26-1d831b14";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CuXwYATY.js",
 "./assets/AccessoryPicker-DigUVjtJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B5KH4wJ6.js",
 "./assets/ArrangeTools-CcFhoEH3.js",
 "./assets/AssistantPanel-WmFM1HaG.js",
 "./assets/BackupPlace-DotomZ-F.js",
 "./assets/BallparkDialog-DjZJ3Heo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ChtRh_nC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B5W2VYlm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DkdRdV-K.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D_6Ux23G.js",
 "./assets/CabinetDrawing-B0dUJf3o.js",
 "./assets/CabinetParts-BkdX40R7.js",
 "./assets/CadImport-HHksNq4p.js",
 "./assets/CarveDialog-BE0T7eA9.js",
 "./assets/CheatSheet-BNGWRwNM.js",
 "./assets/CncPanel-Caj6O-xG.js",
 "./assets/CncQuoteDialog-DlotS6Ve.js",
 "./assets/CommandBox-V6XHgOXQ.js",
 "./assets/CommunityPanel-DEy4nYoE.js",
 "./assets/CutListView-Dm3qKx-_.js",
 "./assets/CutViewer-BZ5kHgtD.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DFvyOwSB.js",
 "./assets/DrawingSet-COedgdQg.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DbHD2JXR.js",
 "./assets/FeatureMenu-CHQORJXD.js",
 "./assets/FitDialog-B4j72EkT.js",
 "./assets/FixtureCard-ByujAjXE.js",
 "./assets/FridgePanelDialog-Cly1SUUy.js",
 "./assets/HardwarePicker-BFV0uOxm.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-BFb55Owb.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-CSFF6GNK.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BlaFtXd0.js",
 "./assets/JobDetailsBox-C34Vtl3q.js",
 "./assets/LabelSheets-B5-7nn4S.js",
 "./assets/MachineSetup-Bb9lWVzQ.js",
 "./assets/MatchOverlay-DnW0nhtW.js",
 "./assets/MaterialSwap-Bo0v-OEH.js",
 "./assets/MeasureRoom-D0c4iwiM.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DYBUkxxV.js",
 "./assets/MoneyViews-CjqBPb5C.js",
 "./assets/NotComplete-B05M1IXd.js",
 "./assets/OrdersView-DhFdrxDm.js",
 "./assets/PartPicture-DzFAxXt8.js",
 "./assets/PatternDialog-BTQsLblm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BKC6uKSX.js",
 "./assets/PurchasePanel-CGAdvWOk.js",
 "./assets/QuoteDialog-DaZlf7ED.js",
 "./assets/ReportDialog-DCR98iJB.js",
 "./assets/RevisionsPanel-CAcoP2vu.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CU5ZnDl4.js",
 "./assets/RoomPanel-DcPeIUed.js",
 "./assets/RoomPlan-CPIdvtRM.js",
 "./assets/RunSheets-CiraYsdM.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DnLV_m4h.js",
 "./assets/SetUpCnc-XP40E4vb.js",
 "./assets/ShapeCard-DzUxFtG_.js",
 "./assets/ShapeMark-BqU9pqRK.js",
 "./assets/ShopDrawingsDialog-C1T5BAVN.js",
 "./assets/ShopFloor-DBIcYzXD.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DW2oxOHa.js",
 "./assets/SignOffDialog-B9uQxPrp.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-EwHH9awT.js",
 "./assets/TallDoorsDialog-BcnQ4HkI.js",
 "./assets/WallEditor-CfaTnSNb.js",
 "./assets/WallElevation-CC65HbVU.js",
 "./assets/WeekView-D9GImXLx.js",
 "./assets/WhatYouMake-BSj7IOXk.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BQ_lSvCI.css",
 "./assets/account-CNXnWuVm.js",
 "./assets/account-_wvRrzD7.js",
 "./assets/assistant-CzWcqa3D.js",
 "./assets/backupRun-Hbycjs2N.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-oDTnMHN4.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-oyHP6xdI.js",
 "./assets/change-order-bmmur8Ed.js",
 "./assets/changelog-_qK7OcyS.js",
 "./assets/cnc-CJdVkASa.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C2viKecD.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BxYsJXTS.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-D6ShH1Gk.js",
 "./assets/index-DmIj6H-b.css",
 "./assets/index-oAVnFr9X.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D0XcnfHZ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DOpQuibn.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-PnFLcXxj.js",
 "./assets/outlinesOut-CKwlO6El.js",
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
 "./assets/plugins-CLUIkgzb.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B98z1xHv.js",
 "./assets/price-book-CWi3jwHH.js",
 "./assets/priceBookStore-Br_n5dl6.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BRatePMH.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DTylJAAs.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-58sU6iK1.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cm-SprkM.js",
 "./assets/syncRun-D8RjJT6d.js",
 "./assets/syncStatus-BymZdkIe.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D1HQhxhH.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-4BoGFIP0.js",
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
