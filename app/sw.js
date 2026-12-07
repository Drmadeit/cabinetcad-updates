// CabinetCAD 0.7.65: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.65-82b5eada";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-KIB9Eub0.js",
 "./assets/AccessoryPicker-BnhxaZzW.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CMs2lp0J.js",
 "./assets/ArrangeTools-DxWzvVkR.js",
 "./assets/AssistantPanel-BHT0xOqS.js",
 "./assets/BackupPlace-lpZrWGiA.js",
 "./assets/BallparkDialog-JvkgaDXy.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C7KpRvsD.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BnsMk8xW.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CLX4055P.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BXmIRKCO.js",
 "./assets/CabinetDrawing-Brz0JmNl.js",
 "./assets/CabinetParts-WZWgG0tR.js",
 "./assets/CadImport-CUsq-pnW.js",
 "./assets/CarveDialog-D79Bq6oq.js",
 "./assets/CheatSheet-CbiHffiS.js",
 "./assets/CncPanel-nBVhJfIp.js",
 "./assets/CncQuoteDialog-B9bzHwsr.js",
 "./assets/CommandBox-lbasK9O2.js",
 "./assets/CommunityPanel-BSdIR1SI.js",
 "./assets/CutListView-DULOyI8I.js",
 "./assets/CutViewer-CgM6lfrD.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DV12y7UK.js",
 "./assets/DrawingSet-CjMUOMw6.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CJ5iTQ_d.js",
 "./assets/FeatureMenu-vOTa6r13.js",
 "./assets/FitDialog-DLHDTR4h.js",
 "./assets/FixtureCard-WP2MKrVF.js",
 "./assets/FridgePanelDialog-BSGakKof.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DhII8ETl.js",
 "./assets/HoodPage-BFY5CLap.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-B4mAlyPF.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-B0mgNyl3.js",
 "./assets/JobDetailsBox-CagtsPOj.js",
 "./assets/LabelSheets-CdhI4F5x.js",
 "./assets/MachineSetup-BsRR9TBv.js",
 "./assets/MatchOverlay-CU7-565a.js",
 "./assets/MaterialSwap-CCKqRxYZ.js",
 "./assets/MeasureRoom-CjTQZRFG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CDNhiosV.js",
 "./assets/MoneyViews-m4a9zqPC.js",
 "./assets/NotComplete-CNlGamq4.js",
 "./assets/OrdersView-DELpEiIh.js",
 "./assets/PartPicture-G0GuBNbp.js",
 "./assets/PatternDialog-BPFYNRX5.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BgTSwbAn.js",
 "./assets/PurchasePanel-C9d0crO4.js",
 "./assets/QuoteDialog-BekJcbSc.js",
 "./assets/ReportDialog-azh8d2Y7.js",
 "./assets/RevisionsPanel-DkiTYlBO.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D_HiArF_.js",
 "./assets/RoomPanel-D6yZBi9o.js",
 "./assets/RoomPlan-D5wbaLGQ.js",
 "./assets/RunSheets-CT1pMOKY.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cv44YS-K.js",
 "./assets/SetUpCnc-Zwo262JY.js",
 "./assets/ShapeCard-CXtRlu-W.js",
 "./assets/ShapeMark-OGiUhDmz.js",
 "./assets/ShopDrawingsDialog-CMHeEKRT.js",
 "./assets/ShopFloor-BVoNpvtz.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DEyxwIuU.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CVEmtpP4.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DD-QEZ4C.js",
 "./assets/TallDoorsDialog-CMwjY1Ng.js",
 "./assets/WallEditor-bUU0UjR_.js",
 "./assets/WallElevation-DnILbku-.js",
 "./assets/WeekView-CkdDGr9p.js",
 "./assets/WhatYouMake-Cp5ckCK9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CH7yP8xU.js",
 "./assets/backupRun-9lKmxu3U.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-D8splFVi.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D5r6v21_.js",
 "./assets/change-order-C_RhKA0k.js",
 "./assets/changelog-0Ou1PaGa.js",
 "./assets/cnc-DKF-QvfE.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-X1krba1Q.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CFjmZSLb.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-aYgorCaW.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-D931FGjV.js",
 "./assets/index-CQ4O7I04.js",
 "./assets/index-CjG7uwkW.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CAg8OPxq.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BFqLRxzZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CYVHzfeh.js",
 "./assets/outlinesOut-CtlKxjp4.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-Qoay5UoW.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-EsxBc6nw.js",
 "./assets/price-book-sVWptxh0.js",
 "./assets/priceBookStore-Bk1ZKsZS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CPYmuI9M.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DpJ41Pm3.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-BLN3zAT0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DSMa6FSB.js",
 "./assets/syncRun-D9qWsQ7R.js",
 "./assets/syncStatus-DDudTN2F.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D-4pbJ3d.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DfZsgwhd.js",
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
