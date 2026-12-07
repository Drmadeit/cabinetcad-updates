// CabinetCAD 0.7.62: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.62-f255edba";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BfN3n3lB.js",
 "./assets/AccessoryPicker-B3VzAOEF.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D0jVN3cj.js",
 "./assets/ArrangeTools-D90TBB6R.js",
 "./assets/AssistantPanel-CQBscZgL.js",
 "./assets/BackupPlace-Dv3y-yFA.js",
 "./assets/BallparkDialog-DkcpVU9Y.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C9mSzUmI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CbYd_QNy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Cosi9t7b.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D2fGpZig.js",
 "./assets/CabinetDrawing-CNuk6Uvw.js",
 "./assets/CabinetParts-ChhyMK1v.js",
 "./assets/CadImport-D49SD1Z7.js",
 "./assets/CarveDialog-B150sbJg.js",
 "./assets/CheatSheet-dIEcJcVx.js",
 "./assets/CncPanel-Bd6N2LRa.js",
 "./assets/CncQuoteDialog-DviXXCA-.js",
 "./assets/CommandBox-ByjhMJfN.js",
 "./assets/CommunityPanel-DcOEljmi.js",
 "./assets/CutListView-C5T2lL20.js",
 "./assets/CutViewer-DIhvyq-v.js",
 "./assets/DrawerBoxPage-BacKSyVA.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-C_KicR48.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-NWerRvws.js",
 "./assets/FeatureMenu-CXeGeie7.js",
 "./assets/FitDialog-DkfCDsLY.js",
 "./assets/FixtureCard-CTAVxBE0.js",
 "./assets/FridgePanelDialog-Jlcl3Gsk.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bo24Ir6r.js",
 "./assets/HoodPage-CU8_vfi4.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-BTN5nT3g.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-izz3au91.js",
 "./assets/JobDetailsBox-Blm7CrUF.js",
 "./assets/LabelSheets-Dy3SfCTr.js",
 "./assets/MachineSetup-BzM7Sg9C.js",
 "./assets/MatchOverlay-rurpG2KG.js",
 "./assets/MaterialSwap-BdtwwJvy.js",
 "./assets/MeasureRoom-DKjZF4IH.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B_ZoMsbr.js",
 "./assets/MoneyViews-pAASMB06.js",
 "./assets/NotComplete-BxhknIJC.js",
 "./assets/OrdersView-Dw5Rgfac.js",
 "./assets/PartPicture-v9yuOL83.js",
 "./assets/PatternDialog-3CdJJz_C.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CyBcOGME.js",
 "./assets/PurchasePanel-DzodMmHG.js",
 "./assets/QuoteDialog-DY_Mf4eW.js",
 "./assets/ReportDialog-BufR2sty.js",
 "./assets/RevisionsPanel-BSUkkwxQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-buUerabK.js",
 "./assets/RoomPanel-C4XYABnz.js",
 "./assets/RoomPlan-CA197gWj.js",
 "./assets/RunSheets-BQ7cPCYl.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-mSsJB1P5.js",
 "./assets/SetUpCnc-Cq1XCArY.js",
 "./assets/ShapeCard-p1YvV5mb.js",
 "./assets/ShapeMark-CXmXiYOt.js",
 "./assets/ShopDrawingsDialog-oi3ZpgDc.js",
 "./assets/ShopFloor-5201sUX4.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CxAeu2wE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-ClE_s2ol.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DiQaShJS.js",
 "./assets/TallDoorsDialog-B_VQ4hGc.js",
 "./assets/WallEditor-m8rZfKMz.js",
 "./assets/WallElevation-B-NZNuum.js",
 "./assets/WeekView-BktOh3hJ.js",
 "./assets/WhatYouMake-OpFLYNUM.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D1RgPmTp.js",
 "./assets/backupRun-CCugIc53.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CQQHev1L.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Dj9U9yGa.js",
 "./assets/change-order-DBH99K3u.js",
 "./assets/changelog-C8gLDENj.js",
 "./assets/cnc-kOCpj_KB.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DOydMOmh.js",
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
 "./assets/drawnStockNow-CiPrZyDy.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CvHD1M0B.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-CMH34ouv.js",
 "./assets/index-CjG7uwkW.css",
 "./assets/index-DXGVA4Qm.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DjJfIwHN.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-D70J80hm.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-Blaq0AaP.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DB37AK1D.js",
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
 "./assets/plugins-ymsU5JLe.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-1xAfMYbO.js",
 "./assets/price-book-Ce76U9bK.js",
 "./assets/priceBookStore-bPMD6pYB.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DNjVR0c2.js",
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
 "./assets/shopViews-BOkoESK9.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-IaNm78KW.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CwpAAUGa.js",
 "./assets/syncRun-CeZ70pqZ.js",
 "./assets/syncStatus-C7jCYBmE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C_AaH_ye.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BI4-H0ye.js",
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
