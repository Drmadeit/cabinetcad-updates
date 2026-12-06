// CabinetCAD 0.7.42: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.42-0e09f460";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BdWgQ8ZS.js",
 "./assets/AccessoryPicker-DQ6mEwA4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BODagDhJ.js",
 "./assets/ArrangeTools-BiuDVLm9.js",
 "./assets/AssistantPanel-BGD_XRRa.js",
 "./assets/BackupPlace-HPQ4_lef.js",
 "./assets/BallparkDialog-C5ewlm_n.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CF7tZCzD.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DQ8A0xNY.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BtxOv6e0.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BEj7HeIK.js",
 "./assets/CabinetDrawing-Cwu3eHHl.js",
 "./assets/CabinetParts-BLE0ug9V.js",
 "./assets/CadImport-4Kkn8qLB.js",
 "./assets/CarveDialog-CLPJ-aog.js",
 "./assets/CheatSheet-CT3hHVoh.js",
 "./assets/CncPanel-DhIGvzLC.js",
 "./assets/CncQuoteDialog-DT2fVvxD.js",
 "./assets/CommandBox-BV-ejZyw.js",
 "./assets/CommunityPanel-Bh7adkug.js",
 "./assets/CutListView-Yc4CN13l.js",
 "./assets/CutViewer-BSrz0kpt.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DBtg30gD.js",
 "./assets/DrawingSet-7wC_37Jp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BEVzJmGP.js",
 "./assets/FeatureMenu-ve5GGP5V.js",
 "./assets/FitDialog-C674JGbd.js",
 "./assets/FixtureCard-DGTjDw1k.js",
 "./assets/FridgePanelDialog-CFo-rup7.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BYI_013P.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DB4ZHKl5.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DpQDL4WU.js",
 "./assets/InteriorEditor-NSbAkJdF.js",
 "./assets/JobDetailsBox-CsdbjCMM.js",
 "./assets/LabelSheets-lq81p4OG.js",
 "./assets/MachineSetup-DX6a5vS5.js",
 "./assets/MatchOverlay-BoOAuji7.js",
 "./assets/MaterialSwap-DjTKCo2h.js",
 "./assets/MeasureRoom-DR4CsQ9j.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ySD3b8qB.js",
 "./assets/MoneyViews-D3rM84Cb.js",
 "./assets/NotComplete-CSAqRsSn.js",
 "./assets/OrdersView-DcbZZm7p.js",
 "./assets/PartPicture-CX7qWP7_.js",
 "./assets/PatternDialog-CfS5JB1V.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-muiw_VQS.js",
 "./assets/PurchasePanel-mTKD-J5L.js",
 "./assets/QuoteDialog-D_cYb-uX.js",
 "./assets/ReportDialog-pAhlXjMo.js",
 "./assets/RevisionsPanel-DNFDrSsk.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CWP3umfb.js",
 "./assets/RoomPanel-BIZ1WPLH.js",
 "./assets/RoomPlan-CfAv7pAp.js",
 "./assets/RunSheets-BGxNMAR7.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DdOfhS5d.js",
 "./assets/SetUpCnc-hC8s_WK9.js",
 "./assets/ShapeCard-ilJlS83u.js",
 "./assets/ShapeMark-cJmgjWxC.js",
 "./assets/ShopDrawingsDialog-BCNa2zbR.js",
 "./assets/ShopFloor-Dq-7m5CD.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BCdyeQm7.js",
 "./assets/SignOffDialog-BOC41Hij.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Ct0-YizW.js",
 "./assets/TallDoorsDialog-BUGZnDgL.js",
 "./assets/WallEditor-Div7TDGT.js",
 "./assets/WallElevation-OEsbzgiQ.js",
 "./assets/WeekView-BaYEmJ4G.js",
 "./assets/WhatYouMake-lc0XtkvT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C-v2WZAA.js",
 "./assets/backupRun-CyfgyEpA.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-B4i1m1MM.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B5xJ_JXF.js",
 "./assets/change-order-B02go0Ng.js",
 "./assets/changelog-Ddg0wELy.js",
 "./assets/cnc-B0Cq5yht.js",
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
 "./assets/drawnStockNow-DR-DjoH3.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BBiBE4yh.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-FiQCAxy0.js",
 "./assets/index-C-Pxv5tP.js",
 "./assets/index-D_ObakT-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BCjETaYd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CkTJdpz3.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-yupvX-Oi.js",
 "./assets/outlinesOut-DIoaWkEF.js",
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
 "./assets/plugins-xG8aQTPs.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BOzUpQ8z.js",
 "./assets/price-book-BCibZeCJ.js",
 "./assets/priceBookStore-DgAL6UcO.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DN6mTriM.js",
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
 "./assets/shopViews-Sy_iwGDz.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-UuohUaCn.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D9GD7g3h.js",
 "./assets/syncRun-DN4o9Bpy.js",
 "./assets/syncStatus-C8msr8m0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BJQI9Hv0.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CqYVZ6X8.js",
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
