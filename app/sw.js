// CabinetCAD 0.7.60: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.60-9c1c1930";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C-iEgAf3.js",
 "./assets/AccessoryPicker-DEfyV-jO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DeKIVpvU.js",
 "./assets/ArrangeTools-BvPNMxME.js",
 "./assets/AssistantPanel-DdFR-DJO.js",
 "./assets/BackupPlace-DAZ7pJzV.js",
 "./assets/BallparkDialog-CL4GbHQm.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D9Rk3rKk.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BZ5GhYRP.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Cj3_y581.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CayyEt0F.js",
 "./assets/CabinetDrawing-zHhXG8tL.js",
 "./assets/CabinetParts-Dh7MAKZd.js",
 "./assets/CadImport-Cqj8P9OW.js",
 "./assets/CarveDialog-B9sz_2Hd.js",
 "./assets/CheatSheet-o6btejEu.js",
 "./assets/CncPanel-BtZgshzk.js",
 "./assets/CncQuoteDialog-DbQSgM98.js",
 "./assets/CommandBox-B37FPo1e.js",
 "./assets/CommunityPanel-bJBGhaTP.js",
 "./assets/CutListView-BoNM-CpS.js",
 "./assets/CutViewer-eGgyoDKS.js",
 "./assets/DrawerBoxPage-CHM4pBPS.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-BE5s7hf8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-geMVitvI.js",
 "./assets/FeatureMenu-BsBztvCJ.js",
 "./assets/FitDialog-DEqk5Ue5.js",
 "./assets/FixtureCard-566vQKzf.js",
 "./assets/FridgePanelDialog-DKovtPXQ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bc3n_TB0.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-qVkMAUIS.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-C1LSuY0x.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C8kRptzZ.js",
 "./assets/JobDetailsBox-6OdBoM4e.js",
 "./assets/LabelSheets-CAYpR1fS.js",
 "./assets/MachineSetup-DkwSjZ-U.js",
 "./assets/MatchOverlay-L4SUai2o.js",
 "./assets/MaterialSwap-tLQbcQoK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-v5dPc7Jl.js",
 "./assets/Model3D-BIeMy_lV.js",
 "./assets/MoneyViews-4-FZ-F-K.js",
 "./assets/NotComplete-NwpnUlW3.js",
 "./assets/OrdersView-DXy0H81r.js",
 "./assets/PartPicture-Bh631uiD.js",
 "./assets/PatternDialog-Dvk_rCXg.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cs5gFzYs.js",
 "./assets/PurchasePanel-D4LaqoF6.js",
 "./assets/QuoteDialog-BrxV9-Nx.js",
 "./assets/ReportDialog-DDgh67zf.js",
 "./assets/RevisionsPanel-DK5fDDAu.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-aEptDjdK.js",
 "./assets/RoomPanel-D2GaJQFb.js",
 "./assets/RoomPlan-C2kTggQI.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-msU3h4nm.js",
 "./assets/SawPlanView-1vrP0x1S.js",
 "./assets/SetUpCnc-DV1rffnz.js",
 "./assets/ShapeCard-CgFKflHY.js",
 "./assets/ShapeMark-D4Jrqgwh.js",
 "./assets/ShopDrawingsDialog-DzjZy7Hc.js",
 "./assets/ShopFloor-CGSajVh-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CpzEValG.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C85XgPnu.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-3ykFpmjK.js",
 "./assets/TallDoorsDialog-Boy_NBNH.js",
 "./assets/WallEditor-BljnJwr5.js",
 "./assets/WallElevation-Cz0N0MP3.js",
 "./assets/WeekView-lnW-gCNd.js",
 "./assets/WhatYouMake-BCHbTm-_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DHhIrC2Q.js",
 "./assets/backupRun-CE5DDe_h.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-L9MhaYUu.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-qG4Lnqwg.js",
 "./assets/change-order-Dtrva4sp.js",
 "./assets/changelog-BInvJuLQ.js",
 "./assets/cnc--J4lVo2P.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-CSXbx22p.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DnJb_g5j.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BiT6N5t4.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DZdWfx2I.js",
 "./assets/index-BzN8Px8w.js",
 "./assets/index-CjG7uwkW.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DIJVn1-q.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CmsKwAkz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-1xscM4-7.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CReevVGK.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-1_sA9ldx.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price--l5epYiM.js",
 "./assets/price-book-OJ0voXzX.js",
 "./assets/priceBookStore-BCRTad7S.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C1wwccoe.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-B0Z7GHGi.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-Cz3hUnzM.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C-lvLESt.js",
 "./assets/syncRun-CzhTg641.js",
 "./assets/syncStatus-mlaBSbVh.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-vId0OsXn.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-tS8JP0Ea.js",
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
