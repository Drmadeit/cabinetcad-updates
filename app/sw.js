// CabinetCAD 0.7.4: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.4-6e8da3a4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C7uGM9RD.js",
 "./assets/AccessoryPicker-C_kWFJWf.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B9zHiWPQ.js",
 "./assets/ArrangeTools-CtFJ8gj_.js",
 "./assets/AssistantPanel-BRa3FFYO.js",
 "./assets/BackupPlace-uHls-ILN.js",
 "./assets/BallparkDialog-BbwB2ald.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DhWaAa1_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ReYo9AXz.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DwOkBkWC.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dj6QJu7S.js",
 "./assets/CabinetDrawing-D6vpbvBe.js",
 "./assets/CabinetParts-CXvZ6wbV.js",
 "./assets/CadImport-CQzoBUZ-.js",
 "./assets/CarveDialog-DRQFwGeq.js",
 "./assets/CheatSheet-DzriHzLx.js",
 "./assets/CncPanel-BwGi-2LK.js",
 "./assets/CncQuoteDialog-3iZbPoWG.js",
 "./assets/CommandBox-BiNB2yyO.js",
 "./assets/CommunityPanel-B4WQKPzV.js",
 "./assets/CutListView-tZp31oHd.js",
 "./assets/CutViewer-DsRsGUHN.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CeU0TC7K.js",
 "./assets/DrawingSet-CUEKYfK9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BsbpIAPS.js",
 "./assets/FeatureMenu-LIignVO7.js",
 "./assets/FitDialog-BOT0qMeE.js",
 "./assets/FixtureCard-D7NL_JAP.js",
 "./assets/FridgePanelDialog-B4DfMrzC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CqaSFn7L.js",
 "./assets/HoodPage-BVTzRYiE.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-B8pyyB4w.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Cz2lr7r8.js",
 "./assets/JobDetailsBox-I8ds3ZUI.js",
 "./assets/LabelSheets-hbxPjhL7.js",
 "./assets/MachineSetup-DJ_2le9_.js",
 "./assets/MatchOverlay-D7fEv_PS.js",
 "./assets/MaterialSwap-CvhdHWs8.js",
 "./assets/MeasureRoom-Cb4TfeFw.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-t4NNEfob.js",
 "./assets/MoneyViews-CcezSNhl.js",
 "./assets/NotComplete-CHcFahyq.js",
 "./assets/OrdersView-C3zoa6jU.js",
 "./assets/PartPicture-B8J0HXsd.js",
 "./assets/PatternDialog-CNTYuhwc.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-vEzhERjO.js",
 "./assets/PurchasePanel-ts0_RJaU.js",
 "./assets/QuoteDialog-CnGPdRno.js",
 "./assets/ReportDialog-B3gzkRO9.js",
 "./assets/RevisionsPanel-s5ShtZ7z.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-S_0dqAeh.js",
 "./assets/RoomPanel-CN9Uf2Im.js",
 "./assets/RoomPlan-CPES95zz.js",
 "./assets/RunSheets-W_GoMh9s.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-cNepTjhe.js",
 "./assets/SetUpCnc-CE4Gf0NT.js",
 "./assets/ShapeCard-B9_r_iAV.js",
 "./assets/ShapeMark-B4h62-uP.js",
 "./assets/ShopDrawingsDialog-CLCcGxHX.js",
 "./assets/ShopFloor-CjU23IEX.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Cb9nSnmJ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DQcprBQ9.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-IfeTvFYN.js",
 "./assets/TallDoorsDialog-DPoKW03q.js",
 "./assets/WallEditor-BBiX1mAw.js",
 "./assets/WallElevation-DLJFTUvl.js",
 "./assets/WeekView-BJ6eGcDL.js",
 "./assets/WhatYouMake-DU1_EDp9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CzTZrJyX.js",
 "./assets/backupRun-CPRip7tD.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-DKr_0KV8.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-WEc4wVCB.js",
 "./assets/change-order-jteKJscL.js",
 "./assets/changelog-C8u0ZIDy.js",
 "./assets/cnc-COp_vVfG.js",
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
 "./assets/drawnStockNow-Ai_AOF7Z.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-aoxivQdW.js",
 "./assets/index-3GXngGhl.css",
 "./assets/index-B-dsc2aU.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-A4zTuNyB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DEcSp0iV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-B1qVorX7.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BfmFT8Q4.js",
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
 "./assets/plugins-CBj0TzDv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BErA4_lK.js",
 "./assets/price-book-DnaOyQgj.js",
 "./assets/priceBookStore-BgakBr55.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bfws8MUp.js",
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
 "./assets/shopViews-CMkHyF__.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-C08JhxWs.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D6QfIIwJ.js",
 "./assets/syncRun-qwSI_104.js",
 "./assets/syncStatus-CEMTS12R.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Btm7BaBz.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BXIDIxWr.js",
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
