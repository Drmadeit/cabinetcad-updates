// CabinetCAD 0.7.64: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.64-96cef6f7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CfCsv3Y7.js",
 "./assets/AccessoryPicker-DWth-aOo.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CgdZ3mdl.js",
 "./assets/ArrangeTools-CkJhxYMx.js",
 "./assets/AssistantPanel-CSCnALtF.js",
 "./assets/BackupPlace-BXUgYzUO.js",
 "./assets/BallparkDialog-DJiXZ4lj.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C70NL0Yp.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ZsSZrlr6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DExANbYF.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cf57nvVp.js",
 "./assets/CabinetDrawing-CLV5JhIW.js",
 "./assets/CabinetParts-B2Pui6g4.js",
 "./assets/CadImport-D95MVXFk.js",
 "./assets/CarveDialog-CYgtyqxw.js",
 "./assets/CheatSheet-mWDYAYSK.js",
 "./assets/CncPanel-ItAD-027.js",
 "./assets/CncQuoteDialog-1FKoqYos.js",
 "./assets/CommandBox-CIptfysB.js",
 "./assets/CommunityPanel-DPn1lVUq.js",
 "./assets/CutListView-BL6nXfbc.js",
 "./assets/CutViewer-BnfSpjWC.js",
 "./assets/DrawerBoxPage-BoVN1qi3.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-BldNMk-D.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CBrghEvr.js",
 "./assets/FeatureMenu-CzKGNq9G.js",
 "./assets/FitDialog-BAs4IDvb.js",
 "./assets/FixtureCard-DYl4F3fd.js",
 "./assets/FridgePanelDialog-OAyLW38T.js",
 "./assets/HardwarePicker-BLpnf7O5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DUx_7tZd.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-F5yJblA0.js",
 "./assets/InteriorEditor-BeSflsy6.js",
 "./assets/JobDetailsBox-Dk3cs32V.js",
 "./assets/LabelSheets-BwtqA4oS.js",
 "./assets/MachineSetup-CzJkS5qk.js",
 "./assets/MatchOverlay-CzZ6wGha.js",
 "./assets/MaterialSwap-h1w3ijZ1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-vxa95f3H.js",
 "./assets/Model3D-Bx_rQXTg.js",
 "./assets/MoneyViews-DnrVYJvy.js",
 "./assets/NotComplete-By9uMc9e.js",
 "./assets/OrdersView-C4UI10th.js",
 "./assets/PartPicture-CAv1-stw.js",
 "./assets/PatternDialog-kXFPhe0K.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Ds47AqEi.js",
 "./assets/PurchasePanel-CuVT7oN7.js",
 "./assets/QuoteDialog-eLo4-h4p.js",
 "./assets/ReportDialog-DkPh9Oyq.js",
 "./assets/RevisionsPanel-95ziIY3V.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BgaGbMsp.js",
 "./assets/RoomPanel-DfAoCfbW.js",
 "./assets/RoomPlan-CQacXfYz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-xyfaTg_Z.js",
 "./assets/SawPlanView-mh34OI06.js",
 "./assets/SetUpCnc-DExAS52V.js",
 "./assets/ShapeCard-DCi8W6XX.js",
 "./assets/ShapeMark-CbtjQtfD.js",
 "./assets/ShopDrawingsDialog-DYODjd25.js",
 "./assets/ShopFloor-FmvAwT8V.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Bvr5XfVt.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-u0SNSo9s.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DVnu2Sh8.js",
 "./assets/TallDoorsDialog-CZjKY6ey.js",
 "./assets/WallEditor-DR2iIGQm.js",
 "./assets/WallElevation-D9dLaZHJ.js",
 "./assets/WeekView-qkDxLkf0.js",
 "./assets/WhatYouMake-Ll6QoQ82.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C-3_D2ou.js",
 "./assets/backupRun-C-mDPXFJ.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CLWn2ktB.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DHGktqSv.js",
 "./assets/change-order-3ZxJXfse.js",
 "./assets/changelog-IQdEoNGz.js",
 "./assets/cnc-D6VL3tLm.js",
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
 "./assets/drawnStockNow-BinNMzsC.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BDjGhXlc.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-B6fKGHcs.js",
 "./assets/index-CjG7uwkW.css",
 "./assets/index-DDhpTTad.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-PYUIYg3q.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DTE_qFYz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Dpp71mpx.js",
 "./assets/outlinesOut-DOVU9Jyy.js",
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
 "./assets/plugins-DCTavjFf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-HkckmmZb.js",
 "./assets/price-book-DPoTUI35.js",
 "./assets/priceBookStore-CnMf4Wva.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bl2S2iCB.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bwxh_kxO.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-De_jgGbI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DDBOtUEc.js",
 "./assets/syncRun-C3R0wdYM.js",
 "./assets/syncStatus-CVnjeW7r.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CRVNvOpb.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bms7kENM.js",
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
