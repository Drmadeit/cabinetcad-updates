// CabinetCAD 0.7.67: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.67-fa3159ef";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-S8os3aHF.js",
 "./assets/AccessoryPicker-DhGLnuJx.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DtzhU5zq.js",
 "./assets/ArrangeTools-Cf6xp6xW.js",
 "./assets/AssistantPanel-DCq7ccIE.js",
 "./assets/BackupPlace-O3yEXtsw.js",
 "./assets/BallparkDialog-DTy3EFmR.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DabWCZCj.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BYzPJLnw.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-Z8LH1aNZ.js",
 "./assets/BuiltInDialog-DIcxvabC.js",
 "./assets/CabinetDrawing-eSCsPJAM.js",
 "./assets/CabinetParts-Cu14qGkF.js",
 "./assets/CadImport-PFfFWacV.js",
 "./assets/CarveDialog-CgyFfVN1.js",
 "./assets/CheatSheet-CGqbU4NA.js",
 "./assets/CncPanel-DmvfxfTQ.js",
 "./assets/CncQuoteDialog-aQzYGt45.js",
 "./assets/CommandBox-9DpUJtjD.js",
 "./assets/CommunityPanel-DJAkKzYm.js",
 "./assets/CutListView-BN3VV4yO.js",
 "./assets/CutViewer-CAe6qLbG.js",
 "./assets/DrawerBoxPage-ByJ2WYN3.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-HMT4aLNH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Du5U7H1g.js",
 "./assets/FeatureMenu-DSK1U-_f.js",
 "./assets/FitDialog-BRpxTqoE.js",
 "./assets/FixtureCard-QpNUU8rm.js",
 "./assets/FridgePanelDialog-C8T73qdc.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D77KUHpp.js",
 "./assets/HoodPage-CBQIqljy.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-b_w4XGCM.js",
 "./assets/InteriorEditor-DwujBnA-.js",
 "./assets/JobDetailsBox-CusW8Q03.js",
 "./assets/LabelSheets-DhUwVbjq.js",
 "./assets/MachineSetup-CFVTw4Kk.js",
 "./assets/MatchOverlay-iM557AuY.js",
 "./assets/MaterialSwap-D2Vt_AlF.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-zo2xPpRK.js",
 "./assets/Model3D-pEhEpVxy.js",
 "./assets/MoneyViews-BMtSMbck.js",
 "./assets/NotComplete-DHkonRpp.js",
 "./assets/OrdersView-Cn8tPBFn.js",
 "./assets/PartPicture-BiQL_qel.js",
 "./assets/PatternDialog-BaOfQmfG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-ni8QJgua.js",
 "./assets/PurchasePanel-DXAOHJY-.js",
 "./assets/QuoteDialog-CMdiNfR2.js",
 "./assets/ReportDialog-Pb2jbBFh.js",
 "./assets/RevisionsPanel-DUL8wKaQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-aqhaqyYV.js",
 "./assets/RoomPanel-D64Pa1U-.js",
 "./assets/RoomPlan-BeTt73fu.js",
 "./assets/RunSheets-BW7AJKy6.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CqvIiZgw.js",
 "./assets/SetUpCnc-BuD8Dfpp.js",
 "./assets/ShapeCard-DPVEAMra.js",
 "./assets/ShapeMark-DHZJBfqd.js",
 "./assets/ShopDrawingsDialog-VHoZunIO.js",
 "./assets/ShopFloor-DkX1uLjr.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-D09FeTQ2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-FY_0gtAN.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-FUFtveAh.js",
 "./assets/TallDoorsDialog-B9geBRcC.js",
 "./assets/WallEditor-D8-plPQR.js",
 "./assets/WallElevation-BNF5C1KX.js",
 "./assets/WeekView-D-DCJYIq.js",
 "./assets/WhatYouMake-DLp3NkR8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CmaI3mzj.js",
 "./assets/backupRun-DNWqusbN.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-EWq0u2Un.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D4XUXLtX.js",
 "./assets/change-order-BuJf4T21.js",
 "./assets/changelog-HascOe2w.js",
 "./assets/cnc-DQb1ZPR_.js",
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
 "./assets/drawnStockNow-D6sE4T7N.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BVYW5xrz.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-CcLKa84K.js",
 "./assets/index-BxAYyfaA.css",
 "./assets/index-D6Cx3Q43.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B2zbBko5.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CRpBk656.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BjJSx2-w.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B0bGCJha.js",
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
 "./assets/plugins-CI0ITuI6.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DHqlRqZd.js",
 "./assets/price-book-Ba9kFR32.js",
 "./assets/priceBookStore-ddZlAJQX.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CYL1LbzQ.js",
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
 "./assets/shopViews-CrL-e7dd.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-Gm_U15iG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B7wyYLhl.js",
 "./assets/syncRun-BDa4ofh8.js",
 "./assets/syncStatus-1RJ7OtQb.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-e3Q_yazf.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BTISG4Rj.js",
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
