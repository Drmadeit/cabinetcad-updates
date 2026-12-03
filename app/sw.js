// CabinetCAD 0.7.15: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.15-c2a9bbb2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C5plF9Bz.js",
 "./assets/AccessoryPicker-Dr-8dM9_.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BGVZujFn.js",
 "./assets/ArrangeTools-BTeyPHnJ.js",
 "./assets/AssistantPanel-D3LaJO_R.js",
 "./assets/BackupPlace-BdLLF6oX.js",
 "./assets/BallparkDialog-B-6LSJlF.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CrhGKsow.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Nx-bpDyt.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DnkIp7Gc.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DAXgg3I5.js",
 "./assets/CabinetDrawing-DRpysyiG.js",
 "./assets/CabinetParts-BpasHk7i.js",
 "./assets/CadImport-hNJPbT-z.js",
 "./assets/CarveDialog-Z6kKupAr.js",
 "./assets/CheatSheet-CUZR07jo.js",
 "./assets/CncPanel-Gr15c_4i.js",
 "./assets/CncQuoteDialog-DUQ25WA8.js",
 "./assets/CommandBox-DS0gWkZw.js",
 "./assets/CommunityPanel-BGSGe1lc.js",
 "./assets/CutListView-ZDQ73e0U.js",
 "./assets/CutViewer-ClWmhvTt.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Dw6Qxn8Q.js",
 "./assets/DrawingSet-BV8-YRa-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DQKgbWeG.js",
 "./assets/FeatureMenu-DRA1ZmSu.js",
 "./assets/FitDialog-CB6va4M-.js",
 "./assets/FixtureCard-BjzpJ5W0.js",
 "./assets/FridgePanelDialog-DXJm1Cjc.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CMRGtWZ1.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-xyHYYIOX.js",
 "./assets/HoodShapes-BFHregpX.js",
 "./assets/InstallPacket-BHXo4HlS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-VMKrTZLj.js",
 "./assets/JobDetailsBox-Bo7mT0H_.js",
 "./assets/LabelSheets-DL1U-AxG.js",
 "./assets/MachineSetup-BbQTIRuS.js",
 "./assets/MatchOverlay-BpaC7U8z.js",
 "./assets/MaterialSwap-Bq4DwcQj.js",
 "./assets/MeasureRoom-CljdW3Qx.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CdwHn10U.js",
 "./assets/MoneyViews-BWHiYA2K.js",
 "./assets/NotComplete-CZwM5u3J.js",
 "./assets/OrdersView-CMiXrPcF.js",
 "./assets/PartPicture-DY06R-CW.js",
 "./assets/PatternDialog-DmRWx9Nz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DuT-f6u1.js",
 "./assets/PurchasePanel-CF4clqM1.js",
 "./assets/QuoteDialog-D9wRaYJi.js",
 "./assets/ReportDialog-qY1WRD6s.js",
 "./assets/RevisionsPanel-CdlSo92q.js",
 "./assets/Room3D-BJGvBaf8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CWFf5ode.js",
 "./assets/RoomPlan-C4Bff74w.js",
 "./assets/RunSheets-BU0_mo_S.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DdSxNUvd.js",
 "./assets/SetUpCnc-CdJZZfYz.js",
 "./assets/ShapeCard-CIcZb6f_.js",
 "./assets/ShapeMark-BjmAFXQt.js",
 "./assets/ShopDrawingsDialog-B34S2udj.js",
 "./assets/ShopFloor-Dyaw6UkZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-oHDwprRI.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CKHH1rlI.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-sRpqn2ZZ.js",
 "./assets/TallDoorsDialog-DFZhkS7t.js",
 "./assets/WallEditor-U0wFyLFf.js",
 "./assets/WallElevation-LkFiRTM6.js",
 "./assets/WeekView-B7z235RY.js",
 "./assets/WhatYouMake-BvpjxGMs.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BD4Jt15r.js",
 "./assets/backupRun-BIBpyefv.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-jslzogz-.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-QHooCiYa.js",
 "./assets/change-order-BRdLu9oe.js",
 "./assets/changelog-BW7PyE6N.js",
 "./assets/cnc-DTwj7KGs.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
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
 "./assets/drawnStockNow-75Jhlq-1.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DyEcSPfF.js",
 "./assets/hood-builder-iUY3MgYC.js",
 "./assets/hoodParts-DmeXVXZk.js",
 "./assets/index-CJMzbyVU.css",
 "./assets/index-CRoI_GuK.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C-rF5Xxb.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DUl7PiEb.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-eETsfYGj.js",
 "./assets/outlinesOut-BEOQyHvG.js",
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
 "./assets/plugins-nZ0G1RFc.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-5D9s2RHs.js",
 "./assets/price-book-BSm2MLN5.js",
 "./assets/priceBookStore-CchFq0bx.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-fKTeYXv9.js",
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
 "./assets/shopViews-Bveo-rXy.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CxAIs5aW.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D4pu5llP.js",
 "./assets/syncRun-BbXsTjr1.js",
 "./assets/syncStatus-bn_-g75F.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-eILF4mIT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-ClRzx5Ml.js",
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
