// CabinetCAD 0.6.84: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.84-3bade6d2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-CWbhmSCS.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-wwph9ud3.js",
 "./assets/ArrangeTools-DRyiDNRp.js",
 "./assets/AssistantPanel-CI9BBy_D.js",
 "./assets/BackupPlace-Cqpos2Pw.js",
 "./assets/BallparkDialog-CtWKY6V3.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CW5osgCq.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cy3Xz_sO.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-DecyujCx.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D1gybdbe.js",
 "./assets/CabinetDrawing-wfcldpGP.js",
 "./assets/CabinetParts-C_RDBZmW.js",
 "./assets/CadImport-C9QXMjJm.js",
 "./assets/CarveDialog-0oafs-OQ.js",
 "./assets/CheatSheet-i6FHEqrT.js",
 "./assets/CncPanel-CCvOkwfk.js",
 "./assets/CommandBox-CWyv0Jn4.js",
 "./assets/CommunityPanel-Bhm9F0fz.js",
 "./assets/CutListView-BC68uObQ.js",
 "./assets/CutViewer-BxPHshjM.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Fl87TEPL.js",
 "./assets/DrawingSet-Bnd76tkC.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-XMfC_MVv.js",
 "./assets/FeatureMenu--DPUiQ9t.js",
 "./assets/FitDialog-C8zDmgwM.js",
 "./assets/FixtureCard-CwJXbcCy.js",
 "./assets/FridgePanelDialog-zYQ1jVRI.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dn1c79TX.js",
 "./assets/HoodPage-CwyQqShU.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D1wf_TlQ.js",
 "./assets/InteriorEditor-B1zRy-wF.js",
 "./assets/JobDetailsBox-DqOOq6cI.js",
 "./assets/LabelSheets-CiGq2Z9P.js",
 "./assets/MachineSetup-U7NGtQ47.js",
 "./assets/MatchOverlay-DPYs3K1L.js",
 "./assets/MaterialSwap-Bwh8FrVU.js",
 "./assets/MeasureRoom-JcXA2ZhW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-DBYjmJ8r.js",
 "./assets/NotComplete-z6TkLpU8.js",
 "./assets/OrdersView-BDnpUuM-.js",
 "./assets/PartPicture-CAqVzYC6.js",
 "./assets/PatternDialog-Ce2jtcgW.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DaO-sE3H.js",
 "./assets/PurchasePanel-UD8GUCLw.js",
 "./assets/QuoteDialog-C69FDSCq.js",
 "./assets/ReportDialog-CG6AjvJY.js",
 "./assets/RevisionsPanel-CdVwJhIp.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bt5RNwuZ.js",
 "./assets/RoomPanel-Dcc3yWwE.js",
 "./assets/RoomPlan-y_GKPlVk.js",
 "./assets/RunSheets-G2WOVQjS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-7ZnxRnJj.js",
 "./assets/SetUpCnc-a2BiPrBZ.js",
 "./assets/ShapeCard-cXJlRWeg.js",
 "./assets/ShapeMark-C20TUcvS.js",
 "./assets/ShopDrawingsDialog-Ccq1J_N-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-zyDqqLeX.js",
 "./assets/ShortcutSheet-JQQCHktx.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-bBiLBJ5c.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BMFJx2yJ.js",
 "./assets/TallDoorsDialog-CkzPUxuH.js",
 "./assets/WallEditor-oLclZiMx.js",
 "./assets/WallElevation-zGEYlDdw.js",
 "./assets/WeekView-Dm4gOhKd.js",
 "./assets/WhatYouMake-DTkrbfJC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-WdxUEKrh.js",
 "./assets/backupRun-CNkr4QcT.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-BiJK7DUK.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-rkT5tYAL.js",
 "./assets/change-order-DShvTTm-.js",
 "./assets/changelog-Bjkj36ij.js",
 "./assets/cnc-DK7IqTsN.js",
 "./assets/commands-76T_ztsr.js",
 "./assets/commands-IQkzO8B-.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BXZzRzWE.js",
 "./assets/detail-D01tHflb.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BY9KxnmH.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-C6NQ3x2n.js",
 "./assets/index-C-W8wZ9t.js",
 "./assets/index-DFI0JJTE.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D6rahijM.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-Bv47a2fh.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CTkXD7Xd.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-n6CSCFan.js",
 "./assets/pattern-IOHtuC3y.js",
 "./assets/photos-BB7UrEhG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BgoykvaQ.js",
 "./assets/plugins-Bf_Jsh7e.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CiZ7wAt0.js",
 "./assets/price-book-CQbLzGlC.js",
 "./assets/priceBookStore-CCKW6VMu.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BM3h-Jk0.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-u2GACT1-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Bftx7brx.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Di9fSEx_.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-4TCM4XeI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DL5DB_M6.js",
 "./assets/syncRun-BVMqx2DV.js",
 "./assets/syncStatus-BIv14gJm.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dp8NXLOb.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-S35o-mxg.js",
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
