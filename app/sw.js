// CabinetCAD 0.7.97: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.97-b10e3f61";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DwedDRoq.js",
 "./assets/AccessoryPicker-Cdus-cv7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CykH_3Lp.js",
 "./assets/ArrangeTools-Dwu_o7YV.js",
 "./assets/AssistantPanel-DEt_9LBd.js",
 "./assets/BackupPlace-BdXFF4jX.js",
 "./assets/BallparkDialog-6ROiMNEd.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B8vp8z2V.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DhZ6YQyT.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DXkVVRXy.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DN762mUe.js",
 "./assets/CabinetDrawing-iWvOJveV.js",
 "./assets/CabinetParts-OYcuX74h.js",
 "./assets/CadImport-DT-gXGGT.js",
 "./assets/CarveDialog-DMgc_0Wh.js",
 "./assets/CheatSheet-jJW3iutz.js",
 "./assets/CncPanel-Cmaqd9wt.js",
 "./assets/CncQuoteDialog-CRSWd8gh.js",
 "./assets/CommandBox-CnukFQT9.js",
 "./assets/CommunityPanel-Doj5mPAi.js",
 "./assets/CutListView-0u_Ieiym.js",
 "./assets/CutViewer-DnlxH9_5.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DbXFEqNv.js",
 "./assets/DrawingSet-CtWkqjAY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BHukxruZ.js",
 "./assets/FeatureMenu-X7sjRdpJ.js",
 "./assets/FitDialog-Bd7KYAOU.js",
 "./assets/FixtureCard-EPyRYS3w.js",
 "./assets/FridgePanelDialog-DsbYXHmp.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CXa4r1iq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D4OftwLf.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DDykY4ym.js",
 "./assets/InteriorEditor-DTsLxGtD.js",
 "./assets/JobDetailsBox-CsL6Yw0D.js",
 "./assets/LabelSheets-CNP8TKmu.js",
 "./assets/MachineSetup-DL0XrC93.js",
 "./assets/MatchOverlay-BhE1u6Hg.js",
 "./assets/MaterialSwap-CBZXyJlA.js",
 "./assets/MeasureRoom-Db15WQqT.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CMBEi0_2.js",
 "./assets/MoneyViews-CZ4j0jr1.js",
 "./assets/NotComplete-BLlK5xZw.js",
 "./assets/OrdersView-DUVD-VZA.js",
 "./assets/PartPicture-C8K2h-aT.js",
 "./assets/PatternDialog-DvNLCogr.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CrlRN_US.js",
 "./assets/PurchasePanel-B8xxnMsF.js",
 "./assets/QuoteDialog-CrY0jO6Z.js",
 "./assets/ReportDialog-DeNCv6l5.js",
 "./assets/RevisionsPanel-Bnu1Fp7E.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-obGnRXqA.js",
 "./assets/RoomPanel-CQ6rfZVt.js",
 "./assets/RoomPlan-BoGziNPE.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-eKSS04Xy.js",
 "./assets/SawPlanView-CXtLFry9.js",
 "./assets/SetUpCnc-DWakuu3h.js",
 "./assets/ShapeCard-Q4VDwICo.js",
 "./assets/ShapeMark-CYrQTFr8.js",
 "./assets/ShopDrawingsDialog-9iJHw4us.js",
 "./assets/ShopFloor-DiEVL851.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-_M9wZaky.js",
 "./assets/SignOffDialog-C5XTkVtR.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BrWFImEC.js",
 "./assets/TallDoorsDialog-BMYZnrRs.js",
 "./assets/WallEditor-DMkOfHZQ.js",
 "./assets/WallElevation-D4Q2bEGA.js",
 "./assets/WeekView-BFu1CHbv.js",
 "./assets/WhatYouMake-BgqMhn83.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DisK-PZJ.js",
 "./assets/backupRun-CkO8p1aD.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-u1BDfDdK.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dcf6ceGT.js",
 "./assets/change-order-Dat5ghqF.js",
 "./assets/changelog-A2dLPpC8.js",
 "./assets/cnc-un_zrtxl.js",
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
 "./assets/drawnStockNow-C4eRd5_l.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-8mYmgdjb.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-C9PC2Qw1.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-DyLvklkO.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dc-kDad5.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CwpIufoV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Cvq0TsPE.js",
 "./assets/outlinesOut-Cqy-uHL9.js",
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
 "./assets/plugins-eAfIelRa.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CQkHUdHW.js",
 "./assets/price-cOiAD25y.js",
 "./assets/priceBookStore-DfwyhvfQ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-NQG0ccDO.js",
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
 "./assets/shopViews-Bw5HNOWR.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-m6Kb19Zf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BOpBzlDv.js",
 "./assets/syncRun-QITitxeC.js",
 "./assets/syncStatus-CJEDQE_8.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Skpll87X.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Dleis_Rd.js",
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
