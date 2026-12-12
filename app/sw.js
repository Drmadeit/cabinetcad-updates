// CabinetCAD 0.7.157: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.157-eabf0782";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DEvSDjry.js",
 "./assets/AccessoryPicker-BGOr14qj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C1FyCbnA.js",
 "./assets/ArrangeTools-Cudr9TW9.js",
 "./assets/AssistantPanel-4I7-hqDB.js",
 "./assets/BackupPlace-AtPQPDxx.js",
 "./assets/BallparkDialog-DFjcbIOk.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BH9aXXVs.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C0wiXxtk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-mQhBHbqx.js",
 "./assets/BuiltInDialog-DqviR1eI.js",
 "./assets/CabinetDrawing-D1w1u_kS.js",
 "./assets/CabinetParts-kB88Gr_D.js",
 "./assets/CadImport-C7mR0x8Y.js",
 "./assets/CarveDialog-CG6wO3SZ.js",
 "./assets/CheatSheet-DmPYfseW.js",
 "./assets/CncPanel-DeMuxz5S.js",
 "./assets/CncQuoteDialog-DQKBJu0O.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-SLBc8PGq.js",
 "./assets/CommandBox-DaN_-pY5.js",
 "./assets/CommunityPanel-BEABqhjC.js",
 "./assets/CutListView-CtJMVu5X.js",
 "./assets/CutViewer-DGxFeN_L.js",
 "./assets/DrawerBoxPage-MtfPECRr.js",
 "./assets/DrawingSet-DHAmvCqp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CZr_Y9rE.js",
 "./assets/FeatureMenu-CaL1Y6x7.js",
 "./assets/FitDialog-B2q-IUjk.js",
 "./assets/FixtureCard-Cxwo-PaM.js",
 "./assets/FridgePanelDialog-Bjc20pO5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C5XEsPyL.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-u8QoGyI_.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DC9w_dTp.js",
 "./assets/InteriorEditor-CbWBrFe1.js",
 "./assets/JobDetailsBox-Cjz5klZh.js",
 "./assets/LabelSheets-Bmsozfrf.js",
 "./assets/MachineSetup-B2fGiplX.js",
 "./assets/MatchOverlay-CreCUlmV.js",
 "./assets/MaterialSwap-rU0Jv_ru.js",
 "./assets/MeasureRoom-DWKNGE4f.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B7VBMaD4.js",
 "./assets/MoneyViews-DvHFwO5A.js",
 "./assets/NotComplete-DBxSi1_J.js",
 "./assets/OrdersView-DH80Mq9P.js",
 "./assets/PartPicture-CiBHVISe.js",
 "./assets/PatternDialog-DfH7Mvb_.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CG1iG48k.js",
 "./assets/PurchasePanel-D3r2x8d7.js",
 "./assets/QuoteDialog-DLAlHGiX.js",
 "./assets/ReportDialog-BK3lsfS4.js",
 "./assets/RevisionsPanel-Bq40acqP.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CRekKaVZ.js",
 "./assets/RoomPanel-CpHuqsqt.js",
 "./assets/RoomPlan-CHN6G7hH.js",
 "./assets/RunSheets-DnNrkpct.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BGmqi1k8.js",
 "./assets/SetUpCnc-nIqagJiF.js",
 "./assets/ShapeCard-B3jR23-m.js",
 "./assets/ShapeMark-D3-i0qEi.js",
 "./assets/ShopDrawingsDialog-B8L_ixHg.js",
 "./assets/ShopFloor-BnFW72X-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-2SUm-jud.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D8zqHPT6.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-gBuNgLlR.js",
 "./assets/TallDoorsDialog-C2RnHwZz.js",
 "./assets/WallEditor-W7fxmEJE.js",
 "./assets/WallElevation-OOzJVv7a.js",
 "./assets/WeekView-DeCml2Dd.js",
 "./assets/WhatYouMake-DX6W2H2D.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CuWn1JJI.js",
 "./assets/backupRun-C-djKtGC.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CwQsoj9m.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DYN_uyjJ.js",
 "./assets/change-order-CV3Kbl1-.js",
 "./assets/changelog-fDU42_Bh.js",
 "./assets/cnc-JDD8Pv3p.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BkS9V9qx.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dz6NYKKf.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-OOte8N-s.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-JlhDyk67.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CMOdWMH4.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-C8J9d2gG.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BYOrg8_M.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BkunNaZj.js",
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
 "./assets/plugins-41cYI4en.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-LkB4YSgU.js",
 "./assets/price-book-CzLP6W2b.js",
 "./assets/priceBookStore-Kr-hZhqT.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dl_C9VrR.js",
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
 "./assets/shopViews-CGXYhIn0.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CHzFWXrW.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Yka9z0NG.js",
 "./assets/syncRun-Dhf1i4GQ.js",
 "./assets/syncStatus-CANhRXO6.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CuNhdhUz.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B9aNs_dV.js",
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
