// CabinetCAD 0.7.24: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.24-075ebb53";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-vzYGcpQj.js",
 "./assets/AccessoryPicker-Ddhoe4vz.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-COGHIHV8.js",
 "./assets/ArrangeTools-DSBUrATu.js",
 "./assets/AssistantPanel-BWBlwjiU.js",
 "./assets/BackupPlace-Cl4lG1X_.js",
 "./assets/BallparkDialog-AiVj7wW-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-k0G6QhB_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-RFR68PCP.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage--vH35-Py.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D3Werg5C.js",
 "./assets/CabinetDrawing-B55mSmkc.js",
 "./assets/CabinetParts-Cw9lNQ9V.js",
 "./assets/CadImport-D4PBTVyv.js",
 "./assets/CarveDialog-D3YSQAUS.js",
 "./assets/CheatSheet-CdbUfs_a.js",
 "./assets/CncPanel-Dc5swoqd.js",
 "./assets/CncQuoteDialog-Cc0cMJn4.js",
 "./assets/CommandBox-BYjspsNy.js",
 "./assets/CommunityPanel-gjhKbhOW.js",
 "./assets/CutListView-CIIu6Kqf.js",
 "./assets/CutViewer-DPLtFDjD.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-dCmVblMS.js",
 "./assets/DrawingSet-kvq685Eb.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DHOTaNta.js",
 "./assets/FeatureMenu-tpamo_x8.js",
 "./assets/FitDialog-CZHnT46H.js",
 "./assets/FixtureCard-CKjWu0GN.js",
 "./assets/FridgePanelDialog-DudOzEEu.js",
 "./assets/HardwarePicker-BLO5T2Wx.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CKCIq1JG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D6fboJqr.js",
 "./assets/InteriorEditor-DRr5jne7.js",
 "./assets/JobDetailsBox-J-A9MY2F.js",
 "./assets/LabelSheets-BsY_gFND.js",
 "./assets/MachineSetup-Bto2w9Ln.js",
 "./assets/MatchOverlay-D7HOmPX-.js",
 "./assets/MaterialSwap-B_T0iCUW.js",
 "./assets/MeasureRoom-B7H8Thcl.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DBijlR_v.js",
 "./assets/MoneyViews-B7rJDdq_.js",
 "./assets/NotComplete-P0A1KYej.js",
 "./assets/OrdersView-BX6KzHhq.js",
 "./assets/PartPicture-C0Ca0RrV.js",
 "./assets/PatternDialog-6xLfti7V.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BLcsVvRr.js",
 "./assets/PurchasePanel-B8ZsCLkd.js",
 "./assets/QuoteDialog-C59dEVpg.js",
 "./assets/ReportDialog-DPpU0uDz.js",
 "./assets/RevisionsPanel-CLLCmKAk.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DwuIzh2C.js",
 "./assets/RoomPanel-CCLn8_SM.js",
 "./assets/RoomPlan-C8fbXgxY.js",
 "./assets/RunSheets-DbKxZcYx.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DHETkA2l.js",
 "./assets/SetUpCnc-XjT8EBPC.js",
 "./assets/ShapeCard-B0bh5kj0.js",
 "./assets/ShapeMark-BhxejRJ_.js",
 "./assets/ShopDrawingsDialog--P_ogD3V.js",
 "./assets/ShopFloor-BDk1gL8U.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Ej8wsh56.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DfxuVWdZ.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DWUxB7_r.js",
 "./assets/TallDoorsDialog-CbUXLTa4.js",
 "./assets/WallEditor-Dv1CvJcW.js",
 "./assets/WallElevation-CwEzLpUe.js",
 "./assets/WeekView-BtMY6qtM.js",
 "./assets/WhatYouMake-DOi_txoU.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-4faLyY9i.js",
 "./assets/backupRun-BF6Yux-m.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-B1xSkU-E.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BJzQ-7mw.js",
 "./assets/change-order-B2dXpZ1G.js",
 "./assets/changelog-DnAfKeL0.js",
 "./assets/cnc-BI-g5ex0.js",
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
 "./assets/drawnStockNow-DDTtnBCT.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B0gXBBQ2.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BVcefzn7.js",
 "./assets/index-B3ZWqUIy.js",
 "./assets/index-BBk6qspe.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BKTETn3Q.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-C-p__zAK.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BeP4uo-H.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DG5c3CYD.js",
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
 "./assets/plugins-CiUGpQXT.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DFOKzu30.js",
 "./assets/price-book-BEz0nzhv.js",
 "./assets/priceBookStore-CTIhC9zY.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CN6woG8p.js",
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
 "./assets/shopViews-DVoxDg90.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-3bKCoD1P.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BBUHcGVI.js",
 "./assets/syncRun-NZFD9OeR.js",
 "./assets/syncStatus-DZLy7-0q.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BK1iOdVQ.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BF43kHcb.js",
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
