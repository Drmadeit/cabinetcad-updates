// CabinetCAD 0.7.38: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.38-809fbe73";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CR9OJBag.js",
 "./assets/AccessoryPicker-DJguBgcr.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B33VJBnr.js",
 "./assets/ArrangeTools-CBrlMf4l.js",
 "./assets/AssistantPanel-C9A8_RsK.js",
 "./assets/BackupPlace-0xITJQ06.js",
 "./assets/BallparkDialog-BtqvK_4N.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DX3jJInF.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DKz2UiSw.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Bb9u7Ad5.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-TIcu3ZZv.js",
 "./assets/CabinetDrawing-CNFuBiDv.js",
 "./assets/CabinetParts-K1A6yBMG.js",
 "./assets/CadImport-Dn0wgFGr.js",
 "./assets/CarveDialog-tQmaDkCB.js",
 "./assets/CheatSheet-BAlqM6cH.js",
 "./assets/CncPanel-DqLCHx9X.js",
 "./assets/CncQuoteDialog-qZbVh3JC.js",
 "./assets/CommandBox-B9h6IaLX.js",
 "./assets/CommunityPanel-BnT78DA_.js",
 "./assets/CutListView-CrxNAn8Z.js",
 "./assets/CutViewer-B6rr0SbB.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-D_oKvhzu.js",
 "./assets/DrawingSet-rPIB5JeO.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dp-3Rvj1.js",
 "./assets/FeatureMenu-DALuA-0h.js",
 "./assets/FitDialog-Cvj8W2xR.js",
 "./assets/FixtureCard-C_kw0rXH.js",
 "./assets/FridgePanelDialog-BrSaHONw.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DhIC6SSn.js",
 "./assets/HoodPage-CTHyfS-n.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-XGx2ZQm4.js",
 "./assets/InteriorEditor-Bb1ViXmK.js",
 "./assets/JobDetailsBox-BXSEZAPQ.js",
 "./assets/LabelSheets-oi1FJHaB.js",
 "./assets/MachineSetup-0pZiHyJk.js",
 "./assets/MatchOverlay-DgI49xQI.js",
 "./assets/MaterialSwap-VvltQJwJ.js",
 "./assets/MeasureRoom-DdQgB5En.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D_tNKBTP.js",
 "./assets/MoneyViews-D3Z5xv1r.js",
 "./assets/NotComplete-CizmjaTU.js",
 "./assets/OrdersView-YVkWPHiE.js",
 "./assets/PartPicture-GDOj9sYD.js",
 "./assets/PatternDialog-BCIjwi_m.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BgtG83DM.js",
 "./assets/PurchasePanel-C7txjDhW.js",
 "./assets/QuoteDialog-NlQKT0zD.js",
 "./assets/ReportDialog-DCLsJvat.js",
 "./assets/RevisionsPanel-DHVZbeFG.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CaC_KkeA.js",
 "./assets/RoomPanel-CqvnqLC9.js",
 "./assets/RoomPlan-D6r-CdxB.js",
 "./assets/RunSheets-DG635DHz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BNtqKs57.js",
 "./assets/SetUpCnc-YHQaH3e4.js",
 "./assets/ShapeCard-LLp_6q17.js",
 "./assets/ShapeMark-BRYGZSVl.js",
 "./assets/ShopDrawingsDialog-DYbttQkr.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-lqrIdtak.js",
 "./assets/ShortcutSheet-BVZ1WEM1.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DW9UoxON.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BPlMyoQt.js",
 "./assets/TallDoorsDialog-KGEmsD-V.js",
 "./assets/WallEditor-CzZx-IjW.js",
 "./assets/WallElevation-D5jXyxrd.js",
 "./assets/WeekView-85xiXrcU.js",
 "./assets/WhatYouMake-BSTdFjau.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DfZl0uL-.js",
 "./assets/backupRun-DdaQGnDw.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BOHFLh83.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CyQpAAKp.js",
 "./assets/change-order-C4y7zoMQ.js",
 "./assets/changelog-D9cwUNJG.js",
 "./assets/cnc-2tgGm9pe.js",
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
 "./assets/drawnStockNow-VF_8uP1c.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BrZwUbfd.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-lGX3Ny8I.js",
 "./assets/index-CnsU26oS.css",
 "./assets/index-TRcHejpL.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-zPXUTvaF.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Dze8E_qS.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CrF2y8Yv.js",
 "./assets/outlinesOut-CZk7muvB.js",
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
 "./assets/plugins-CLTC6hxr.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DFKoLrkA.js",
 "./assets/price-book-DI3oCR42.js",
 "./assets/priceBookStore-B35RJcHo.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-A8e0U5Sp.js",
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
 "./assets/shopViews-DwzLM6RB.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CQn2RAqg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-pNFufTq-.js",
 "./assets/syncRun-m-qjmVRn.js",
 "./assets/syncStatus-BwOTKoj0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BTnG5ao6.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BAEt600i.js",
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
