// CabinetCAD 0.7.142: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.142-b1ee323d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-jA5owDgt.js",
 "./assets/AccessoryPicker--9qC_OLq.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-AkriOIpV.js",
 "./assets/ArrangeTools-DPYJ1qI0.js",
 "./assets/AssistantPanel-Dm23cL5_.js",
 "./assets/BackupPlace-CndwJdOP.js",
 "./assets/BallparkDialog-isYZMfRA.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Tj5RKz9O.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D95sLb0X.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-uMvIyCW7.js",
 "./assets/BuiltInDialog-lHdteT9f.js",
 "./assets/CabinetDrawing-DaY7Pzuz.js",
 "./assets/CabinetParts-CNCQjcSQ.js",
 "./assets/CadImport-Da9jeBkX.js",
 "./assets/CarveDialog-BfIuSULU.js",
 "./assets/CheatSheet-CivYlF4w.js",
 "./assets/CncPanel-UVBI96FP.js",
 "./assets/CncQuoteDialog-BJr2Vhoq.js",
 "./assets/CncZonePage-C1U3NYOE.css",
 "./assets/CncZonePage-DSiOd3GC.js",
 "./assets/CommandBox-BoAEDaBq.js",
 "./assets/CommunityPanel-CG8NrpJE.js",
 "./assets/CutListView-B1VsIFr5.js",
 "./assets/CutViewer-frkjWKYg.js",
 "./assets/DrawerBoxPage-CPJIG4zB.js",
 "./assets/DrawingSet-C02zxX6l.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Du6SnOzv.js",
 "./assets/FeatureMenu-1_QzuisP.js",
 "./assets/FitDialog-DqIFm0y0.js",
 "./assets/FixtureCard-BdscYZf5.js",
 "./assets/FridgePanelDialog-ByTG_OGq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CacL9KjL.js",
 "./assets/HoodPage-BnaR3jI2.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-a7ALxIeG.js",
 "./assets/InteriorEditor-e9jutfp0.js",
 "./assets/JobDetailsBox-CAFz06Qs.js",
 "./assets/LabelSheets-B7p8-95n.js",
 "./assets/MachineSetup-DMHehXHX.js",
 "./assets/MatchOverlay-CbaYQKrQ.js",
 "./assets/MaterialSwap-CqZnVEbC.js",
 "./assets/MeasureRoom-BJeEGuVV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DwAw1NAX.js",
 "./assets/MoneyViews-xwiVJkcU.js",
 "./assets/NotComplete-DQD24X31.js",
 "./assets/OrdersView-DWJ1co4R.js",
 "./assets/PartPicture-BIkJVrS_.js",
 "./assets/PatternDialog-B4zrQ7p9.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Btj2K3xH.js",
 "./assets/PurchasePanel-DMepgy8U.js",
 "./assets/QuoteDialog-BD5eDSAw.js",
 "./assets/ReportDialog-DSpLEJpa.js",
 "./assets/RevisionsPanel-g42hTNz7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-coSQLE8B.js",
 "./assets/RoomPanel-DZOH8gYO.js",
 "./assets/RoomPlan-Cf-ygGlj.js",
 "./assets/RunSheets-5lTAAWYj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cz69ouOy.js",
 "./assets/SetUpCnc-BB2G9X6J.js",
 "./assets/ShapeCard-C-9LYnXj.js",
 "./assets/ShapeMark-Bn7diu6W.js",
 "./assets/ShopDrawingsDialog-DGwSM2R0.js",
 "./assets/ShopFloor--QH6UdSw.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-C2Fo9307.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cysx_uQW.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DIdFnB-o.js",
 "./assets/TallDoorsDialog-BpPWyEr1.js",
 "./assets/WallEditor-CLrOGb-Y.js",
 "./assets/WallElevation-Chr7NaoV.js",
 "./assets/WeekView-DjmlQn_f.js",
 "./assets/WhatYouMake-BQ-uvZtq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DyZyV_2B.js",
 "./assets/backupRun-CZ-MHned.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DvQHHjH6.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-_apkwyMN.js",
 "./assets/change-order-Be2254TL.js",
 "./assets/changelog-CT40SXX1.js",
 "./assets/cnc-BrakRNoh.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-pFqiNvdg.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bo22RDRP.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BsN2W07K.js",
 "./assets/index-BVF6lOZ-.js",
 "./assets/index-CLkXkH_m.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BOplHr92.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DPPZC3qx.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-aCeJRCj8.js",
 "./assets/outlinesOut-Bv2VMuzb.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-DqV62DPe.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C7ZlW97A.js",
 "./assets/price-book-Bl3CUM_p.js",
 "./assets/priceBookStore-CQimvlj5.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CFcVPt7W.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-C_HBiR52.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CfvZnsII.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-F-amPBdC.js",
 "./assets/syncRun-CCSJ3r6y.js",
 "./assets/syncStatus-2UlSlt7m.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-1_iQYtXC.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BoyA5XHf.js",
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
