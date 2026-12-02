// CabinetCAD 0.7.10: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.10-87042696";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D8tL8Q0q.js",
 "./assets/AccessoryPicker-D5aEKZI0.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DSODJTL1.js",
 "./assets/ArrangeTools-C6rSBqjh.js",
 "./assets/AssistantPanel-CqwUrHpV.js",
 "./assets/BackupPlace-CrUxhHCE.js",
 "./assets/BallparkDialog-CgzqrNh3.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D5p2s1N2.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CTcQlR4b.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-D5PC7o9U.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BgGC55lR.js",
 "./assets/CabinetDrawing-C3bq-vjn.js",
 "./assets/CabinetParts-D2ZvC8_Y.js",
 "./assets/CadImport-CXC4G14O.js",
 "./assets/CarveDialog-DsDOg1Ht.js",
 "./assets/CheatSheet-pZ5zh1J7.js",
 "./assets/CncPanel-BX9TMBI6.js",
 "./assets/CncQuoteDialog-v7UoWECu.js",
 "./assets/CommandBox-3qig_iga.js",
 "./assets/CommunityPanel-o3qNok2D.js",
 "./assets/CutListView-CfJ6sxiW.js",
 "./assets/CutViewer-D_OWULtD.js",
 "./assets/DrawerBoxPage-BFsWfwTS.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-BAtgRPd1.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BDg96stH.js",
 "./assets/FeatureMenu-DQtIRJpS.js",
 "./assets/FitDialog-CxmmOhws.js",
 "./assets/FixtureCard-DyfS0-yx.js",
 "./assets/FridgePanelDialog-Ds13ZnZ0.js",
 "./assets/HardwarePicker-B-jM1a3t.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-l76RJfO8.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-CSBtNCS9.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D6CEtTh2.js",
 "./assets/JobDetailsBox-DXvG3NXg.js",
 "./assets/LabelSheets-DPX2x4Om.js",
 "./assets/MachineSetup-CSGNRaEv.js",
 "./assets/MatchOverlay-CbiBL5gy.js",
 "./assets/MaterialSwap-C8LDDbkz.js",
 "./assets/MeasureRoom-DsSZtkdm.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DyNaQHPf.js",
 "./assets/MoneyViews-CnkhcgYT.js",
 "./assets/NotComplete-HphMqH3i.js",
 "./assets/OrdersView-CBzAQbgx.js",
 "./assets/PartPicture-CXxrznpp.js",
 "./assets/PatternDialog-Dajicz55.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-qk9Xltqr.js",
 "./assets/PurchasePanel-DLs_aVGd.js",
 "./assets/QuoteDialog-DAztAdjp.js",
 "./assets/ReportDialog-D9ExQ66U.js",
 "./assets/RevisionsPanel-Bi9Mzeii.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BSakEkyt.js",
 "./assets/RoomPanel-CjyOD0hN.js",
 "./assets/RoomPlan-Dwn2Fx2v.js",
 "./assets/RunSheets-BBBX4AZt.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DnBCRjrC.js",
 "./assets/SetUpCnc-QyP_N36f.js",
 "./assets/ShapeCard-BMBWorZa.js",
 "./assets/ShapeMark-BZWM5drq.js",
 "./assets/ShopDrawingsDialog-D-acwGLb.js",
 "./assets/ShopFloor-BKV4uoSI.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-WIa_ODpK.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cuol94H2.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DYR3Tmfm.js",
 "./assets/TallDoorsDialog-D_5_ABFX.js",
 "./assets/WallEditor-A9Jm-QUq.js",
 "./assets/WallElevation-BPTa5mN_.js",
 "./assets/WeekView-kcf5Wc00.js",
 "./assets/WhatYouMake-D9n35Tos.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-ChFL3chB.js",
 "./assets/backupRun-BwnAgEy5.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BT0KOJFL.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DDk8Uypf.js",
 "./assets/change-order-C7yWB6Ki.js",
 "./assets/changelog-DD8QAsLf.js",
 "./assets/cnc-D73CDoL0.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-Bp5b3WxN.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DiXGp1GB.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B6bk7y6n.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-hCcbCwmH.js",
 "./assets/index-2FPnHVnb.css",
 "./assets/index-BqW8DrZA.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DPFa4wV-.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CnSy2NVa.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-4XCihQcu.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-RPz_1USb.js",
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
 "./assets/plugins-NTLar9h_.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BrNUlwMQ.js",
 "./assets/price-book-ckdiJqhH.js",
 "./assets/priceBookStore-CUDep-4_.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DFehZVKH.js",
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
 "./assets/shopViews-BH0lh-3P.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BsFJ2QQJ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CARPVhHn.js",
 "./assets/syncRun-BlkcOylp.js",
 "./assets/syncStatus-DeJHfHuy.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C7WZyCUH.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B-gJL56S.js",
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
