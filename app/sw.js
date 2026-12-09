// CabinetCAD 0.7.105: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.105-a8e0020d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BOxnclKQ.js",
 "./assets/AccessoryPicker-jhHDZZv5.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DTbUC5Bw.js",
 "./assets/ArrangeTools-CiDOAFL-.js",
 "./assets/AssistantPanel-C85scIsx.js",
 "./assets/BackupPlace-DCYD_j9S.js",
 "./assets/BallparkDialog-yFhJn8QS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DMfSu_xq.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BDiejEHI.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Co7dmAzY.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BjROu05p.js",
 "./assets/CabinetDrawing-W4vKhRnG.js",
 "./assets/CabinetParts-2iWkmLwk.js",
 "./assets/CadImport-XSVI7wBE.js",
 "./assets/CarveDialog-DDwwvDA3.js",
 "./assets/CheatSheet-DQLVMsl6.js",
 "./assets/CncPanel-7eqMfpC9.js",
 "./assets/CncQuoteDialog-DKjOhWpU.js",
 "./assets/CommandBox-kAeIC3tQ.js",
 "./assets/CommunityPanel-BmI7BRWv.js",
 "./assets/CutListView-WRFa9C2l.js",
 "./assets/CutViewer-D9cmFyFO.js",
 "./assets/DrawerBoxPage-BusWO8nm.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-C6gJ8wv1.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-aezUxZIP.js",
 "./assets/FeatureMenu-BDN3rJtZ.js",
 "./assets/FitDialog-CqQiCrVe.js",
 "./assets/FixtureCard-CqEivr26.js",
 "./assets/FridgePanelDialog-Dw5-zW0j.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CAKowfYa.js",
 "./assets/HoodPage-C14YI4zW.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-uMqq4NhL.js",
 "./assets/InteriorEditor-D0MGskj-.js",
 "./assets/JobDetailsBox-Be4krXEX.js",
 "./assets/LabelSheets-BRCPDJ6m.js",
 "./assets/MachineSetup-kBkNSBrb.js",
 "./assets/MatchOverlay-CUnnkQdq.js",
 "./assets/MaterialSwap-DvlwWjze.js",
 "./assets/MeasureRoom-Dysxy1UV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DheK4bIb.js",
 "./assets/MoneyViews-BN-dK01T.js",
 "./assets/NotComplete-E12pCmkP.js",
 "./assets/OrdersView-C-cV9_xv.js",
 "./assets/PartPicture-k4pHsB_R.js",
 "./assets/PatternDialog-C3grawaT.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CGgnS4Pr.js",
 "./assets/PurchasePanel-CsLlX6xb.js",
 "./assets/QuoteDialog-CUd0-D0P.js",
 "./assets/ReportDialog-CAm7yEA-.js",
 "./assets/RevisionsPanel-CU9faqbW.js",
 "./assets/Room3D--fxCB8b4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DPFW4CDM.js",
 "./assets/RoomPlan-C2emqVx3.js",
 "./assets/RunSheets-DIIFIJGB.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B5MPvlL7.js",
 "./assets/SetUpCnc-5LysvFBM.js",
 "./assets/ShapeCard-9m-hdTVs.js",
 "./assets/ShapeMark-BChYVlPI.js",
 "./assets/ShopDrawingsDialog-wdkTDMk-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-s6MnrIQY.js",
 "./assets/ShortcutSheet-CpcMi9wL.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-_ufD2Max.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BCY3l8nE.js",
 "./assets/TallDoorsDialog-OcO0ORcJ.js",
 "./assets/WallEditor-CbxTUUAd.js",
 "./assets/WallElevation-DaR1q6hI.js",
 "./assets/WeekView-Cn0Eh7nl.js",
 "./assets/WhatYouMake-BXiVdpE8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DCXh1eCp.js",
 "./assets/backupRun-CYpps6h0.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Bm8NDV0m.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BU5ZJXxO.js",
 "./assets/change-order-Bjq67PvD.js",
 "./assets/changelog-NMvPxM_W.js",
 "./assets/cnc-D8VV64j8.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C6RxrLzB.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-fn0c5g9i.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-11DeXal5.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-CAGUz1FW.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DoPF05l3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-D2bRx905.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CxEOOutq.js",
 "./assets/outlinesOut-Bezp71Hu.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-DaMvHzhw.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-_jfZdNVL.js",
 "./assets/price-book-MmUrgFa2.js",
 "./assets/priceBookStore-DOiuVo4z.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-1SOoOZGS.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DO-DtO-7.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-y6ASglR6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-vswWTGZN.js",
 "./assets/syncRun-1VqkS-M9.js",
 "./assets/syncStatus-BBPXSTUy.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CGU8TYnP.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DEz7dXZ4.js",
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
