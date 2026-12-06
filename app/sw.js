// CabinetCAD 0.7.28: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.28-15c35106";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DPcAvZ9i.js",
 "./assets/AccessoryPicker-BHM9wPj7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BojFsPVu.js",
 "./assets/ArrangeTools-CrX2EY29.js",
 "./assets/AssistantPanel-Dwo-9Tga.js",
 "./assets/BackupPlace-BXyaUEWh.js",
 "./assets/BallparkDialog-BuQaQTL5.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BjNw3a2I.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cc6F4j1E.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C1L116rW.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DiTTJ0x6.js",
 "./assets/CabinetDrawing-GE9H_Y0J.js",
 "./assets/CabinetParts-CbH2NmyS.js",
 "./assets/CadImport-CPRhhHar.js",
 "./assets/CarveDialog-TLj-HQHK.js",
 "./assets/CheatSheet-BC_SGYb9.js",
 "./assets/CncPanel-e3O3Om6k.js",
 "./assets/CncQuoteDialog-DLPXjw-U.js",
 "./assets/CommandBox-rO7nw7rG.js",
 "./assets/CommunityPanel-BNUHezML.js",
 "./assets/CutListView-CEm-T-CQ.js",
 "./assets/CutViewer-8vxqUUCH.js",
 "./assets/DrawerBoxPage-C0ZTZbxV.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-r5qwz21J.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture--Dg6qP-b.js",
 "./assets/FeatureMenu-D3cf5mvu.js",
 "./assets/FitDialog-oHcAdcfP.js",
 "./assets/FixtureCard-DecjuA0Q.js",
 "./assets/FridgePanelDialog-ve-Yb09h.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DXN3uiiA.js",
 "./assets/HoodPage-BEIBPRyX.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D-gm63eT.js",
 "./assets/InteriorEditor-d9IAvK0x.js",
 "./assets/JobDetailsBox-DQD0z9HN.js",
 "./assets/LabelSheets-BoIy4W9B.js",
 "./assets/MachineSetup-YS05t5Wj.js",
 "./assets/MatchOverlay-DeGpLNhc.js",
 "./assets/MaterialSwap-Bhq-IizW.js",
 "./assets/MeasureRoom-CY1iLptq.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BiCNtjJI.js",
 "./assets/MoneyViews-CF0LqJkv.js",
 "./assets/NotComplete-DNymrZoh.js",
 "./assets/OrdersView-DLxiGN2n.js",
 "./assets/PartPicture-DgTEQYVM.js",
 "./assets/PatternDialog-DEjVgMWV.js",
 "./assets/Photos-B0AWyc5e.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CuuZHGX-.js",
 "./assets/QuoteDialog-c6lvGNdx.js",
 "./assets/ReportDialog-zxwzUb3G.js",
 "./assets/RevisionsPanel-vHt8Bq__.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DeLzFxQN.js",
 "./assets/RoomPanel-D9a-1S5j.js",
 "./assets/RoomPlan-D5ePYUhK.js",
 "./assets/RunSheets-TH1Do6sb.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BzZe95dZ.js",
 "./assets/SetUpCnc-W_Zrmi7Q.js",
 "./assets/ShapeCard-B8Lqv7Nz.js",
 "./assets/ShapeMark-BNppezqz.js",
 "./assets/ShopDrawingsDialog-Dm3pO8UA.js",
 "./assets/ShopFloor-BG7j0cQR.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-TbCPRIH7.js",
 "./assets/SignOffDialog-Bwy7DqQg.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BmuCOigH.js",
 "./assets/TallDoorsDialog-qISi3YH5.js",
 "./assets/WallEditor-C7tKQy9X.js",
 "./assets/WallElevation-Bh-70sw3.js",
 "./assets/WeekView-yYjsFx8n.js",
 "./assets/WhatYouMake-D3aBhP9r.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BR95IwaF.js",
 "./assets/backupRun-Bv5Zx2-R.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BHgzNz6R.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C16QJKju.js",
 "./assets/change-order-DxDB2tsQ.js",
 "./assets/changelog-BphvDkPq.js",
 "./assets/cnc-9gJDNU26.js",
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
 "./assets/drawnStockNow-DKk-pn5b.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DYBzVsue.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-COYQR_Xo.js",
 "./assets/index-OAKCiHW9.css",
 "./assets/index-jKjiY61W.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DaCffnf6.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-C26EmxpB.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-dQcU2eck.js",
 "./assets/outlinesOut-BcYdAoMQ.js",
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
 "./assets/plugins-DEEBERYU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BGz2H02y.js",
 "./assets/price-book-CcT5CcKQ.js",
 "./assets/priceBookStore-BV5wasXX.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DzYe8C8D.js",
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
 "./assets/shopViews-eGX8ITkV.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DdLM-EIQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-rN_E9Q7f.js",
 "./assets/syncRun-CAlGC7zN.js",
 "./assets/syncStatus-CJGUE_J7.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BtePPTpF.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-z4fEQjiG.js",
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
