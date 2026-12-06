// CabinetCAD 0.7.46: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.46-633feaf5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C9gHSDIk.js",
 "./assets/AccessoryPicker-EtfrPUyY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DaTiHw95.js",
 "./assets/ArrangeTools-CRdbJ8uA.js",
 "./assets/AssistantPanel-CI4OBDmB.js",
 "./assets/BackupPlace-Zuk0ZPB9.js",
 "./assets/BallparkDialog-Dd6vMSEl.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CxpUeocz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-i6kN5R0w.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-kxI3SRl6.js",
 "./assets/BuiltInDialog-Ceqzn8Wj.js",
 "./assets/CabinetDrawing-CAoEoLMP.js",
 "./assets/CabinetParts-lA_-opdY.js",
 "./assets/CadImport-DrkDANc6.js",
 "./assets/CarveDialog-CN_ugTQh.js",
 "./assets/CheatSheet-fiAO0LzB.js",
 "./assets/CncPanel-5rjwB0jM.js",
 "./assets/CncQuoteDialog-Det9TFTR.js",
 "./assets/CommandBox-1g6bjPoJ.js",
 "./assets/CommunityPanel-BRXDUS4c.js",
 "./assets/CutListView-wvZG_kIa.js",
 "./assets/CutViewer-hYVR-bFT.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Cb8OGFWK.js",
 "./assets/DrawingSet-Dxag5Sek.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B1HWq_yt.js",
 "./assets/FeatureMenu-Bwu6LF8s.js",
 "./assets/FitDialog-CVcKiMX1.js",
 "./assets/FixtureCard-Clbn3cBu.js",
 "./assets/FridgePanelDialog-Dr7z-9sB.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BhGlY8Ln.js",
 "./assets/HoodPage-4ute8Mx5.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-B__yjI3s.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C_RsiFon.js",
 "./assets/JobDetailsBox-Q_p_doHf.js",
 "./assets/LabelSheets-DEbcj2aL.js",
 "./assets/MachineSetup-CkQt02cX.js",
 "./assets/MatchOverlay-CR7Zk7MN.js",
 "./assets/MaterialSwap-ik0mqZU4.js",
 "./assets/MeasureRoom-BBz_Nl49.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BN4ms4Dq.js",
 "./assets/MoneyViews-D7orjoET.js",
 "./assets/NotComplete-CWcgmi9O.js",
 "./assets/OrdersView-CJXrhCWd.js",
 "./assets/PartPicture-ej7LeBEj.js",
 "./assets/PatternDialog-WpemuxrC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BMB29ilW.js",
 "./assets/PurchasePanel-xv1BnACI.js",
 "./assets/QuoteDialog-BNoLwxPt.js",
 "./assets/ReportDialog-Ct1jjCnL.js",
 "./assets/RevisionsPanel-Cwc66wRh.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DNWHyP_4.js",
 "./assets/RoomPanel-D-K-vok6.js",
 "./assets/RoomPlan-B0v6axBN.js",
 "./assets/RunSheets-BRN4NGHk.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-5GK_ASqs.js",
 "./assets/SetUpCnc-Bkz4ELDn.js",
 "./assets/ShapeCard-CbGpkkSm.js",
 "./assets/ShapeMark-BZ5L3Jia.js",
 "./assets/ShopDrawingsDialog-BN6coawq.js",
 "./assets/ShopFloor-BGgbQ00k.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DgVMjwko.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-xV-EZGAs.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B1cIgBnT.js",
 "./assets/TallDoorsDialog-D_6__ZkI.js",
 "./assets/WallEditor-Du5OnXTB.js",
 "./assets/WallElevation-CR7Y4I5G.js",
 "./assets/WeekView-AnyMybFU.js",
 "./assets/WhatYouMake-C0N64sPq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BE8T1UhC.js",
 "./assets/backupRun-Dg_GeGx6.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-Be7Zasox.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DXbQqF0u.js",
 "./assets/change-order-BEijVt_p.js",
 "./assets/changelog-C18xIKAm.js",
 "./assets/cnc-NlR-1cnc.js",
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
 "./assets/drawnStockNow-C7Et0jK8.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BbqYNQLl.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DaZmxScv.js",
 "./assets/index-Bio0qtY3.css",
 "./assets/index-jMWLlnxG.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CnuP9u3Y.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CYfQ0uRo.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BE77SGEb.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B5Yo8q7x.js",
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
 "./assets/plugins-BxnK5Jjf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-BIeQalId.js",
 "./assets/price-fY15Dhrr.js",
 "./assets/priceBookStore-DaXPORin.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B1d5oalC.js",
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
 "./assets/shopViews-Di-ca832.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DA1iv-hf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DvlY3GqY.js",
 "./assets/syncRun-CgLKZaA5.js",
 "./assets/syncStatus-B1LOuhg_.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DfJMwSD-.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DHD5qPDx.js",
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
