// CabinetCAD 0.7.11: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.11-9eb61752";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BLakhbRM.js",
 "./assets/AccessoryPicker-Cwg1IIGz.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-COdpyPWs.js",
 "./assets/ArrangeTools-n0Ffyl_i.js",
 "./assets/AssistantPanel-OcNEK9gs.js",
 "./assets/BackupPlace-DSTwTh5L.js",
 "./assets/BallparkDialog-BQUMsR80.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ClcFOeY5.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BoVA2grg.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-D0AtRknv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dtow7vJ1.js",
 "./assets/CabinetDrawing-BFVhnbY6.js",
 "./assets/CabinetParts-V2p4Txsw.js",
 "./assets/CadImport-DV-kwBFm.js",
 "./assets/CarveDialog-DWEIbhGc.js",
 "./assets/CheatSheet-C-A2ldQs.js",
 "./assets/CncPanel-BBNctHXU.js",
 "./assets/CncQuoteDialog-DpBqlJ5H.js",
 "./assets/CommandBox-Cw13fE_u.js",
 "./assets/CommunityPanel-B8tWVZiJ.js",
 "./assets/CutListView-DGDaV1_w.js",
 "./assets/CutViewer-DciJE42W.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DHlK788v.js",
 "./assets/DrawingSet-DlBGVavu.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BJs3CjRk.js",
 "./assets/FeatureMenu-BjMosy09.js",
 "./assets/FitDialog-C5zaQfN0.js",
 "./assets/FixtureCard-N-J3U3Nn.js",
 "./assets/FridgePanelDialog-BVhRDgQF.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CSHUbARt.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DOnlTjbG.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DmdPYxGJ.js",
 "./assets/InteriorEditor-BHc8p6RO.js",
 "./assets/JobDetailsBox-uEcsjl7h.js",
 "./assets/LabelSheets-Cq529-lF.js",
 "./assets/MachineSetup-BoeS6Q35.js",
 "./assets/MatchOverlay-DfIo0UBr.js",
 "./assets/MaterialSwap-BlBwuT-Y.js",
 "./assets/MeasureRoom-CwQQQLzh.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B4uw1Xjt.js",
 "./assets/MoneyViews-NvL3yi49.js",
 "./assets/NotComplete-CuAQ1UlQ.js",
 "./assets/OrdersView-CSXpffEn.js",
 "./assets/PartPicture-DzeFBtz8.js",
 "./assets/PatternDialog-BPBpfOxu.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D9ECog9k.js",
 "./assets/PurchasePanel-C9rUvMNv.js",
 "./assets/QuoteDialog-BbZPZDzl.js",
 "./assets/ReportDialog-DgV-mlEh.js",
 "./assets/RevisionsPanel-DsSbXY4s.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CBmpRUSz.js",
 "./assets/RoomPanel-CmSimCps.js",
 "./assets/RoomPlan-vyQoX42V.js",
 "./assets/RunSheets-Dokx-5_k.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DpWCxx5s.js",
 "./assets/SetUpCnc-PADm0BLz.js",
 "./assets/ShapeCard-DGrOejAc.js",
 "./assets/ShapeMark-DFJJaR04.js",
 "./assets/ShopDrawingsDialog-CpSwkQcy.js",
 "./assets/ShopFloor-0FFUqmgh.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DhWL9N2O.js",
 "./assets/SignOffDialog-ByF-VMnS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BgBDT6x5.js",
 "./assets/TallDoorsDialog-B8IMbrqM.js",
 "./assets/WallEditor-D41JR_Fa.js",
 "./assets/WallElevation-CjmZ_t9V.js",
 "./assets/WeekView-CpG4DRrr.js",
 "./assets/WhatYouMake-BwuEOZM0.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-D3PtSqrW.js",
 "./assets/backupRun-BVEIFTkE.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BgxWKHbC.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-5tlESm_h.js",
 "./assets/change-order-0hicVE3g.js",
 "./assets/changelog-DnPfd65x.js",
 "./assets/cnc-nMTV0hUv.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-Bp5b3WxN.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-8WWQDNww.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CN7bpkfl.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-BuVNswDM.js",
 "./assets/index-CKhTuQxM.css",
 "./assets/index-Cm9R_uQI.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-uHzfPZMf.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Dmjj1XJe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-BaTNqLWh.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Wo90X96B.js",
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
 "./assets/plugins-RVuZYeBy.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BLjO4tZ6.js",
 "./assets/price-book-D1s71-GY.js",
 "./assets/priceBookStore-BDB-LQPb.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BE6IQnMQ.js",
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
 "./assets/shopViews-DWZ92kJ-.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DZuSOAgq.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BnQggfth.js",
 "./assets/syncRun-BvQ03a87.js",
 "./assets/syncStatus-DOeL7UZc.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CtkYY0uk.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-AFnAwYmm.js",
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
