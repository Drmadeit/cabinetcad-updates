// CabinetCAD 0.7.98: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.98-662393a1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CoraK0B3.js",
 "./assets/AccessoryPicker-CMOH7axO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BeUs-DVc.js",
 "./assets/ArrangeTools-CPEFAGQC.js",
 "./assets/AssistantPanel-CRBsibVb.js",
 "./assets/BackupPlace-BxUiziFr.js",
 "./assets/BallparkDialog-CIHAHowD.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-_uPMsBzD.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C3OnqtvR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BhFqDpV0.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DoHyc7SZ.js",
 "./assets/CabinetDrawing-CqhVdrjA.js",
 "./assets/CabinetParts-DJV04IoY.js",
 "./assets/CadImport-CDfaBFRT.js",
 "./assets/CarveDialog-CXbBPbg4.js",
 "./assets/CheatSheet-DfOXTeF-.js",
 "./assets/CncPanel-CvGBXg21.js",
 "./assets/CncQuoteDialog-DRfAC3Ve.js",
 "./assets/CommandBox-VN1XlsQH.js",
 "./assets/CommunityPanel-D6aun31-.js",
 "./assets/CutListView-BGe5s6Un.js",
 "./assets/CutViewer-CT_um60g.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CUw2K4S0.js",
 "./assets/DrawingSet-BPTOj_2p.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DevyO9lj.js",
 "./assets/FeatureMenu-DHxcWgaU.js",
 "./assets/FitDialog-DPPECDUU.js",
 "./assets/FixtureCard-Bzd28gL7.js",
 "./assets/FridgePanelDialog-BE0lMlbM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CDJq9MV5.js",
 "./assets/HoodPage-8YDM1HZI.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D83kW37E.js",
 "./assets/InteriorEditor-CH1aDzaA.js",
 "./assets/JobDetailsBox-PXjGkLsX.js",
 "./assets/LabelSheets-BmiadrL-.js",
 "./assets/MachineSetup-CQnOc7ZD.js",
 "./assets/MatchOverlay-BqJBZ9GM.js",
 "./assets/MaterialSwap-CVuFKKCQ.js",
 "./assets/MeasureRoom-CpC7MMyL.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DLU79Krh.js",
 "./assets/MoneyViews-DPOXXzTu.js",
 "./assets/NotComplete-W2EdnSIR.js",
 "./assets/OrdersView-BtVFNvOe.js",
 "./assets/PartPicture-BAc2MEtZ.js",
 "./assets/PatternDialog-BkfX72z3.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DcOcbNVU.js",
 "./assets/PurchasePanel-Czlu4aoT.js",
 "./assets/QuoteDialog-BSol3K9d.js",
 "./assets/ReportDialog-xuJtCcTJ.js",
 "./assets/RevisionsPanel-B5HTpebi.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Cyl6c6gz.js",
 "./assets/RoomPanel-DaVweeX2.js",
 "./assets/RoomPlan-B9nY7H5F.js",
 "./assets/RunSheets-CZxUbU0r.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BE8D3RuA.js",
 "./assets/SetUpCnc-9cf8NCtL.js",
 "./assets/ShapeCard-B5QtJU2s.js",
 "./assets/ShapeMark-DJAQP4NB.js",
 "./assets/ShopDrawingsDialog-BNUnpAB3.js",
 "./assets/ShopFloor-D277Ju0r.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BspwqV_4.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DHEcyP5G.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-LtZ7W4G5.js",
 "./assets/TallDoorsDialog-CcH00fUN.js",
 "./assets/WallEditor-DvofhHEN.js",
 "./assets/WallElevation-DB8OrB3g.js",
 "./assets/WeekView-CMrhdtnV.js",
 "./assets/WhatYouMake-CouPcDt4.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BurBGr56.js",
 "./assets/backupRun-Ckq3hFP1.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DLOYqATS.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C5kxfmHX.js",
 "./assets/change-order-CEZU0oqV.js",
 "./assets/changelog-38DC4sie.js",
 "./assets/cnc-CzvpaRCv.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BY5uml2_.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CKDjTSLX.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DRoCpjRa.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-BpHrxC3w.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout--PAgFUjp.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CmSZJ5lx.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BFHGizCL.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DkQrquim.js",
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
 "./assets/plugins-rlyR4Y2z.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bl-Qj_c0.js",
 "./assets/price-book-D_VjGias.js",
 "./assets/priceBookStore-BGC82D4R.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-i0IUI5gS.js",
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
 "./assets/shopViews-B-D_K6g3.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DD0weHBq.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D_i3CALR.js",
 "./assets/syncRun-EIJLVMzg.js",
 "./assets/syncStatus-CXsg5nS-.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-oy_berHb.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CDF5ey1o.js",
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
