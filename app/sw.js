// CabinetCAD 0.7.72: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.72-42417e67";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DjAFUh_T.js",
 "./assets/AccessoryPicker-BxDX3zd4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bkh7ckxr.js",
 "./assets/ArrangeTools-BwGDZikF.js",
 "./assets/AssistantPanel-DBbcwbii.js",
 "./assets/BackupPlace-KnKig1nG.js",
 "./assets/BallparkDialog-D5E7k5u8.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B1OOT20T.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BbI7chrA.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-kiTOWu1j.js",
 "./assets/BuiltInDialog-BTolnaep.js",
 "./assets/CabinetDrawing-BosMB9Fc.js",
 "./assets/CabinetParts-BNlMPct8.js",
 "./assets/CadImport-CrURauL8.js",
 "./assets/CarveDialog-DXR1NIpl.js",
 "./assets/CheatSheet-C-0Ksdrt.js",
 "./assets/CncPanel-CS7ZVXcj.js",
 "./assets/CncQuoteDialog-CArJ9rYs.js",
 "./assets/CommandBox-hn0r65Lu.js",
 "./assets/CommunityPanel-CH83bkRk.js",
 "./assets/CutListView-B4N8O9k7.js",
 "./assets/CutViewer-DzvRgU9f.js",
 "./assets/DrawerBoxPage-CM04bwA8.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-wpTh1S9Q.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CYI5GJLO.js",
 "./assets/FeatureMenu-B5PYneGO.js",
 "./assets/FitDialog-CjVRk6He.js",
 "./assets/FixtureCard-FIS83HhR.js",
 "./assets/FridgePanelDialog-rxfqCwFE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-euCPbU3_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CjqFugow.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cj5a5Tn2.js",
 "./assets/InteriorEditor-CEzV-kP8.js",
 "./assets/JobDetailsBox-zPkC_BJZ.js",
 "./assets/LabelSheets-CcCn3ofW.js",
 "./assets/MachineSetup-CUenwIBW.js",
 "./assets/MatchOverlay-DWcjWZ6m.js",
 "./assets/MaterialSwap-CrGGap_a.js",
 "./assets/MeasureRoom-BgOXy5X7.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-SZO0opoN.js",
 "./assets/MoneyViews-DYExDFJr.js",
 "./assets/NotComplete-DAud_Tnc.js",
 "./assets/OrdersView-DTW4a9iX.js",
 "./assets/PartPicture-BDlUtidX.js",
 "./assets/PatternDialog-CodkHj1f.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D_e8kjbM.js",
 "./assets/PurchasePanel-BRIFsZ35.js",
 "./assets/QuoteDialog-BsUOCNd5.js",
 "./assets/ReportDialog-BPm1xCN3.js",
 "./assets/RevisionsPanel-C1weQ8pw.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D-C8S59V.js",
 "./assets/RoomPanel-D9_Z8bPZ.js",
 "./assets/RoomPlan-D72F9jEw.js",
 "./assets/RunSheets-CnYawnPv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dpm4L22d.js",
 "./assets/SetUpCnc-FcvzXzkn.js",
 "./assets/ShapeCard-BO_jHlDu.js",
 "./assets/ShapeMark-D-dyDVow.js",
 "./assets/ShopDrawingsDialog-DrGZjwnf.js",
 "./assets/ShopFloor-CQQbdI35.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DmGm2Flz.js",
 "./assets/SignOffDialog-BVkK8IOo.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dk6-qwfJ.js",
 "./assets/TallDoorsDialog-O0jxeGdz.js",
 "./assets/WallEditor-D0-lQaKH.js",
 "./assets/WallElevation-IwJ5tN_0.js",
 "./assets/WeekView-VrCCbcMF.js",
 "./assets/WhatYouMake-CRI-CMhf.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-o3AToAZ5.js",
 "./assets/backupRun-GAPXA6II.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-B1oUOWTF.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DxZuxv3-.js",
 "./assets/change-order-Flj1Q_NA.js",
 "./assets/changelog-CbQqdm5p.js",
 "./assets/cnc-Cd1qaqpV.js",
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
 "./assets/drawnStockNow-BNibcyE3.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BP--eZvH.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-hT-8nJEG.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/index-sRqoDXFS.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CZ2oODNZ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CAOODQ6u.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-PYB8ZYRt.js",
 "./assets/outlinesOut-DqbGoA-v.js",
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
 "./assets/plugins-BcjlKRS2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CB1HKaP9.js",
 "./assets/price-book-eoNb7Nty.js",
 "./assets/priceBookStore-rIPn9uko.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DRh5KZ4h.js",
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
 "./assets/shopViews-BrqcE28C.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-Bbmsa77a.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CEhWZTuy.js",
 "./assets/syncRun-Unfzl5Ot.js",
 "./assets/syncStatus-DEF2Tk_u.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CXhntMnT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C6y6UTru.js",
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
