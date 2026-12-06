// CabinetCAD 0.7.52: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.52-d8b20df3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DYs1Vzhv.js",
 "./assets/AccessoryPicker-CCQlFKJi.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-gVLY0VgF.js",
 "./assets/ArrangeTools--co2dNyC.js",
 "./assets/AssistantPanel-Dwk0JUNC.js",
 "./assets/BackupPlace-D_wfOFoK.js",
 "./assets/BallparkDialog-BmeGzfEr.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BzsWKA2V.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DqPMxa7X.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CG2L7Z1g.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-JtIwarBI.js",
 "./assets/CabinetDrawing-BqCwWeAW.js",
 "./assets/CabinetParts-C1ZVtxKY.js",
 "./assets/CadImport-DsBAg0HO.js",
 "./assets/CarveDialog-CChwZwVY.js",
 "./assets/CheatSheet-DfkAkYGN.js",
 "./assets/CncPanel-C6PX8Ihf.js",
 "./assets/CncQuoteDialog-u9CcwISp.js",
 "./assets/CommandBox-CT-6sf3_.js",
 "./assets/CommunityPanel-HnSR4qx0.js",
 "./assets/CutListView-DgUU1Qa6.js",
 "./assets/CutViewer-BwA5FVRd.js",
 "./assets/DrawerBoxPage-BqBStJ34.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CX2qTH5M.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-hZ6AN8lV.js",
 "./assets/FeatureMenu-I-aeB4ya.js",
 "./assets/FitDialog-CFKtGhM9.js",
 "./assets/FixtureCard-CugFHe5d.js",
 "./assets/FridgePanelDialog-fxoWNgHo.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DXa93TQT.js",
 "./assets/HoodPage-CHM0NCbE.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-B2ydVhL0.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CjqIHTJc.js",
 "./assets/JobDetailsBox-BfrnYVvd.js",
 "./assets/LabelSheets-D8ZPNZlY.js",
 "./assets/MachineSetup-CpexfEjY.js",
 "./assets/MatchOverlay-BC_u3EhN.js",
 "./assets/MaterialSwap-CdDJzV6G.js",
 "./assets/MeasureRoom-BMRrGFpu.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Ccxnj6or.js",
 "./assets/MoneyViews-CkUQ0ITs.js",
 "./assets/NotComplete-zY4Ku-Py.js",
 "./assets/OrdersView-uvRKOV_A.js",
 "./assets/PartPicture-DtjoX7qt.js",
 "./assets/PatternDialog-BL64DWPq.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DtPMFFXF.js",
 "./assets/PurchasePanel-C9JE8PwD.js",
 "./assets/QuoteDialog-DDXGKXbH.js",
 "./assets/ReportDialog-WKuhYWTt.js",
 "./assets/RevisionsPanel-DlyyNJqA.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dik1qGi7.js",
 "./assets/RoomPanel-Di6FCwfD.js",
 "./assets/RoomPlan-CjcI2u_t.js",
 "./assets/RunSheets-C0nnj4rz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-5LbCRVyw.js",
 "./assets/SetUpCnc-BJ9tFtqe.js",
 "./assets/ShapeCard-CY_UxptV.js",
 "./assets/ShapeMark-CwTTPoXi.js",
 "./assets/ShopDrawingsDialog-CJCDRetO.js",
 "./assets/ShopFloor-D1c0fuZj.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-HvzPqtJK.js",
 "./assets/SignOffDialog--EccU9qP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CXMEHuSQ.js",
 "./assets/TallDoorsDialog-CH_Q_HoG.js",
 "./assets/WallEditor-Co6KR-EB.js",
 "./assets/WallElevation-DKjt_qLs.js",
 "./assets/WeekView-BgVIzXUt.js",
 "./assets/WhatYouMake-uN9ttuc1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CFQ00wpI.js",
 "./assets/backupRun-DMtgGLrl.js",
 "./assets/bad-spots-CAoStXVj.js",
 "./assets/brep-DDBruRMa.js",
 "./assets/build-sheet-Qu9WhHrr.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Du8zm-7z.js",
 "./assets/change-order-U2IgFDR9.js",
 "./assets/changelog-DvCBlfqO.js",
 "./assets/cnc-BlS4KZDw.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DuGTk6hv.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-g7QgSFvI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUDjwi7L.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BxRLx-cW.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-CIwncvHY.js",
 "./assets/index-DZwy7UET.js",
 "./assets/index-DdrIpP4r.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-30X1MUvO.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Dacbk-1O.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Cp6tSsWr.js",
 "./assets/outlinesOut-DZH4iyWX.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-DonWv9gi.js",
 "./assets/pattern-VLug6Sny.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DUXXg7A2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B63_AF7Q.js",
 "./assets/price-book-GeSAc4Pz.js",
 "./assets/priceBookStore-Dzv7vza5.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C2Xh_bpt.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-88qsqjCN.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DVZdxO5k.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DYtSmWTL.js",
 "./assets/sketchExport-DY88Eket.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DEX_MAu6.js",
 "./assets/syncRun-D8ppwgRY.js",
 "./assets/syncStatus-CTgi2Ak8.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CdvAzutx.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DRH1HiSV.js",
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
