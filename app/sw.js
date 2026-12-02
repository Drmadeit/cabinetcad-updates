// CabinetCAD 0.6.98: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.98-5d04c251";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DRAmgq9I.js",
 "./assets/AccessoryPicker-DE39FRKL.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-GCiyt4l2.js",
 "./assets/ArrangeTools--VET0npS.js",
 "./assets/AssistantPanel-DF96pGZm.js",
 "./assets/BackupPlace-Dnpl6HyW.js",
 "./assets/BallparkDialog-BAqZ_Byx.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DVa1udJw.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-XAV3XzgC.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-eiXh3N96.js",
 "./assets/BuiltInDialog-Bfk6CNKz.js",
 "./assets/CabinetDrawing-CFvo2vWX.js",
 "./assets/CabinetParts-D8fXFqGT.js",
 "./assets/CadImport-M6_DTlmX.js",
 "./assets/CarveDialog-CZ9HODp6.js",
 "./assets/CheatSheet-B_9Ln7nF.js",
 "./assets/CncPanel-BmwCrLs-.js",
 "./assets/CommandBox-D9xx26AD.js",
 "./assets/CommunityPanel-DLl8vSVy.js",
 "./assets/CutListView-BYUjjtBh.js",
 "./assets/CutViewer-DragZIjR.js",
 "./assets/DrawerBoxPage-C7mPyOG2.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DQlmGpWR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B2a8wP8P.js",
 "./assets/FeatureMenu-BtDcKBC-.js",
 "./assets/FitDialog-B5Tquo33.js",
 "./assets/FixtureCard-D0b6X8f5.js",
 "./assets/FridgePanelDialog-Benn6Ww_.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bl-lBGpV.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodPage-bqmnK66L.js",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-BoyRBInC.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D5hZ6U7I.js",
 "./assets/JobDetailsBox-R0gj1s9C.js",
 "./assets/LabelSheets-C2kdd2tF.js",
 "./assets/MachineSetup-Dvn61VZV.js",
 "./assets/MatchOverlay-b65NJRag.js",
 "./assets/MaterialSwap-ciEOow9-.js",
 "./assets/MeasureRoom-BMXL-2mz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-esMzt-fT.js",
 "./assets/NotComplete-DfY9dzNK.js",
 "./assets/OrdersView-Bw8qU5XV.js",
 "./assets/PartPicture-DPExWCz9.js",
 "./assets/PatternDialog-Cw2LXOEA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CtjKy6s2.js",
 "./assets/PurchasePanel-DSKTwROW.js",
 "./assets/QuoteDialog-D_-eOD12.js",
 "./assets/ReportDialog-D_z60ENG.js",
 "./assets/RevisionsPanel-p4bzSagA.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C3I7YxUc.js",
 "./assets/RoomPanel-BqxRqD7j.js",
 "./assets/RoomPlan-CxH_MRuO.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-ahMXWIVn.js",
 "./assets/SawPlanView-Bm4vKqnC.js",
 "./assets/SetUpCnc-CUt2-30z.js",
 "./assets/ShapeCard-i6Akxlx7.js",
 "./assets/ShapeMark-CLuPUhrJ.js",
 "./assets/ShopDrawingsDialog-BPP5gphY.js",
 "./assets/ShopFloor-DtER-K6A.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BlSHR9Jy.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DHJy9nKy.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DF6erOeu.js",
 "./assets/TallDoorsDialog-CZnAZxSu.js",
 "./assets/WallEditor-Oc1wqxqK.js",
 "./assets/WallElevation-D3Us48I0.js",
 "./assets/WeekView-OB1aXUpo.js",
 "./assets/WhatYouMake-DUuzhKZC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CTjc-z_l.js",
 "./assets/backupRun-aB6yow88.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-S1cnDQoo.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-TaR-Xs8m.js",
 "./assets/change-order-C_eqf4LE.js",
 "./assets/changelog-46t1Efwg.js",
 "./assets/cnc-BEQJS54y.js",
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
 "./assets/drawnStockNow-C8n6wKeH.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-hYyQlhte.js",
 "./assets/index-BXqVDfxT.css",
 "./assets/index-CQDcUUh6.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C3_-9fuq.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-D_EIx5tj.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DjAreFIK.js",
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
 "./assets/plugins-DzX1pmOJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DmqypOAm.js",
 "./assets/price-pIY2xwNt.js",
 "./assets/priceBookStore-oac_Me9i.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dgt3sdX9.js",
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
 "./assets/shopViews-DEHp8mpy.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DAebz-1n.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DFAsKJDz.js",
 "./assets/syncRun-OwzDF_8q.js",
 "./assets/syncStatus-YZwRxf8W.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BJaufOjh.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DA8tI_mF.js",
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
