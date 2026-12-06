// CabinetCAD 0.7.51: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.51-be302513";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BTYiCWGo.js",
 "./assets/AccessoryPicker-DzD0yvZX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DkrssnbY.js",
 "./assets/ArrangeTools-DHlClYlu.js",
 "./assets/AssistantPanel-Bdi97cLQ.js",
 "./assets/BackupPlace-Cuh70uzw.js",
 "./assets/BallparkDialog-Bhg8Vszj.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BVMNFJhE.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DKMuGFhy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DxC5b-My.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-MYfsj4d-.js",
 "./assets/CabinetDrawing-ov1-sWOj.js",
 "./assets/CabinetParts-BPWOnmHU.js",
 "./assets/CadImport-BDqr4WXu.js",
 "./assets/CarveDialog-CqhCvI7k.js",
 "./assets/CheatSheet-DCH1PmzP.js",
 "./assets/CncPanel-TKsFcXNW.js",
 "./assets/CncQuoteDialog-DKmoVWyr.js",
 "./assets/CommandBox-Df-Hh_nR.js",
 "./assets/CommunityPanel-DVEpwaWk.js",
 "./assets/CutListView-B9FZ-__x.js",
 "./assets/CutViewer-Cwziev0Q.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-KG93fvwO.js",
 "./assets/DrawingSet-DS-IZOzB.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B7Im2Wdq.js",
 "./assets/FeatureMenu-CWm94RDm.js",
 "./assets/FitDialog-DW7VE6bv.js",
 "./assets/FixtureCard-BELKFu6j.js",
 "./assets/FridgePanelDialog-DQYtFwF_.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_IfIOi0.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-_No29PPU.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D_ZHwlOE.js",
 "./assets/InteriorEditor-JdO0v47X.js",
 "./assets/JobDetailsBox-Bsi9QJ16.js",
 "./assets/LabelSheets-Dm-3A_9Z.js",
 "./assets/MachineSetup-BrtL_FF5.js",
 "./assets/MatchOverlay-CyOboFHu.js",
 "./assets/MaterialSwap-BPYlU5RA.js",
 "./assets/MeasureRoom-B09KCo4_.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C1JEqFOh.js",
 "./assets/MoneyViews-D862YG8B.js",
 "./assets/NotComplete-BrBYuPFW.js",
 "./assets/OrdersView-BWUda17X.js",
 "./assets/PartPicture-DLnjnJDm.js",
 "./assets/PatternDialog-Dz1rvnQG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dn3fAsuV.js",
 "./assets/PurchasePanel-Cg4uYb10.js",
 "./assets/QuoteDialog-C7Zu_B6o.js",
 "./assets/ReportDialog-m4EOo4Ev.js",
 "./assets/RevisionsPanel-BWwziOz9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C7irB793.js",
 "./assets/RoomPanel-CUmZqhNT.js",
 "./assets/RoomPlan-DjIELiQ_.js",
 "./assets/RunSheets-DIWdYabG.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B7iBB6o9.js",
 "./assets/SetUpCnc-BhbvbJ25.js",
 "./assets/ShapeCard-CYlkykpS.js",
 "./assets/ShapeMark-DX8UCRG5.js",
 "./assets/ShopDrawingsDialog-C6GrpD7K.js",
 "./assets/ShopFloor-DCsmIf2t.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BP7L44f2.js",
 "./assets/SignOffDialog-BW1C9F14.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DmYeogFx.js",
 "./assets/TallDoorsDialog-BLW05qaI.js",
 "./assets/WallEditor-0iMmlPU5.js",
 "./assets/WallElevation-CjcwHOQg.js",
 "./assets/WeekView-CtEajby8.js",
 "./assets/WhatYouMake-BbJoiUhM.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BJR2bfKU.js",
 "./assets/backupRun-LS_kRUEw.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-Dvwi0C3w.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B2O8oYSN.js",
 "./assets/change-order-B4Z0Fs1K.js",
 "./assets/changelog-DU-pTu9Y.js",
 "./assets/cnc-Pt9jP3n0.js",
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
 "./assets/drawnStockNow-QpomlAWh.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D-Wxoxsm.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DuOdutVC.js",
 "./assets/index-BUREH-RK.css",
 "./assets/index-pLtcuK_I.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BorWZz2R.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Egth2lkp.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DdF8nuOQ.js",
 "./assets/outlinesOut-B4cUNlkE.js",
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
 "./assets/plugins-bGx_dOjH.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BPAtEkuK.js",
 "./assets/price-book-CbM5KoYg.js",
 "./assets/priceBookStore-BG1sHvW8.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-VsPGlJCq.js",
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
 "./assets/shopViews-CfoB5o2G.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-Cqn5WGtD.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CWFY-pLG.js",
 "./assets/syncRun-De8H-aDe.js",
 "./assets/syncStatus-BjwjaTyr.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DPP_j31D.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DtkI5KQ4.js",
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
