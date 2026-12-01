// CabinetCAD 0.6.75: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.75-a21ecf52";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-C8bPDdWF.js",
 "./assets/AccountPlace-DxhXnXIp.js",
 "./assets/AssistantPanel-CMs2jof-.js",
 "./assets/BackupPlace-B7PVMc3L.js",
 "./assets/BallparkDialog-CYSChTp5.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DFagpWYe.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CDkCyz6y.js",
 "./assets/BuilderShell-DB2QIsxW.js",
 "./assets/BuilderShell-DtGPKepX.css",
 "./assets/BuildersPage-BjGGpMVt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BPsf2_GM.js",
 "./assets/CabinetDrawing-CHYiToGy.js",
 "./assets/CabinetParts-DSuu7xNS.js",
 "./assets/CadImport-DnO7WNId.js",
 "./assets/CarveDialog-B72_J2P4.js",
 "./assets/CheatSheet-CyDgo6jv.js",
 "./assets/CncPanel-1jmc7toB.js",
 "./assets/CommandBox-C6J__-8z.js",
 "./assets/CommunityPanel-CoFhiMKT.js",
 "./assets/CutListView-DBq_ab4E.js",
 "./assets/CutViewer-Cc_oNo00.js",
 "./assets/DrawerBoxPage-CtDtI3Ut.js",
 "./assets/DrawerBoxPage-DEWi7r_A.css",
 "./assets/DrawingSet-wBS70Exk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CxLzdlbE.js",
 "./assets/FeatureMenu-BA2SbxFI.js",
 "./assets/FitDialog-Dbo5zU5P.js",
 "./assets/FixtureCard-COyLhqtd.js",
 "./assets/FridgePanelDialog-xzbprv2P.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cmokzlo6.js",
 "./assets/HoodPage-BT3JAgRP.css",
 "./assets/HoodPage-B_fZvW0W.js",
 "./assets/HoodShapes-CqRz04Iz.js",
 "./assets/InstallPacket--jwBWnV-.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DKsFTgHj.js",
 "./assets/JobDetailsBox-C0QFBWFo.js",
 "./assets/LabelSheets-CT2D4hkI.js",
 "./assets/MachineSetup-CdRq4vT8.js",
 "./assets/MatchOverlay-BuMunkJ9.js",
 "./assets/MaterialSwap-DorLN5Ld.js",
 "./assets/MeasureRoom-7K5ZlYTT.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-qPIltj6M.js",
 "./assets/NotComplete-BNX9DiAG.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-DsAot6i7.js",
 "./assets/PartPicture-n3fX8nW1.js",
 "./assets/PatternDialog-DQseoZsx.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BlvZ48fE.js",
 "./assets/PurchasePanel-BdDm2itP.js",
 "./assets/QuoteDialog-BxyBTBh-.js",
 "./assets/ReportDialog-Bn-2GQvT.js",
 "./assets/RevisionsPanel-BTVfJqDG.js",
 "./assets/Room3D-DmgRd3uC.js",
 "./assets/RoomPanel-BKv6gurL.js",
 "./assets/RoomPlan-B0OZprjd.js",
 "./assets/RunSheets-DRmRFn4j.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BfsMJbak.js",
 "./assets/SetUpCnc-CrI-tpOK.js",
 "./assets/ShapeCard-BN4dl44E.js",
 "./assets/ShapeMark-DezKEMvF.js",
 "./assets/ShopDrawingsDialog-D3FkJJVQ.js",
 "./assets/ShopFloor-BTheKE7R.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BXQQAyp9.js",
 "./assets/SignOffDialog-B8V_E13x.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-pai3uhkl.js",
 "./assets/TallDoorsDialog-ftSewcQk.js",
 "./assets/WallEditor-DC3uPW55.js",
 "./assets/WallElevation-DUH86tXi.js",
 "./assets/WeekView-CJV8Eha1.js",
 "./assets/WhatYouMake-CCOGMypy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-oR9vCs2E.js",
 "./assets/backupRun-CTlQ_M8O.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-CT6q_Gzj.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-VWWL7T7Q.js",
 "./assets/change-order-rxTEjatq.js",
 "./assets/changelog-DYXGipFD.js",
 "./assets/cnc-C06vDnGf.js",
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
 "./assets/drawnStockNow-B3CQnjCz.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-Cu_xlf3S.js",
 "./assets/hoodParts-DebBruVq.js",
 "./assets/index-CjegUHqb.css",
 "./assets/index-DgQSKRg3.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BA2olR9L.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-CgZ_Tb-I.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DKvO-pMr.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-D1_aIpEU.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-n6CSCFan.js",
 "./assets/pattern-IOHtuC3y.js",
 "./assets/photos-BB7UrEhG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BgoykvaQ.js",
 "./assets/plugins-C-jqRV6X.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B3kgQuz7.js",
 "./assets/price-book-BuBKOvHC.js",
 "./assets/priceBookStore-TVtVIH2e.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BLAQin4v.js",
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
 "./assets/shopViews-RJVlk6Yf.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-CfIYlieT.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-6eeB9tT5.js",
 "./assets/syncRun-D2PZkiZe.js",
 "./assets/syncStatus-BbVCCDin.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DUgpHWp1.js",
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
