// CabinetCAD 0.7.115: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.115-1366de8b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage--ZA3CGEW.js",
 "./assets/AccessoryPicker-Bwk1-M_J.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-tvkvhwnB.js",
 "./assets/ArrangeTools-Ckwg8Hxu.js",
 "./assets/AssistantPanel-DvTyWqYA.js",
 "./assets/BackupPlace-BUKhEiOL.js",
 "./assets/BallparkDialog-BxndR0bf.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DuLifHP4.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cp7F7pDN.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CA4Yezh_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-A_hpeOSw.js",
 "./assets/CabinetDrawing-DjL83uH1.js",
 "./assets/CabinetParts-BH2voaLa.js",
 "./assets/CadImport-CsnvUaJS.js",
 "./assets/CarveDialog-CMo6lIah.js",
 "./assets/CheatSheet-D_OD-3co.js",
 "./assets/CncPanel-DBEaJIwk.js",
 "./assets/CncQuoteDialog-BoV1xLLG.js",
 "./assets/CommandBox-CTX4TnEU.js",
 "./assets/CommunityPanel-CLXJMTb6.js",
 "./assets/CutListView-1Vbc52-1.js",
 "./assets/CutViewer-CSlU4Xmm.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DkHcJWVB.js",
 "./assets/DrawingSet-bZITzweT.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DS24HRp4.js",
 "./assets/FeatureMenu-Dv0ZQsrk.js",
 "./assets/FitDialog-d9uNo88l.js",
 "./assets/FixtureCard-8hVdIfys.js",
 "./assets/FridgePanelDialog-BR0rdyCh.js",
 "./assets/HardwarePicker-BY0BXGOu.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DUcdjoHm.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CtVFxdlY.js",
 "./assets/InteriorEditor-C4B7qfPz.js",
 "./assets/JobDetailsBox-C8xs27r0.js",
 "./assets/LabelSheets-B5zQ3oYC.js",
 "./assets/MachineSetup-CAlpFbuB.js",
 "./assets/MatchOverlay-CZT1HagL.js",
 "./assets/MaterialSwap-l-6JrFgr.js",
 "./assets/MeasureRoom-BS2LA45L.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-kSnxeJ97.js",
 "./assets/MoneyViews-VZD-j1FK.js",
 "./assets/NotComplete-CY-n5VJX.js",
 "./assets/OrdersView-DOio2kBg.js",
 "./assets/PartPicture-BtMZSdP8.js",
 "./assets/PatternDialog-D-h7jspQ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BX-H3Vit.js",
 "./assets/PurchasePanel-CFoSMZPd.js",
 "./assets/QuoteDialog-B5ui_T15.js",
 "./assets/ReportDialog-BgAvx17o.js",
 "./assets/RevisionsPanel-DVoenkh2.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CguXYn2y.js",
 "./assets/RoomPanel-Dp8aWZA5.js",
 "./assets/RoomPlan-DHNGFi4Y.js",
 "./assets/RunSheets-BPW7xNfx.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DPAR9fen.js",
 "./assets/SetUpCnc-CsqoWrjQ.js",
 "./assets/ShapeCard-Bq6NuDpn.js",
 "./assets/ShapeMark-BFuQICxW.js",
 "./assets/ShopDrawingsDialog-Bi3KVTV0.js",
 "./assets/ShopFloor-CyddmB2K.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B1TFkVjY.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CIE-vbVM.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C7_V_iT3.js",
 "./assets/TallDoorsDialog-ENcn7wl1.js",
 "./assets/WallEditor-mRLrK6vT.js",
 "./assets/WallElevation-CP-fa1KW.js",
 "./assets/WeekView-_XOGR5lm.js",
 "./assets/WhatYouMake-ub__8lzp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DbAYs20H.js",
 "./assets/backupRun-D9HHZl8L.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DsYZ1M_j.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-7t1J5lJ_.js",
 "./assets/change-order-CA36_zyC.js",
 "./assets/changelog-Cxro5NnD.js",
 "./assets/cnc-BbTVr98q.js",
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
 "./assets/drawnStockNow-vv0L4mr1.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BfOm1E6t.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DlhGkJCN.js",
 "./assets/index-CN53Iede.js",
 "./assets/index-ClU2Al_k.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ddXz5pxV.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Do4gABh_.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CDl8sngk.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B9S7oRe_.js",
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
 "./assets/plugins-BFsxm_Zt.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DlgNbU28.js",
 "./assets/price-tBlnLRQ2.js",
 "./assets/priceBookStore-DHr1L5xJ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CYdiC5sX.js",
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
 "./assets/shopViews-ANOBC6Ch.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DDo2RroC.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B0CohQVR.js",
 "./assets/syncRun-B4YtyZKM.js",
 "./assets/syncStatus-pJHOyc5l.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-7tw0gfLZ.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DBjJdSda.js",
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
