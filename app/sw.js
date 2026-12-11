// CabinetCAD 0.7.146: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.146-d3497d04";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Cd5tVdcy.js",
 "./assets/AccessoryPicker-CNFJfW_J.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BzfttaSg.js",
 "./assets/ArrangeTools-CwJmCvQ8.js",
 "./assets/AssistantPanel-BjPjQQ2A.js",
 "./assets/BackupPlace-wBQ_HInS.js",
 "./assets/BallparkDialog-Rz4vQ0xr.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CLGbKNrr.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CwGdrIxQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CHuTc5wK.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DG_47vtI.js",
 "./assets/CabinetDrawing-DmJkccsA.js",
 "./assets/CabinetParts-DU-R7dBq.js",
 "./assets/CadImport-BcvfiXPD.js",
 "./assets/CarveDialog-Dp8Clc0D.js",
 "./assets/CheatSheet-BVToRmec.js",
 "./assets/CncPanel-yZl03OT3.js",
 "./assets/CncQuoteDialog-CqMKNFcB.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-C_HEkNCY.js",
 "./assets/CommandBox-CzuX_N4k.js",
 "./assets/CommunityPanel-BNkUi1k5.js",
 "./assets/CutListView-B64a2M2r.js",
 "./assets/CutViewer-Cw6Ag9iI.js",
 "./assets/DrawerBoxPage-BhGtL4AD.js",
 "./assets/DrawingSet-DgE3Hb1B.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C6Ng5QTx.js",
 "./assets/FeatureMenu-Crw51lXO.js",
 "./assets/FitDialog-CU1N-8JA.js",
 "./assets/FixtureCard-CbVEl1hZ.js",
 "./assets/FridgePanelDialog-Ctu7jX5H.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CQH742VJ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-GIWBhREj.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CSRamtc6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BD1h_zfV.js",
 "./assets/JobDetailsBox-Ck5XDEue.js",
 "./assets/LabelSheets-Dh88bzR_.js",
 "./assets/MachineSetup-DwGotAIS.js",
 "./assets/MatchOverlay-DVy5CDTD.js",
 "./assets/MaterialSwap-1NJZC9BQ.js",
 "./assets/MeasureRoom-Dncz_0MV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CB-pXNXe.js",
 "./assets/MoneyViews-DezIgsXl.js",
 "./assets/NotComplete-Bp24gRfd.js",
 "./assets/OrdersView-CCD1fSBq.js",
 "./assets/PartPicture-eDtAuHr2.js",
 "./assets/PatternDialog-2KFWtneF.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BF5ZCz2j.js",
 "./assets/PurchasePanel-BtFtGC4k.js",
 "./assets/QuoteDialog-B_C-9TqC.js",
 "./assets/ReportDialog-7mme2js8.js",
 "./assets/RevisionsPanel-BRSbicqJ.js",
 "./assets/Room3D-B5VdpC8Y.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CDe6995F.js",
 "./assets/RoomPlan-ooQA8d8C.js",
 "./assets/RunSheets-Pg3YuA0K.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BQFzGfa2.js",
 "./assets/SetUpCnc-3KV0WZPB.js",
 "./assets/ShapeCard-_ZQxUHOE.js",
 "./assets/ShapeMark-B6EDv9iW.js",
 "./assets/ShopDrawingsDialog-BOtty-fK.js",
 "./assets/ShopFloor-DdEizaVp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CvwaFXmo.js",
 "./assets/SignOffDialog-BEraWgoW.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B2vt5w8e.js",
 "./assets/TallDoorsDialog-NpcKQ3ao.js",
 "./assets/WallEditor-COQPsvYS.js",
 "./assets/WallElevation-DQpeN8CQ.js",
 "./assets/WeekView-27MBQJNq.js",
 "./assets/WhatYouMake-BjVzOlHL.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CS7mTMdp.js",
 "./assets/backupRun-Dk-v_YMJ.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-C1O_vy4D.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DdnNGZ5V.js",
 "./assets/change-order-Ckl8bdvC.js",
 "./assets/changelog-t8cUm7fZ.js",
 "./assets/cnc-Bb90mocC.js",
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
 "./assets/drawnStockNow-BLDC1dtD.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CKoARlep.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Bv8GLzxO.js",
 "./assets/index-CcJi8stV.js",
 "./assets/index-Dawn3TRp.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dt8CkR1S.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DVSB2FDm.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Cu38ScXa.js",
 "./assets/outlinesOut-BzyvVCxg.js",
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
 "./assets/plugins-yKMwegzt.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-IE7szq78.js",
 "./assets/price-book-C9qqShgQ.js",
 "./assets/priceBookStore-B6H1gCkE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BI74l2wc.js",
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
 "./assets/shopViews-BFG2zcpf.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-7DhHtX3i.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CYTZqcRh.js",
 "./assets/syncRun-DlcR3mup.js",
 "./assets/syncStatus-DW0DptAn.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DJe5LN97.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BOfw-yem.js",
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
