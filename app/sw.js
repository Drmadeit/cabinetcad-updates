// CabinetCAD 0.6.95: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.95-f512750b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dwj3r6vs.js",
 "./assets/AccessoryPicker-MKzjAPLi.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DEwDcns-.js",
 "./assets/ArrangeTools-BjRX1uok.js",
 "./assets/AssistantPanel-D2CdHHOs.js",
 "./assets/BackupPlace-CyGM7NbV.js",
 "./assets/BallparkDialog-n_9bZ8kh.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CnSyJICd.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CsqfldTx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DekPNtn9.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-s8brEUdm.js",
 "./assets/CabinetDrawing-8Ua70r8D.js",
 "./assets/CabinetParts-BDi31Z4N.js",
 "./assets/CadImport-LmzlpQkz.js",
 "./assets/CarveDialog-CmcLdUxN.js",
 "./assets/CheatSheet-BDFgodxR.js",
 "./assets/CncPanel-RBmsn3S2.js",
 "./assets/CommandBox-B_AXedP_.js",
 "./assets/CommunityPanel-D0OTBkLL.js",
 "./assets/CutListView-CQPasXwD.js",
 "./assets/CutViewer-x24TGF6W.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-C_T9bOJc.js",
 "./assets/DrawingSet-DCbPeHwG.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CiHEo1QM.js",
 "./assets/FeatureMenu-DowmC2k5.js",
 "./assets/FitDialog-DScdJCib.js",
 "./assets/FixtureCard-xRkZZB84.js",
 "./assets/FridgePanelDialog-LAL_9np_.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dg2UtaKx.js",
 "./assets/HoodPage-DPoMLV0Q.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-BNRXCIe4.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BblO--Cs.js",
 "./assets/JobDetailsBox-DbHBGzsN.js",
 "./assets/LabelSheets-Dck2S1pw.js",
 "./assets/MachineSetup-DXr6wpKa.js",
 "./assets/MatchOverlay-BlJCvPfa.js",
 "./assets/MaterialSwap-jgxFnHoT.js",
 "./assets/MeasureRoom-CO9JQfIR.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-DJWMsUDw.js",
 "./assets/NotComplete-C3scBlUX.js",
 "./assets/OrdersView-yIuAPepl.js",
 "./assets/PartPicture-DH2uOd4R.js",
 "./assets/PatternDialog-ER_THDSY.js",
 "./assets/Photos-B1_DYmuE.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-_LOSa7gv.js",
 "./assets/QuoteDialog-DyM9nzMp.js",
 "./assets/ReportDialog--bKspmWR.js",
 "./assets/RevisionsPanel-BllrZRYG.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BVwMRDF5.js",
 "./assets/RoomPanel-E2zDPMTz.js",
 "./assets/RoomPlan-jUgHjEaf.js",
 "./assets/RunSheets-BFObOqbP.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DQ911jep.js",
 "./assets/SetUpCnc-CEEI2FVx.js",
 "./assets/ShapeCard-vn_EI5NG.js",
 "./assets/ShapeMark-bPBHxylw.js",
 "./assets/ShopDrawingsDialog-BnKmupbV.js",
 "./assets/ShopFloor-CbBrJsPf.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-D5AIhS-y.js",
 "./assets/SignOffDialog-BkRJBAFT.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-oxn8zV8R.js",
 "./assets/TallDoorsDialog-CJOECNp8.js",
 "./assets/WallEditor-CV8nK4ce.js",
 "./assets/WallElevation-BwXAK5K1.js",
 "./assets/WeekView-B8b897Ug.js",
 "./assets/WhatYouMake-Dg2xpCBj.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DfXzuya-.js",
 "./assets/backupRun-BydkaKOX.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-B5zHiG1o.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BgcB5Zlu.js",
 "./assets/change-order-BIpCZXg4.js",
 "./assets/changelog-DyWzn8Wu.js",
 "./assets/cnc-C6rVBMui.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BCgosMqK.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-Dp3VfHI_.js",
 "./assets/index-B9_DaCIy.js",
 "./assets/index-BXqVDfxT.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C6OToH2r.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DRQK_N2K.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DoeNKZwy.js",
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
 "./assets/plugins-BpxxjrJc.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DJpThdqd.js",
 "./assets/price-book-DW2aoPDs.js",
 "./assets/priceBookStore-CY9DRplx.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DothzxIU.js",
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
 "./assets/shopViews-G74pPZV_.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CsZRWfne.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CmSGpwb2.js",
 "./assets/syncRun-C3xiwOd0.js",
 "./assets/syncStatus-C_M8fWie.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-5oMb90yw.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B9dispMw.js",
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
