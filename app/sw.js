// CabinetCAD 0.7.199: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.199-622fade5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DCsbjVqO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-mLWuOriK.js",
 "./assets/AccountPlace-BBmitL8n.js",
 "./assets/ArrangeTools-BWaOsLxC.js",
 "./assets/AssistantPanel-D6tjc0B-.js",
 "./assets/BackupPlace-Ruve8_Y1.js",
 "./assets/BallparkDialog-ebCIqZr_.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BLGgefhX.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DGjB-s6r.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-kfdyL6Qz.js",
 "./assets/BuiltInDialog-Drl6FOq8.js",
 "./assets/CabinetDrawing-DyiamSCa.js",
 "./assets/CabinetParts-D4DceCeD.js",
 "./assets/CadImport-DxJ-7Wny.js",
 "./assets/CarveDialog-cZCS-iix.js",
 "./assets/CheatSheet-DjKGFDt2.js",
 "./assets/CncPanel-DLgcpRjG.js",
 "./assets/CncQuoteDialog-TCt7Bzya.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CrmnmYP5.js",
 "./assets/CommandBox-CCUFmz6f.js",
 "./assets/CommunityPanel-C8LUfeRF.js",
 "./assets/CutListView-CFIaHo1q.js",
 "./assets/CutViewer-D7AMjZnb.js",
 "./assets/DrawerBoxPage-CH9WSTh3.js",
 "./assets/DrawingSet-BSscp8kI.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-asN8Cnw0.js",
 "./assets/FeatureMenu-BtnexEiK.js",
 "./assets/FitDialog-XADGKhdB.js",
 "./assets/FixtureCard-DzeqdrFc.js",
 "./assets/FridgePanelDialog-CAYvyB-q.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-K_z3nHMB.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-aYksONeA.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DudX7EBt.js",
 "./assets/InteriorEditor-D7VkQyBm.js",
 "./assets/JobDetailsBox-Bm_LNT2B.js",
 "./assets/LabelSheets-EUOe0zfv.js",
 "./assets/MachineSetup-DIDkhANV.js",
 "./assets/MatchOverlay-WiNrGdFZ.js",
 "./assets/MaterialSwap-eAn_WB8M.js",
 "./assets/MeasureRoom-Djwoayn0.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-oXz5oMds.js",
 "./assets/MoneyViews-CEMUJJ8z.js",
 "./assets/NotComplete-CCSANOiG.js",
 "./assets/OrdersView-CskDtVEa.js",
 "./assets/PartPicture-DRi76sS3.js",
 "./assets/PatternDialog-VVTlFI_k.js",
 "./assets/Photos-8QPRTj_b.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-rldgqpgX.js",
 "./assets/QuoteDialog-Dpeq9QbY.js",
 "./assets/ReportDialog-BwsbswS9.js",
 "./assets/RevisionsPanel-uOtluRNk.js",
 "./assets/Room3D-BH_uMKpv.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-C5G_TH5d.js",
 "./assets/RoomPlan-CyAgSDlu.js",
 "./assets/RunSheets-6S4OcrEm.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cq8EW0Pj.js",
 "./assets/SetUpCnc-BBelx6A1.js",
 "./assets/ShapeCard-DImHqQB1.js",
 "./assets/ShapeMark-DRHewqgA.js",
 "./assets/ShopDrawingsDialog-CEjA6XVX.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BVcAP1Ft.js",
 "./assets/ShortcutSheet-B7-QFkDx.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D6cEKIIl.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BEIsoqCk.js",
 "./assets/TallDoorsDialog-YuUARMgc.js",
 "./assets/WallEditor-bt0yjklH.js",
 "./assets/WallElevation-BC-bh9Gy.js",
 "./assets/WeekView-CF0-FcXq.js",
 "./assets/WhatYouMake-CcVw0Gee.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CPGC0uLS.js",
 "./assets/backupRun-DjlIyWJw.js",
 "./assets/bad-spots-euUkDr8U.js",
 "./assets/brep-C4Ql8o69.js",
 "./assets/build-sheet-CWrtPV-X.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CpWHvsmb.js",
 "./assets/change-order-DCBAVp89.js",
 "./assets/changelog-B8eB5aao.js",
 "./assets/cnc-Bnd_R0xP.js",
 "./assets/commands-DQ7i7KzI.js",
 "./assets/commands-DTK9Cq3M.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BbBExyUp.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-iztSCOgP.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CcTgDmK3.js",
 "./assets/engine-DtUMoj9X.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-BfnmpHQQ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DdfI3B89.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C13ISAmr.js",
 "./assets/index-DVlL_MST.js",
 "./assets/index-ECajscIx.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-M0A1S5VH.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CKCkik2k.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-D0mWvr-v.js",
 "./assets/model-gEJTFdaK.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DS_2Zluc.js",
 "./assets/outlinesOut-CMhxg0i1.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BWF_3rfH.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DN8wHmTp.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DSEqRL1D.js",
 "./assets/plugins-DdCYZkmf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BW8kWnnb.js",
 "./assets/price-book-e3K1pMEj.js",
 "./assets/priceBookStore-s1l8mNhg.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BMR73Jw2.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-mCUsEWeL.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-B6CX0dfG.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CxaYluwo.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C5aBKIPQ.js",
 "./assets/sketchExport-iB1ToEpt.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-sVLoG7Gs.js",
 "./assets/syncRun-QlXqsb2o.js",
 "./assets/syncStatus-BpYlQBkO.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dt2fsX7p.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bw9UeSfZ.js",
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
