// CabinetCAD 0.7.55: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.55-d64eb6be";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-jblyNEAA.js",
 "./assets/AccessoryPicker-DeLPpP0s.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BMIRbDxq.js",
 "./assets/ArrangeTools-dCKXfrrJ.js",
 "./assets/AssistantPanel-5liD80n8.js",
 "./assets/BackupPlace-BJ-SvsWp.js",
 "./assets/BallparkDialog-dI2vfwLg.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CgPlTdgu.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BQMMat6y.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-fU7RCXRC.js",
 "./assets/BuiltInDialog-Cnr4vQFx.js",
 "./assets/CabinetDrawing-BMUC_WZ-.js",
 "./assets/CabinetParts-CP0u5_hg.js",
 "./assets/CadImport-ANBIHk2B.js",
 "./assets/CarveDialog-CgHY34ze.js",
 "./assets/CheatSheet-Cizco3sc.js",
 "./assets/CncPanel-B2U_rIab.js",
 "./assets/CncQuoteDialog-DqoRW8iP.js",
 "./assets/CommandBox-BL4LlIwm.js",
 "./assets/CommunityPanel-C3rRiftJ.js",
 "./assets/CutListView-BLg--QCy.js",
 "./assets/CutViewer-B6P-ELHv.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DSxMm16M.js",
 "./assets/DrawingSet-PxxnH2KU.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-A2NV77Tu.js",
 "./assets/FeatureMenu-CCaZdclv.js",
 "./assets/FitDialog-DR_3G6XB.js",
 "./assets/FixtureCard-C5pWCLTr.js",
 "./assets/FridgePanelDialog-DsU8-j7v.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dy7QATSY.js",
 "./assets/HoodPage-CfB2Et0D.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-BHM1cdrC.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D4d_oJvA.js",
 "./assets/JobDetailsBox-BUkyHlN8.js",
 "./assets/LabelSheets-QsnWs30q.js",
 "./assets/MachineSetup-C0ytDcsd.js",
 "./assets/MatchOverlay-BRx7Gi8Y.js",
 "./assets/MaterialSwap-DkoloZMa.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-tWY9kA7p.js",
 "./assets/Model3D-mwtbdqxc.js",
 "./assets/MoneyViews-D0miZfZg.js",
 "./assets/NotComplete-D3DjQaRU.js",
 "./assets/OrdersView-DgIgqr52.js",
 "./assets/PartPicture-Cb5FL278.js",
 "./assets/PatternDialog-2IP_ERPr.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bn7uooz8.js",
 "./assets/PurchasePanel-BCjNA1Az.js",
 "./assets/QuoteDialog-DTRRlpmA.js",
 "./assets/ReportDialog-DxEIxg6W.js",
 "./assets/RevisionsPanel-r0wuHBqp.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CnU-3iGk.js",
 "./assets/RoomPanel-DMAQuV24.js",
 "./assets/RoomPlan-Dtz2DEbn.js",
 "./assets/RunSheets-CuS1MfO-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C17XtExk.js",
 "./assets/SetUpCnc-n9aGi9MJ.js",
 "./assets/ShapeCard-eUUgpR00.js",
 "./assets/ShapeMark-BNbzrPjD.js",
 "./assets/ShopDrawingsDialog-NF7gy2H7.js",
 "./assets/ShopFloor-BtrEQW2h.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CT6lW9KH.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-NQcwM6FY.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cm1FSK5n.js",
 "./assets/TallDoorsDialog-taWqzUXC.js",
 "./assets/WallEditor-DnDEumse.js",
 "./assets/WallElevation-ByyTxwnq.js",
 "./assets/WeekView-Dgk_rIE5.js",
 "./assets/WhatYouMake-Q-WXmWmY.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-ChFet-Pl.js",
 "./assets/backupRun-CSN7201a.js",
 "./assets/bad-spots-DR0vK-RK.js",
 "./assets/brep-UYQHlZNb.js",
 "./assets/build-sheet-dBMdaZHT.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Co54RqKg.js",
 "./assets/change-order-DuWxBaR_.js",
 "./assets/changelog-CBfr_UpO.js",
 "./assets/cnc-BVVjR6Im.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DKPZI0y5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-Brxx7lgl.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BQ8Agx5J.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BXk3Ufh3.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-CgLc9S08.js",
 "./assets/index-D2GhVN7-.js",
 "./assets/index-DFM-_FnA.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Di8O2vP4.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-lJP9Vfxl.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CudAJrS3.js",
 "./assets/outlinesOut-BMiAMyge.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BFdgc4Dn.js",
 "./assets/pattern-DIpbPPOC.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DIYXXn3e.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CAxKTKQh.js",
 "./assets/price-book-1PZAOKii.js",
 "./assets/priceBookStore-DDu-1bK_.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ClGsc3nj.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DH4ZiIWr.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D08tuM4N.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-R8HvFrnI.js",
 "./assets/sketchExport-DB3UILiL.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-8ICCMPBp.js",
 "./assets/syncRun--XscaKbW.js",
 "./assets/syncStatus-BPAxXY9c.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DD0mLKau.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BjlwnA82.js",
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
