// CabinetCAD 0.7.130: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.130-89955a16";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Cl6lj-Pc.js",
 "./assets/AccessoryPicker-BFvuN5p0.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-hclsc7S8.js",
 "./assets/ArrangeTools-DCJSMd9N.js",
 "./assets/AssistantPanel-C3QaVBZO.js",
 "./assets/BackupPlace-A9sKSTSa.js",
 "./assets/BallparkDialog-B0wvXWOb.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-rBFoPqsq.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BH_fwDu8.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-B2BHuM7R.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Ig9eJ273.js",
 "./assets/CabinetDrawing-BHpo8kvy.js",
 "./assets/CabinetParts-BrAkHJ2P.js",
 "./assets/CadImport-DHd3kpwe.js",
 "./assets/CarveDialog-CMlK99e1.js",
 "./assets/CheatSheet-C9QCXJ1T.js",
 "./assets/CncPanel-B-LLAuhp.js",
 "./assets/CncQuoteDialog-BKxHM3m2.js",
 "./assets/CommandBox-Cn6PsazI.js",
 "./assets/CommunityPanel-D6aic4ZL.js",
 "./assets/CutListView-CTOJ2f0I.js",
 "./assets/CutViewer-DPDshF-x.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CvVl19wR.js",
 "./assets/DrawingSet-BKnqKvfQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-bcDY7YPp.js",
 "./assets/FeatureMenu-B0SgP4Br.js",
 "./assets/FitDialog-Di4wbaf7.js",
 "./assets/FixtureCard-Do-jPvz7.js",
 "./assets/FridgePanelDialog-9qoIEw7z.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-QhVHeUyf.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-exKWC_o9.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BvZXrqr6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CtZG5xwK.js",
 "./assets/JobDetailsBox-CVkNTMyC.js",
 "./assets/LabelSheets-BSO794jh.js",
 "./assets/MachineSetup-CY6VjdF9.js",
 "./assets/MatchOverlay-DiU8PvW2.js",
 "./assets/MaterialSwap-BNAJhrxJ.js",
 "./assets/MeasureRoom-CJB99nfi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-XuoFt9jO.js",
 "./assets/MoneyViews-ClKfOatc.js",
 "./assets/NotComplete-BDTCZuZT.js",
 "./assets/OrdersView-CUQWgdsp.js",
 "./assets/PartPicture-Ci7mqqio.js",
 "./assets/PatternDialog-BLj7Y_go.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DRSJNMsh.js",
 "./assets/PurchasePanel-DFEcxSI_.js",
 "./assets/QuoteDialog-CldzNnQM.js",
 "./assets/ReportDialog-CLjZE9Ok.js",
 "./assets/RevisionsPanel-C-6zQ7RX.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-By3Mm9w4.js",
 "./assets/RoomPanel-DKdxgTR-.js",
 "./assets/RoomPlan-8xR9H7Wn.js",
 "./assets/RunSheets-CJQqlvvl.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BAfYD09e.js",
 "./assets/SetUpCnc-DvK6GXWa.js",
 "./assets/ShapeCard-B9qoJA7S.js",
 "./assets/ShapeMark-B3ZWQZww.js",
 "./assets/ShopDrawingsDialog-6P6abrcn.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-feTaz0_g.js",
 "./assets/ShortcutSheet-IRkFL9f4.js",
 "./assets/SignOffDialog-AMNADW8Y.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DfngB_um.js",
 "./assets/TallDoorsDialog-DUxd2A76.js",
 "./assets/WallEditor-CuKL26Mz.js",
 "./assets/WallElevation-D6uxgRhQ.js",
 "./assets/WeekView-B9Y7pGsd.js",
 "./assets/WhatYouMake-DqxrLzrF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D5fg5xJb.js",
 "./assets/backupRun-LBRXqg5j.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-EMK_fm82.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-jcuyEs4x.js",
 "./assets/change-order-VUZXNvtN.js",
 "./assets/changelog-D6Rg2svQ.js",
 "./assets/cnc-CzomI3Oa.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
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
 "./assets/drawnStockNow-rkS3R9IC.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CFbTxfMW.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CXjqo3L9.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-CMWJK6yF.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C8dXPp3q.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DcdubR24.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BYFKRgQe.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DamOU_tQ.js",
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
 "./assets/plugins-DXvBRpb1.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-JdmMrmz4.js",
 "./assets/price-book-DCUYFZqC.js",
 "./assets/priceBookStore-P-ONGAfq.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DJ2dui82.js",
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
 "./assets/shopViews-DT9iHMPq.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-D-8KMFm0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BgBsztqJ.js",
 "./assets/syncRun-DLb8kush.js",
 "./assets/syncStatus-Dd6oCm7Y.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DgA66lD9.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BginEM2E.js",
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
