// CabinetCAD 0.7.88: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.88-0ab9a7b0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BeI5pyLN.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-qA_hF03D.js",
 "./assets/AccountPlace-CC5bhaJ7.js",
 "./assets/ArrangeTools-BhscYVXI.js",
 "./assets/AssistantPanel-Cxlzq1N0.js",
 "./assets/BackupPlace-B4PVKyoW.js",
 "./assets/BallparkDialog-DpJ7bkIE.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-pqoDoes1.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CiPBgeLH.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CTjqh6-J.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BDlyMLGG.js",
 "./assets/CabinetDrawing-C0igF3Hr.js",
 "./assets/CabinetParts-BFFwSa59.js",
 "./assets/CadImport-8JOM0IYg.js",
 "./assets/CarveDialog-B8Gj7mIQ.js",
 "./assets/CheatSheet-DMmxXjEx.js",
 "./assets/CncPanel-Cv_Q_Hkc.js",
 "./assets/CncQuoteDialog-Dw4JUzak.js",
 "./assets/CommandBox-DasNOqKH.js",
 "./assets/CommunityPanel-X5GuqBum.js",
 "./assets/CutListView-D5D3XGli.js",
 "./assets/CutViewer-Cp5rVd6X.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DDAOUrY8.js",
 "./assets/DrawingSet-cUAdsrN9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-gbenDc-j.js",
 "./assets/FeatureMenu-aJUqkch3.js",
 "./assets/FitDialog-DXWwJTZU.js",
 "./assets/FixtureCard-BDIhNEJs.js",
 "./assets/FridgePanelDialog-BhIQ0V9X.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DEG3ROT2.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-aO8Yjgje.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DbH_jO2P.js",
 "./assets/InteriorEditor-BZDsgs0K.js",
 "./assets/JobDetailsBox-CJ4NQAjg.js",
 "./assets/LabelSheets-mLg-3AMZ.js",
 "./assets/MachineSetup-DN8uJaqN.js",
 "./assets/MatchOverlay-D1dMUFWR.js",
 "./assets/MaterialSwap-JVx-A6n-.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-b84KduSW.js",
 "./assets/Model3D-BakhZBet.js",
 "./assets/MoneyViews-BFCVvUYG.js",
 "./assets/NotComplete-B_PxOldI.js",
 "./assets/OrdersView-BtvhQK7H.js",
 "./assets/PartPicture-B4V-z6_7.js",
 "./assets/PatternDialog-wy9jzROI.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-NIKiZGl5.js",
 "./assets/PurchasePanel-DBXxtsRq.js",
 "./assets/QuoteDialog-D3akGUZF.js",
 "./assets/ReportDialog-C9gezFPU.js",
 "./assets/RevisionsPanel-DwJjg3n6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DXsbipES.js",
 "./assets/RoomPanel-BEKSHJMb.js",
 "./assets/RoomPlan-C5fqszas.js",
 "./assets/RunSheets-DiSjD9Rz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CxGmpk0e.js",
 "./assets/SetUpCnc-BxkqLU7U.js",
 "./assets/ShapeCard-Bcy5aGHI.js",
 "./assets/ShapeMark-gdBFLvw7.js",
 "./assets/ShopDrawingsDialog-C00skNyY.js",
 "./assets/ShopFloor-DjSVcPz7.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-7CG9vLbO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D5AkM6B8.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-IFA7Vv0J.js",
 "./assets/TallDoorsDialog-IZ2Y0HNi.js",
 "./assets/WallEditor-CQzypH9l.js",
 "./assets/WallElevation-ZCWFiGRk.js",
 "./assets/WeekView-ZBuRj974.js",
 "./assets/WhatYouMake-DzEupExg.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-u4mUxRwO.js",
 "./assets/backupRun-CBIZqlXq.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-DpS7pCyL.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-k84ZbyyP.js",
 "./assets/change-order-6kaVTQBX.js",
 "./assets/changelog-BfG_i857.js",
 "./assets/cnc-BXo_jRvW.js",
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
 "./assets/drawnStockNow-Bn4lx2xK.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-iPCavzsC.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-Bh0baAyC.js",
 "./assets/index-O6505Zti.js",
 "./assets/index-duPOP23_.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BJvHNHlP.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-4FDjuk-1.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-C-OrZCRX.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-x-Ne9ahC.js",
 "./assets/outlinesOut-B0TIBfdW.js",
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
 "./assets/plugins-CpH0Hti3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dnq4cF-Z.js",
 "./assets/price-book-DiRWcfkT.js",
 "./assets/priceBookStore-BMW9siny.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Tz91Fjo_.js",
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
 "./assets/shopViews-CRDij4by.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DuKLJJao.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-tO-9HdH-.js",
 "./assets/syncRun-5ttcnuiE.js",
 "./assets/syncStatus-DJTzLJOR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BCrPISNF.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-WARrltiN.js",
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
