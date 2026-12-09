// CabinetCAD 0.7.94: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.94-18a87d8f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-749XZomz.js",
 "./assets/AccessoryPicker-BEyvGYep.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BechA7lm.js",
 "./assets/ArrangeTools-BCN1Q8w6.js",
 "./assets/AssistantPanel-C9VGaXni.js",
 "./assets/BackupPlace-CSbW4A7N.js",
 "./assets/BallparkDialog-CMrHSaCH.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bs1z-PDT.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DycVDli3.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DxM4eWkm.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DFPZzW4K.js",
 "./assets/CabinetDrawing-BETxc0qt.js",
 "./assets/CabinetParts-CAnFxICS.js",
 "./assets/CadImport-RmTqw4P3.js",
 "./assets/CarveDialog-DXHYX9LB.js",
 "./assets/CheatSheet-BNHOfiNx.js",
 "./assets/CncPanel-i6amdcw4.js",
 "./assets/CncQuoteDialog-CSv-lHcp.js",
 "./assets/CommandBox-C-TRUeZ5.js",
 "./assets/CommunityPanel-DyWaigCh.js",
 "./assets/CutListView-D1u5dk6s.js",
 "./assets/CutViewer-WIKhb1Jp.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-rfxzwG7E.js",
 "./assets/DrawingSet-D3b_Q5fY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-7wECQYuc.js",
 "./assets/FeatureMenu-kmacMKN1.js",
 "./assets/FitDialog-D5ltg-in.js",
 "./assets/FixtureCard-B0F-f5-Y.js",
 "./assets/FridgePanelDialog-DSOv0zI5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CtReCMNI.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DlMvQYhe.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CQ_SPTnp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DAOqK8Nx.js",
 "./assets/JobDetailsBox-CLHPEnsM.js",
 "./assets/LabelSheets-CXAHAK2r.js",
 "./assets/MachineSetup-BZpxihFX.js",
 "./assets/MatchOverlay-CJYZt7e_.js",
 "./assets/MaterialSwap-C81hpm_E.js",
 "./assets/MeasureRoom-Bat7mcot.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DEvcjS-u.js",
 "./assets/MoneyViews-DwW7jaPb.js",
 "./assets/NotComplete-3kta2YAu.js",
 "./assets/OrdersView-DqPGqNe5.js",
 "./assets/PartPicture-Ctwo-4Xa.js",
 "./assets/PatternDialog-Buxjr-aC.js",
 "./assets/Photos-4Wf5DJ3j.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BjBPY6wH.js",
 "./assets/QuoteDialog-DEue9_mS.js",
 "./assets/ReportDialog-BmNNqOYm.js",
 "./assets/RevisionsPanel-TvtdRwaK.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bk2AaxjH.js",
 "./assets/RoomPanel-CeKcy39e.js",
 "./assets/RoomPlan-Ca0p14IV.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-ihcV0Iki.js",
 "./assets/SawPlanView-BIeDqWub.js",
 "./assets/SetUpCnc-DKeS6dRH.js",
 "./assets/ShapeCard-CIjo0wkV.js",
 "./assets/ShapeMark-DhIsjZsB.js",
 "./assets/ShopDrawingsDialog-DxgyhYNk.js",
 "./assets/ShopFloor-IVOz4uUl.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B05trBry.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CDN4QgwA.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CYO-2v9X.js",
 "./assets/TallDoorsDialog-C3UJ9jrT.js",
 "./assets/WallEditor-Df_Y4EbL.js",
 "./assets/WallElevation-DXvKSWMD.js",
 "./assets/WeekView-5mWLdhBe.js",
 "./assets/WhatYouMake-DqHcUDGk.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BiRDaD69.js",
 "./assets/backupRun-BrbcM3NF.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BLM85AHl.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BgarAugB.js",
 "./assets/change-order-BUhm7-gq.js",
 "./assets/changelog-D3uC6cKj.js",
 "./assets/cnc-CknHNLM9.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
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
 "./assets/drawnStockNow-ujAJV9Wb.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dk_vMoXg.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D32rYBt9.js",
 "./assets/index-DNpz1ob7.css",
 "./assets/index-IeXD63kL.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BVwwqVkB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-jhWw1aPi.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-yd5UVtSk.js",
 "./assets/outlinesOut-CnaozaoK.js",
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
 "./assets/plugins-DtngFdXU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bb18Zq3H.js",
 "./assets/price-book-Bo4TM_mZ.js",
 "./assets/priceBookStore-C-VY5ybO.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CpJ-AQks.js",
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
 "./assets/shopViews-CKbi-yp_.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Dj6w6D_g.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dv-PBYhx.js",
 "./assets/syncRun-B4EM59HC.js",
 "./assets/syncStatus-DlBdUE6d.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Cv4Q7MhI.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CkZIocZl.js",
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
