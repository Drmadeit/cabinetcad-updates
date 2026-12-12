// CabinetCAD 0.7.154: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.154-2ce7e0ea";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DEIAttCC.js",
 "./assets/AccessoryPicker-BizlFHh4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-YtFhe6Ms.js",
 "./assets/ArrangeTools-sHkBfnsY.js",
 "./assets/AssistantPanel-BjoSb8f0.js",
 "./assets/BackupPlace-CcOONctn.js",
 "./assets/BallparkDialog-C86Ey5r-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-9MRKg6jn.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B1-JhUyV.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-3HWi_tZt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dg6S7XV3.js",
 "./assets/CabinetDrawing-D203Fexz.js",
 "./assets/CabinetParts-B-d7gMz-.js",
 "./assets/CadImport-CpHRfHjD.js",
 "./assets/CarveDialog-CWQa4XcH.js",
 "./assets/CheatSheet-B2ZiPovS.js",
 "./assets/CncPanel-AbpE2C1c.js",
 "./assets/CncQuoteDialog-B-18cHrB.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-DPFWMM2s.js",
 "./assets/CommandBox-CFshS15e.js",
 "./assets/CommunityPanel-DvOA01tw.js",
 "./assets/CutListView-C_SXtmrl.js",
 "./assets/CutViewer-ht2Gt9uH.js",
 "./assets/DrawerBoxPage-LmbEkWUm.js",
 "./assets/DrawingSet-QFJrOpfJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dfw-d5xE.js",
 "./assets/FeatureMenu-sEKLiYs3.js",
 "./assets/FitDialog-BtxksRM5.js",
 "./assets/FixtureCard-BGw0xAAU.js",
 "./assets/FridgePanelDialog-DA2Y4Xxp.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-yXsGNyAC.js",
 "./assets/HoodPage-CCIvm9bG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CdzjN5eM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DevF-ypX.js",
 "./assets/JobDetailsBox-CERSAcqv.js",
 "./assets/LabelSheets-CRgZIJhx.js",
 "./assets/MachineSetup-D_8qOMbZ.js",
 "./assets/MatchOverlay-hv0ip1T-.js",
 "./assets/MaterialSwap-CSJAPhTz.js",
 "./assets/MeasureRoom-0BWpmWNc.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-44eI5eyx.js",
 "./assets/MoneyViews-BQCy5OXJ.js",
 "./assets/NotComplete-DsBH4kuc.js",
 "./assets/OrdersView-CEe1JxLU.js",
 "./assets/PartPicture-D3Stkz3k.js",
 "./assets/PatternDialog-CpZTJTq0.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-wUjDUNkj.js",
 "./assets/PurchasePanel-CHr981xL.js",
 "./assets/QuoteDialog-DK76h_Bf.js",
 "./assets/ReportDialog-HBEB-s3m.js",
 "./assets/RevisionsPanel-IpFXeVqE.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-_jj4MEbl.js",
 "./assets/RoomPanel-Qs7pbUCr.js",
 "./assets/RoomPlan-DoASwQW-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-kw1fSUF1.js",
 "./assets/SawPlanView-DlS_rtP-.js",
 "./assets/SetUpCnc-Bt3KyMKK.js",
 "./assets/ShapeCard-C17u46jl.js",
 "./assets/ShapeMark-D8iZMAMB.js",
 "./assets/ShopDrawingsDialog-CbZX3w2i.js",
 "./assets/ShopFloor-CFT5CWhB.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CKx-ZErf.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D2l3H31c.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-F1HzTR0s.js",
 "./assets/TallDoorsDialog-lElfLlN6.js",
 "./assets/WallEditor-DJMWd3ZV.js",
 "./assets/WallElevation-B-lOYCnQ.js",
 "./assets/WeekView-Co2W9WCP.js",
 "./assets/WhatYouMake-grq-vlfT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CNPtGUYg.js",
 "./assets/backupRun-DO8cc8Nf.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-pnzkoiCT.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-IC0SHEW2.js",
 "./assets/change-order-D46kMstx.js",
 "./assets/changelog-B4RLOvZW.js",
 "./assets/cnc-Di23AxDI.js",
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
 "./assets/drawnStockNow-DeksGJTy.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-YLbxPjNh.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-X7r_Zfvt.js",
 "./assets/index-0HXPUJre.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D9_MmPgd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CNpSG2zB.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BOfaeUvk.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DbYqTUZI.js",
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
 "./assets/plugins-DOcuPlx8.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DGLEek51.js",
 "./assets/price-book-C_vo2GUV.js",
 "./assets/priceBookStore-BEboHNWW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Ceom_SbN.js",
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
 "./assets/shopViews-BPu9ZUiF.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Tk8dOgLu.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DOr7VQjR.js",
 "./assets/syncRun-CfWk-qMP.js",
 "./assets/syncStatus-B1jElWr8.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BgXhMhA5.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Di5xaOax.js",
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
