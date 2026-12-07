// CabinetCAD 0.7.61: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.61-20892283";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-4mLngT2Q.js",
 "./assets/AccessoryPicker-T_nyPjTr.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DwOElttt.js",
 "./assets/ArrangeTools-CYDotOl2.js",
 "./assets/AssistantPanel-2jrJxyfU.js",
 "./assets/BackupPlace-DbMzxJqJ.js",
 "./assets/BallparkDialog-D8QTTcR-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D90oyIeX.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Clty9lhq.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-B3CD6x2u.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Bki5jhQE.js",
 "./assets/CabinetDrawing-BHSk0TEn.js",
 "./assets/CabinetParts-D67NsaV3.js",
 "./assets/CadImport-BUO0Fg6Z.js",
 "./assets/CarveDialog-B-Xijg0p.js",
 "./assets/CheatSheet-CD_OJDq1.js",
 "./assets/CncPanel-ClAtPJdx.js",
 "./assets/CncQuoteDialog-Cp0dpc7S.js",
 "./assets/CommandBox-BUhIqbfC.js",
 "./assets/CommunityPanel-Bd_FsMsN.js",
 "./assets/CutListView-Tzym3tSQ.js",
 "./assets/CutViewer-BdAqSXaZ.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DvzGiYbJ.js",
 "./assets/DrawingSet-D5iJaO77.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BQcJIJTG.js",
 "./assets/FeatureMenu-tTJqYeN9.js",
 "./assets/FitDialog-lvHD8mMO.js",
 "./assets/FixtureCard-BHHRPDvf.js",
 "./assets/FridgePanelDialog-C4J3knqz.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CVUJ7bYi.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D_fXKfrj.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-B8iwqYqh.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BGjODQDY.js",
 "./assets/JobDetailsBox-PJjhoRMj.js",
 "./assets/LabelSheets-Rn7sNlck.js",
 "./assets/MachineSetup-BimHFdyN.js",
 "./assets/MatchOverlay-_5vssnxf.js",
 "./assets/MaterialSwap-B8eEV9-T.js",
 "./assets/MeasureRoom-BZ-t8Ez1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B_4sE1Kq.js",
 "./assets/MoneyViews-TQble-gH.js",
 "./assets/NotComplete-K3Xk_sU3.js",
 "./assets/OrdersView-FBkzAcqS.js",
 "./assets/PartPicture-LjZvtbi6.js",
 "./assets/PatternDialog-DRH_5OVs.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CVusaclT.js",
 "./assets/PurchasePanel-PDi5y_ic.js",
 "./assets/QuoteDialog-BInz8uFt.js",
 "./assets/ReportDialog-BXclV-uz.js",
 "./assets/RevisionsPanel-CpUkZXMP.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DLTR6AoY.js",
 "./assets/RoomPanel-DeYXjebF.js",
 "./assets/RoomPlan-CCGoKE6O.js",
 "./assets/RunSheets-Bjv6IR2j.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BXicRQVm.js",
 "./assets/SetUpCnc-Csu-tgGZ.js",
 "./assets/ShapeCard-_2XeW_88.js",
 "./assets/ShapeMark-Bqg6S7rB.js",
 "./assets/ShopDrawingsDialog-DiLUB660.js",
 "./assets/ShopFloor-BtpSLxw-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-nyEcKLat.js",
 "./assets/SignOffDialog-B4P9w8h3.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DxS5hi6e.js",
 "./assets/TallDoorsDialog-bS4btcv0.js",
 "./assets/WallEditor-CuE_Rhjr.js",
 "./assets/WallElevation-izxIQQSH.js",
 "./assets/WeekView-VPRsWZoQ.js",
 "./assets/WhatYouMake-UUwpOeNk.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CZBibBW-.js",
 "./assets/backupRun-2fUwugOe.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-BbP-00nL.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D_SKxJbf.js",
 "./assets/change-order-BwIq0C6A.js",
 "./assets/changelog-BOOW6W--.js",
 "./assets/cnc-BDvBwpA2.js",
 "./assets/commands-C5w5GhLR.js",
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
 "./assets/drawnStockNow-C1TJyQMc.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-4GRCisdh.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-CVT2gfds.js",
 "./assets/index-BJ76NH-F.js",
 "./assets/index-CjG7uwkW.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D5pF34Mi.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CatGKyPX.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CHNOJQBX.js",
 "./assets/outlinesOut-BNtdARXs.js",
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
 "./assets/plugins-DhypQiGL.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DdhM4hAk.js",
 "./assets/price-book-amapJrwh.js",
 "./assets/priceBookStore-Bw22C9zd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CxGBRgeM.js",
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
 "./assets/shopViews-CVHrTMZv.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-O-45SUYb.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BDj3Uvpb.js",
 "./assets/syncRun--CfWuvIg.js",
 "./assets/syncStatus-D7h_Juwy.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CpkRL_Uf.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-SQOA4YBw.js",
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
