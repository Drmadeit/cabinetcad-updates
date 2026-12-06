// CabinetCAD 0.7.35: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.35-ba597cbb";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C7gMXKys.js",
 "./assets/AccessoryPicker-Dk_Pu-0u.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cy4EXkNC.js",
 "./assets/ArrangeTools-Dy6scpp2.js",
 "./assets/AssistantPanel-BG8Den0P.js",
 "./assets/BackupPlace-B5RGUHx5.js",
 "./assets/BallparkDialog-Myi4qMfM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-G4jnzlzk.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-x6-dQUgA.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BJJx9dY0.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B8UMQX4i.js",
 "./assets/CabinetDrawing-D8Ruy6zT.js",
 "./assets/CabinetParts-aVEZIq3X.js",
 "./assets/CadImport-CY0kBMMu.js",
 "./assets/CarveDialog-CoNXXmWp.js",
 "./assets/CheatSheet-Vm7YYcXV.js",
 "./assets/CncPanel-ClPaN_1j.js",
 "./assets/CncQuoteDialog-BmoZDqmx.js",
 "./assets/CommandBox-Dx4AUcVX.js",
 "./assets/CommunityPanel-CcgIpSmT.js",
 "./assets/CutListView-DH2IrRbm.js",
 "./assets/CutViewer-jwiDWS0q.js",
 "./assets/DrawerBoxPage-BPYDX_-B.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-D2r8Tzm2.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-O9Nr1d5z.js",
 "./assets/FeatureMenu-BWTo8C-c.js",
 "./assets/FitDialog-C018XVsh.js",
 "./assets/FixtureCard-Af52yY9g.js",
 "./assets/FridgePanelDialog-DZP9sf1Z.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-oqNDsnRb.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DBXZ33Y4.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Blt0RPdS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C2oLuT_k.js",
 "./assets/JobDetailsBox-DbTW7TR8.js",
 "./assets/LabelSheets-D6aTpTyY.js",
 "./assets/MachineSetup-iB2i62ID.js",
 "./assets/MatchOverlay-DgdO8zsu.js",
 "./assets/MaterialSwap-Cw6Ph8JJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-U2NcuimQ.js",
 "./assets/Model3D-B5dk55xT.js",
 "./assets/MoneyViews-wM5gcD30.js",
 "./assets/NotComplete-DNnQRMxa.js",
 "./assets/OrdersView-B-47kskD.js",
 "./assets/PartPicture-CabFMv6D.js",
 "./assets/PatternDialog-B6QhvKC2.js",
 "./assets/Photos-B9QazhM4.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Ci2MCWwf.js",
 "./assets/QuoteDialog-DYgHV_1_.js",
 "./assets/ReportDialog-CJH_5UnP.js",
 "./assets/RevisionsPanel-BuW-0ZT3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C7MuePtU.js",
 "./assets/RoomPanel-BqdqIejf.js",
 "./assets/RoomPlan-DAiws5rB.js",
 "./assets/RunSheets-BKdRT_Gc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-5usGDATk.js",
 "./assets/SetUpCnc-BWA38pvE.js",
 "./assets/ShapeCard-C_-1yGaj.js",
 "./assets/ShapeMark-vevn-jli.js",
 "./assets/ShopDrawingsDialog-upkgGQx8.js",
 "./assets/ShopFloor-3JKoqQjH.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BCSCs3PF.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CU0oYHoe.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CBQ0jVut.js",
 "./assets/TallDoorsDialog-DO4I6R-m.js",
 "./assets/WallEditor-DD5wwVN-.js",
 "./assets/WallElevation-B0wwHVSv.js",
 "./assets/WeekView-aOv0FqK4.js",
 "./assets/WhatYouMake-xi3mwE3P.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-TN7LDQkn.js",
 "./assets/backupRun-DTsLoHFj.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CuNM9eSd.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CtkpeR5A.js",
 "./assets/change-order-DhCHFiI6.js",
 "./assets/changelog-DeKYPynY.js",
 "./assets/cnc-CcU5LDdX.js",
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
 "./assets/drawnStockNow-CjiYeNuT.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BWe4ayx4.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-CBsJwwov.js",
 "./assets/index-Bn0k2apJ.js",
 "./assets/index-CnsU26oS.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-GpnhoNyt.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CxJGjNrd.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DFPk34rx.js",
 "./assets/outlinesOut-R7KzyK_S.js",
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
 "./assets/plugins-WiuRSUY8.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D638Zmnx.js",
 "./assets/price-book-Cs9r69cm.js",
 "./assets/priceBookStore-CyN2nfat.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CwiwVy6m.js",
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
 "./assets/shopViews-CBsHDIyX.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CUkgOy8m.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BbfsJ96K.js",
 "./assets/syncRun-wYr6oWtV.js",
 "./assets/syncStatus-PYyuLXyY.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BfF1T-ZR.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-5NMbP2wi.js",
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
