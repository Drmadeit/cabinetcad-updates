// CabinetCAD 0.7.29: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.29-210616e3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DdzOdiWM.js",
 "./assets/AccessoryPicker-Cepfw5Oq.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-ipJFIxJh.js",
 "./assets/ArrangeTools-NDmIbXoz.js",
 "./assets/AssistantPanel-ztr7coU9.js",
 "./assets/BackupPlace-blo9sgVF.js",
 "./assets/BallparkDialog-CCeVhXHO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D3Sdayh6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cdo-hur9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BN3ewWYk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-JHpStpC2.js",
 "./assets/CabinetDrawing-DAoq8n5Q.js",
 "./assets/CabinetParts-CSiXDC5E.js",
 "./assets/CadImport-sna5eQmc.js",
 "./assets/CarveDialog-De6vUVXH.js",
 "./assets/CheatSheet-CFRZeWJ5.js",
 "./assets/CncPanel-CzlPDrUF.js",
 "./assets/CncQuoteDialog-DxBlhy-e.js",
 "./assets/CommandBox-DX6atAOn.js",
 "./assets/CommunityPanel-BMh85gw2.js",
 "./assets/CutListView-DFbYxbgL.js",
 "./assets/CutViewer-ojIxSxUR.js",
 "./assets/DrawerBoxPage-BrjhvsE4.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-ElCvKrqe.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CUNBqpSp.js",
 "./assets/FeatureMenu-Dg455eXo.js",
 "./assets/FitDialog-CwIp4dza.js",
 "./assets/FixtureCard-BGVtzKEF.js",
 "./assets/FridgePanelDialog-CIEyNrEw.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-wnrKuyFE.js",
 "./assets/HoodPage-Bztbwybg.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dd34JgeH.js",
 "./assets/InteriorEditor-C_GjixSN.js",
 "./assets/JobDetailsBox-BvFQDHVA.js",
 "./assets/LabelSheets-Cp2dtXjz.js",
 "./assets/MachineSetup-BWgVGUC_.js",
 "./assets/MatchOverlay-DpxsogYm.js",
 "./assets/MaterialSwap-CMwn5t0c.js",
 "./assets/MeasureRoom-Cg2Ug4Db.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ebp2RK1E.js",
 "./assets/MoneyViews-DYvqwgy7.js",
 "./assets/NotComplete-C3bKiMdA.js",
 "./assets/OrdersView-BK5QoH-n.js",
 "./assets/PartPicture-Um8cprXQ.js",
 "./assets/PatternDialog-C0AYo8C6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CSx2W8pY.js",
 "./assets/PurchasePanel-Bdt-0fj_.js",
 "./assets/QuoteDialog-CS9VqRHg.js",
 "./assets/ReportDialog-BF3igDES.js",
 "./assets/RevisionsPanel-CLYTA630.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-WH2Swvca.js",
 "./assets/RoomPanel-BwKnpCb6.js",
 "./assets/RoomPlan-CtMyKkDF.js",
 "./assets/RunSheets-DFdq0Ft6.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-jUNMsbzF.js",
 "./assets/SetUpCnc-HXevuG87.js",
 "./assets/ShapeCard-DfmLr04T.js",
 "./assets/ShapeMark-CstAiaDj.js",
 "./assets/ShopDrawingsDialog-DZ0RitFI.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-gqoZA5O-.js",
 "./assets/ShortcutSheet-B2S7L_K1.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CiDWJHd4.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CGnuBq_h.js",
 "./assets/TallDoorsDialog-BX3Trz4m.js",
 "./assets/WallEditor-B0eSkhcN.js",
 "./assets/WallElevation-BC1tYWIk.js",
 "./assets/WeekView-CUQcKHHJ.js",
 "./assets/WhatYouMake-rWp3qwkv.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DzrCToJr.js",
 "./assets/backupRun-Ube58uMV.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-B0WVs1o5.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CxdkCqeH.js",
 "./assets/change-order-BWsV8cr-.js",
 "./assets/changelog-ubNvUGiZ.js",
 "./assets/cnc-ClIZ9BvV.js",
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
 "./assets/drawnStockNow-Bd9DQ1LN.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DzIri3Zx.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BYVIK2MU.js",
 "./assets/index-BWweI5v0.css",
 "./assets/index-CCqJXWzd.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D2oHHBMx.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Dqs9H7al.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-jFj-sNrF.js",
 "./assets/outlinesOut-DP0sJ5Kr.js",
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
 "./assets/plugins-CpWrCCdm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-ClPNsdTq.js",
 "./assets/price-book-057HlERK.js",
 "./assets/priceBookStore-C8UOlt7s.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-9TH3qBLV.js",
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
 "./assets/shopViews-DdtnBozk.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BW2jy9ag.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DIR79tat.js",
 "./assets/syncRun-CFn4zaAi.js",
 "./assets/syncStatus-DBtKDLAD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D1LCRHXo.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-tdQsFHbq.js",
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
