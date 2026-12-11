// CabinetCAD 0.7.149: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.149-eb9b3cc3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-lG_rbdUg.js",
 "./assets/AccessoryPicker-CZEikDgC.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-FSxOZRVE.js",
 "./assets/ArrangeTools-BR91Dejn.js",
 "./assets/AssistantPanel-DvakrE7g.js",
 "./assets/BackupPlace-5owae4tn.js",
 "./assets/BallparkDialog-Cc6QNBMX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DlBawk_m.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BBzeVJOw.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-r5EozNSG.js",
 "./assets/BuiltInDialog-BhSVMYmJ.js",
 "./assets/CabinetDrawing-BbxV6qKj.js",
 "./assets/CabinetParts-C5A8diVk.js",
 "./assets/CadImport-DnKpWZYi.js",
 "./assets/CarveDialog-CAS1FC4m.js",
 "./assets/CheatSheet-DWZKBSbA.js",
 "./assets/CncPanel-DIfObMPQ.js",
 "./assets/CncQuoteDialog-dv6NN1Of.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-uvGMFx0N.js",
 "./assets/CommandBox-Di_fY-Pg.js",
 "./assets/CommunityPanel-B0USh6mc.js",
 "./assets/CutListView-DRU9mzey.js",
 "./assets/CutViewer-aHQlkcqm.js",
 "./assets/DrawerBoxPage-B_dkIzga.js",
 "./assets/DrawingSet-hgm4_624.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C7wULadU.js",
 "./assets/FeatureMenu-BQ7JeTUT.js",
 "./assets/FitDialog-Bl40o9zs.js",
 "./assets/FixtureCard-5TpmLT6l.js",
 "./assets/FridgePanelDialog-C4mycXa0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-uAa1VfGe.js",
 "./assets/HoodPage-93-6e5tA.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-_QQClD4s.js",
 "./assets/InteriorEditor-BG9vISFY.js",
 "./assets/JobDetailsBox-DVuF9Zuu.js",
 "./assets/LabelSheets-DvV79P0U.js",
 "./assets/MachineSetup-DPuXRvRt.js",
 "./assets/MatchOverlay-DCLnG_JT.js",
 "./assets/MaterialSwap-BkihPOYC.js",
 "./assets/MeasureRoom-D7gAkeHi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CQYejybE.js",
 "./assets/MoneyViews-Cqe9x2Sd.js",
 "./assets/NotComplete-cgcQok-s.js",
 "./assets/OrdersView-BxExRYx8.js",
 "./assets/PartPicture-B3_VOYnX.js",
 "./assets/PatternDialog-BITYEhoS.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DqP_6vB9.js",
 "./assets/PurchasePanel-Dxdw2OM-.js",
 "./assets/QuoteDialog-RqezXAoR.js",
 "./assets/ReportDialog-HSz1YZbj.js",
 "./assets/RevisionsPanel-BaYRk6S5.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C4_EqRuc.js",
 "./assets/RoomPanel-CMliX9Le.js",
 "./assets/RoomPlan-oW2HQ2JN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-tKsqkMUJ.js",
 "./assets/SawPlanView-BtlUYQD2.js",
 "./assets/SetUpCnc-vLJuuvPh.js",
 "./assets/ShapeCard-Bfcxx_sH.js",
 "./assets/ShapeMark-BWAWnGSK.js",
 "./assets/ShopDrawingsDialog-cYI5EzuO.js",
 "./assets/ShopFloor-D5EzHzKm.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BmFeIuAo.js",
 "./assets/SignOffDialog-BqwuINCB.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DAAPygnF.js",
 "./assets/TallDoorsDialog-Bi_0wXXn.js",
 "./assets/WallEditor-D2Simn4U.js",
 "./assets/WallElevation-DXdyC-Ey.js",
 "./assets/WeekView-BFhqExZW.js",
 "./assets/WhatYouMake-D-TcIJtq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-lodxIE2_.js",
 "./assets/backupRun-BI6bsod6.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-B-6c8-pZ.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ClsZ1w4r.js",
 "./assets/change-order-DePFx5dL.js",
 "./assets/changelog-QPVs2ZTk.js",
 "./assets/cnc-B1MrhK7J.js",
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
 "./assets/drawnStockNow-DiTRaPIv.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-oBuhDWdK.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-yMO8oirI.js",
 "./assets/index-CH7picdZ.js",
 "./assets/index-COyYiw3O.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BIplTLyG.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-QjFeGQ9L.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CczcOzVd.js",
 "./assets/outlinesOut-BMHEXPmF.js",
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
 "./assets/plugins-BN9L6Mwp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DC6xuc5j.js",
 "./assets/price-book-B82CZc5X.js",
 "./assets/priceBookStore-BduHRkQa.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bvpe54Bg.js",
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
 "./assets/shopViews-D2TvH8Mo.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CGTouAJj.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BYldbSwm.js",
 "./assets/syncRun-BlOR4VOu.js",
 "./assets/syncStatus-Bk0x_c7d.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BzYl4p6K.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BSem-LA5.js",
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
