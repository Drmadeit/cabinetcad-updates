// CabinetCAD 0.7.25: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.25-ed0394b8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DYkOYFUM.js",
 "./assets/AccessoryPicker-BTyWEro6.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D-EJ_-b2.js",
 "./assets/ArrangeTools-B40mu3uE.js",
 "./assets/AssistantPanel-DhvR0RII.js",
 "./assets/BackupPlace-BVMZEvVm.js",
 "./assets/BallparkDialog-DaDf0fZN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-k56p5cak.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CS_rpuSu.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DYyu-c2J.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BrbhszJh.js",
 "./assets/CabinetDrawing-BzhNK9Ik.js",
 "./assets/CabinetParts-CrXceRsW.js",
 "./assets/CadImport-BDpnwk8t.js",
 "./assets/CarveDialog-BdKBE1Z4.js",
 "./assets/CheatSheet-E6Rr9gEw.js",
 "./assets/CncPanel-DIfkuWaG.js",
 "./assets/CncQuoteDialog-BtSSpcGJ.js",
 "./assets/CommandBox-CLYucqMo.js",
 "./assets/CommunityPanel-BCwj0BO0.js",
 "./assets/CutListView-B9zLmhZG.js",
 "./assets/CutViewer-D2V9c6Va.js",
 "./assets/DrawerBoxPage-BkIgvExP.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-rxnKBAIk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-khi7KOv6.js",
 "./assets/FeatureMenu-D4mu-ere.js",
 "./assets/FitDialog-Bx7TDi4E.js",
 "./assets/FixtureCard-DazM5cYi.js",
 "./assets/FridgePanelDialog-B0QmlPJp.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Wjn9pnHG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D9Dvr0VN.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DEbeUTu8.js",
 "./assets/InteriorEditor-BROi86-Q.js",
 "./assets/JobDetailsBox-BGcNaIo0.js",
 "./assets/LabelSheets-keqrxQRb.js",
 "./assets/MachineSetup-BBueuJcr.js",
 "./assets/MatchOverlay-DMpE9rDH.js",
 "./assets/MaterialSwap-zWe6OS-a.js",
 "./assets/MeasureRoom-DHedVWsk.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CfkyM_Ia.js",
 "./assets/MoneyViews-CeioiCWf.js",
 "./assets/NotComplete-C7kApYCl.js",
 "./assets/OrdersView-BSOsx98Z.js",
 "./assets/PartPicture-BJ_7uPbY.js",
 "./assets/PatternDialog-CDUE55vR.js",
 "./assets/Photos--lg-qiHn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DHn0_ZZN.js",
 "./assets/QuoteDialog-BqqjNLiw.js",
 "./assets/ReportDialog-ByEY5I90.js",
 "./assets/RevisionsPanel-6peMXwox.js",
 "./assets/Room3D-B0J47aAR.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-nYLD0o6H.js",
 "./assets/RoomPlan-CtmFdq9w.js",
 "./assets/RunSheets-FAGW_Igs.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BuzP1GYU.js",
 "./assets/SetUpCnc-_JmZpbqg.js",
 "./assets/ShapeCard-D_twBlI2.js",
 "./assets/ShapeMark-C8cblC5d.js",
 "./assets/ShopDrawingsDialog-C78eWyuL.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-V6NC-Gn5.js",
 "./assets/ShortcutSheet-CLPYkekQ.js",
 "./assets/SignOffDialog-BK9aTGFw.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-uhRt9JA7.js",
 "./assets/TallDoorsDialog-DyKjwiZj.js",
 "./assets/WallEditor-B8D628xD.js",
 "./assets/WallElevation-tACL65Ev.js",
 "./assets/WeekView-DKiacC1M.js",
 "./assets/WhatYouMake-LRFArZAH.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BQ_lSvCI.css",
 "./assets/account-CNXnWuVm.js",
 "./assets/account-_wvRrzD7.js",
 "./assets/assistant-BZf19G1M.js",
 "./assets/backupRun-BRY4lrz3.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CWgsFWbW.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-0PQOoOvD.js",
 "./assets/change-order-DSWhzdTT.js",
 "./assets/changelog-CVnh-W6e.js",
 "./assets/cnc-DNVfCFHZ.js",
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
 "./assets/drawnStockNow-N5OAkNz5.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DF-2GCdC.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-D0YTvcB8.js",
 "./assets/index-BBk6qspe.css",
 "./assets/index-C8YasnpM.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C9jNYJq2.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-EZk41FjH.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-7zKynXTe.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CbnFIMLZ.js",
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
 "./assets/plugins-Co2ZUa9e.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bf1Hp_Jl.js",
 "./assets/price-book-oEZeOKXO.js",
 "./assets/priceBookStore-BeYMIky0.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CgePRpU5.js",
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
 "./assets/shopViews-Dg8sUoME.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CNhfjYsm.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CALiEV9X.js",
 "./assets/syncRun-b4bqFVwl.js",
 "./assets/syncStatus-BtLUxJZ4.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BltnWOHi.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CEye3KAi.js",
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
