// CabinetCAD 0.7.155: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.155-b6c60da2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-XwnelCpI.js",
 "./assets/AccessoryPicker-B1I5f_Wv.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-hiisvKb6.js",
 "./assets/ArrangeTools-DXr-pi0u.js",
 "./assets/AssistantPanel-BjVGvsCH.js",
 "./assets/BackupPlace-Bc4TQ9QQ.js",
 "./assets/BallparkDialog-DFDHpVQr.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BUSdoQYO.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CCmuJtrg.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CcQUC83Z.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DlkHovO9.js",
 "./assets/CabinetDrawing-d2t-RQOL.js",
 "./assets/CabinetParts-DYn1Tr0b.js",
 "./assets/CadImport-gSmmIPj3.js",
 "./assets/CarveDialog-Csm2isdx.js",
 "./assets/CheatSheet-CM-A3I2M.js",
 "./assets/CncPanel-CVCCmHuz.js",
 "./assets/CncQuoteDialog-BSY5BiWH.js",
 "./assets/CncZonePage-3mwd946g.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CommandBox-m6A18lmk.js",
 "./assets/CommunityPanel-14A3gowp.js",
 "./assets/CutListView-BJkuZWYj.js",
 "./assets/CutViewer-DKI5PdTt.js",
 "./assets/DrawerBoxPage-B23ij_Xf.js",
 "./assets/DrawingSet-BwD5SWIl.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DUZXsLkL.js",
 "./assets/FeatureMenu-BG68dq8_.js",
 "./assets/FitDialog-CTHxDOMY.js",
 "./assets/FixtureCard-GxNl8OSF.js",
 "./assets/FridgePanelDialog-_ZcD0i0w.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CDnkGvpd.js",
 "./assets/HoodPage-BHoktkik.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cl1lv7Ap.js",
 "./assets/InteriorEditor-ry_7aEJ2.js",
 "./assets/JobDetailsBox-X5Bwh7Sy.js",
 "./assets/LabelSheets-lkO8x1UD.js",
 "./assets/MachineSetup-MVcTChtJ.js",
 "./assets/MatchOverlay-BEGql30v.js",
 "./assets/MaterialSwap--HWYMGxH.js",
 "./assets/MeasureRoom-CFV5biDW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-AFeDgNSP.js",
 "./assets/MoneyViews-D15v_9Jg.js",
 "./assets/NotComplete-BoaJes19.js",
 "./assets/OrdersView-BpZ_7Qqf.js",
 "./assets/PartPicture-B1_Kmzt6.js",
 "./assets/PatternDialog-BX9If5EM.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CvbwEqNS.js",
 "./assets/PurchasePanel-CV0-Ocz3.js",
 "./assets/QuoteDialog-CzDNw9fC.js",
 "./assets/ReportDialog-Bv--bCXi.js",
 "./assets/RevisionsPanel-Dxu05LnT.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-tGd_nW20.js",
 "./assets/RoomPanel-Zi_yiVcS.js",
 "./assets/RoomPlan-BP-bCPye.js",
 "./assets/RunSheets-B3CldwYc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-eoY5zQO_.js",
 "./assets/SetUpCnc-BLPwQuzC.js",
 "./assets/ShapeCard-DhOsqHaa.js",
 "./assets/ShapeMark-COdXwi5V.js",
 "./assets/ShopDrawingsDialog-P0a4P9Zq.js",
 "./assets/ShopFloor-DQOgK5LA.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DIxS1tzY.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CARgQ4YA.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CdOXZIvX.js",
 "./assets/TallDoorsDialog-DfHmhyz6.js",
 "./assets/WallEditor-BBZKsC9H.js",
 "./assets/WallElevation-dskIaHuE.js",
 "./assets/WeekView-BbupCQua.js",
 "./assets/WhatYouMake-CdykEvya.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Ck-LslFU.js",
 "./assets/backupRun-DCukwnlx.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-6EtusuWV.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DwstnVnl.js",
 "./assets/change-order-B_x07GM-.js",
 "./assets/changelog-CPZztHpq.js",
 "./assets/cnc-C8MsQa30.js",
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
 "./assets/drawnStockNow-BVKAqlbg.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-t8Aj5fAR.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D_-HgKiw.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DyU5CnSi.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CsnMSMbM.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DE9vi7Q5.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-C0BvAK7U.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CO-a9JSw.js",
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
 "./assets/plugins-9x5FCic2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BVmBXkzV.js",
 "./assets/price-book-Dg0NZ-Eu.js",
 "./assets/priceBookStore-CQ9hSlHT.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BU_EZDva.js",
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
 "./assets/shopViews-Chu2LTYg.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-bFMQIXHR.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-jAFd08nf.js",
 "./assets/syncRun-DXuz0kkH.js",
 "./assets/syncStatus-d1pEC_WA.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DA9HkFva.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BFTopwez.js",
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
