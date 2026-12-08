// CabinetCAD 0.7.76: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.76-9357107e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-SxcdlOPc.js",
 "./assets/AccessoryPicker-CEhXahPS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cv6aqn-R.js",
 "./assets/ArrangeTools-CVVrg-zd.js",
 "./assets/AssistantPanel-C5WUChM4.js",
 "./assets/BackupPlace-BRyDLUCT.js",
 "./assets/BallparkDialog-DOFdk0rc.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CA_7jjfL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DjJtgeqp.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DA2QHHwj.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-vESKNVsM.js",
 "./assets/CabinetDrawing-DhOQqb0c.js",
 "./assets/CabinetParts-XaAXWv9p.js",
 "./assets/CadImport-ZZScnjN6.js",
 "./assets/CarveDialog-CjVcN_xS.js",
 "./assets/CheatSheet-DVbKqU6q.js",
 "./assets/CncPanel-pqt0T23T.js",
 "./assets/CncQuoteDialog-iQu0KoUB.js",
 "./assets/CommandBox-tDTucoIS.js",
 "./assets/CommunityPanel-CmqNqAqQ.js",
 "./assets/CutListView-Cezys02k.js",
 "./assets/CutViewer-B45IuCTh.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DK28WWFl.js",
 "./assets/DrawingSet-BaVH20dX.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DSZHC76o.js",
 "./assets/FeatureMenu-CwS1-dr5.js",
 "./assets/FitDialog-DK14-nHj.js",
 "./assets/FixtureCard-DpQ_wPJ8.js",
 "./assets/FridgePanelDialog-C7jfUh0P.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CZcsdU37.js",
 "./assets/HoodPage-CadQ8e_I.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cig_tZie.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-8S45S5Do.js",
 "./assets/JobDetailsBox-OGAnUfdO.js",
 "./assets/LabelSheets-Bh0VozDc.js",
 "./assets/MachineSetup-C9NZRehA.js",
 "./assets/MatchOverlay-C7Sclzl6.js",
 "./assets/MaterialSwap-Bv7_yol1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-pv7O0Va2.js",
 "./assets/Model3D-BhlOZika.js",
 "./assets/MoneyViews-CK5Sy9LQ.js",
 "./assets/NotComplete-DkiImEMp.js",
 "./assets/OrdersView-DbPAj-tr.js",
 "./assets/PartPicture-CqhK5m9u.js",
 "./assets/PatternDialog-CwVekm1l.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Hm2QBPm0.js",
 "./assets/PurchasePanel-DW-Y1Kd1.js",
 "./assets/QuoteDialog-BjcZJkBl.js",
 "./assets/ReportDialog-WG6XGrYd.js",
 "./assets/RevisionsPanel-BUbuMyME.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DNluAW56.js",
 "./assets/RoomPanel-D-FzX9XE.js",
 "./assets/RoomPlan-Clpfsd15.js",
 "./assets/RunSheets-CgvX2nHm.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DtVJpE0l.js",
 "./assets/SetUpCnc-J0_2aXx2.js",
 "./assets/ShapeCard-DEsatGyV.js",
 "./assets/ShapeMark-8_XDGMbZ.js",
 "./assets/ShopDrawingsDialog-ClMPDtHH.js",
 "./assets/ShopFloor--PbGoJnD.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CldpUr1b.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dg8Ai-E3.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BgErTKM2.js",
 "./assets/TallDoorsDialog-zHiCasLY.js",
 "./assets/WallEditor-IusWTDBy.js",
 "./assets/WallElevation-CBlovAO9.js",
 "./assets/WeekView-B1Jf1KiP.js",
 "./assets/WhatYouMake-DQJBLFEf.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DcHDNV5C.js",
 "./assets/backupRun-DYOZ6UXW.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-Cul7SEQw.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B-DmbHfG.js",
 "./assets/change-order-D739Hyam.js",
 "./assets/changelog-ewRR6NjT.js",
 "./assets/cnc-DUB9JDG5.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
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
 "./assets/drawnStockNow-DUwPsQD9.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BpkmLAwF.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-C9mw9s3k.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/index-D4Vhx2ac.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CCaIk8_h.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BlKCn8Hu.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DTj2sGjq.js",
 "./assets/outlinesOut-TqGM6_WA.js",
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
 "./assets/plugins-gzAKgisI.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bnw-okao.js",
 "./assets/price-book-ytwRxMJM.js",
 "./assets/priceBookStore-DpZLNow4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cn6XdSAI.js",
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
 "./assets/shopViews-DRtlSJIH.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-C0kK_-CZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CRxu61Wc.js",
 "./assets/syncRun-CBYPkcbJ.js",
 "./assets/syncStatus-Cp3hVDOO.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BH3RXm6x.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DxUcDdYY.js",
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
