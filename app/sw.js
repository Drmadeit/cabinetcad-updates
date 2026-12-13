// CabinetCAD 0.7.176: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.176-dda476ce";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BAQxqg8x.js",
 "./assets/AccessoryPicker-CPIj-zzH.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dg1ZKxPS.js",
 "./assets/ArrangeTools-FK_bYQmG.js",
 "./assets/AssistantPanel-dcwIQpph.js",
 "./assets/BackupPlace-BdMKUWuO.js",
 "./assets/BallparkDialog-kN6EkIQv.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-IuyxRx-F.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C-5kK1v-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Cy1NS4pm.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D_uEM5Am.js",
 "./assets/CabinetDrawing-DCfsNiJi.js",
 "./assets/CabinetParts-BPQUbrIe.js",
 "./assets/CadImport-zZI8c_Dp.js",
 "./assets/CarveDialog-YhRlIyCb.js",
 "./assets/CheatSheet-uIKs9J9z.js",
 "./assets/CncPanel-BuklMnZS.js",
 "./assets/CncQuoteDialog-C5Ks2IqR.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DFy5S6Cl.js",
 "./assets/CommandBox-g-wC1hIy.js",
 "./assets/CommunityPanel-D2QfP-3M.js",
 "./assets/CutListView-Dilj9lkU.js",
 "./assets/CutViewer-Chyr3uCV.js",
 "./assets/DrawerBoxPage-B9NZ2B3J.js",
 "./assets/DrawingSet-D3qZpYSl.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BG4n6DzP.js",
 "./assets/FeatureMenu-RHJGbvG3.js",
 "./assets/FitDialog-DEG_9ELu.js",
 "./assets/FixtureCard-C6whTC6q.js",
 "./assets/FridgePanelDialog-BriHOH0j.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CD2GSkpv.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DIfCziJL.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BN5n8tjW.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BR0rEZdV.js",
 "./assets/JobDetailsBox-B4Kl6zQE.js",
 "./assets/LabelSheets-Bx2WoyYG.js",
 "./assets/MachineSetup-CpYn6XKT.js",
 "./assets/MatchOverlay-D8Qrd1ek.js",
 "./assets/MaterialSwap-Cd5r8qqV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-m_VGKtqc.js",
 "./assets/Model3D-Csyl-C8W.js",
 "./assets/MoneyViews-CJXvuNfv.js",
 "./assets/NotComplete-DAd-NdyO.js",
 "./assets/OrdersView-BQ-GDnPr.js",
 "./assets/PartPicture-DrTMeaYu.js",
 "./assets/PatternDialog-B-FK8gRf.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C3Okot0N.js",
 "./assets/PurchasePanel-uC5_95Ow.js",
 "./assets/QuoteDialog-dI6w3C4Q.js",
 "./assets/ReportDialog-9vlHv390.js",
 "./assets/RevisionsPanel-BHXj8EB6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D4ktcOq4.js",
 "./assets/RoomPanel-DGeZFS1J.js",
 "./assets/RoomPlan-BTaHsOnf.js",
 "./assets/RunSheets-D5SAwxb4.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BtgKgDW5.js",
 "./assets/SetUpCnc-BflS0xtE.js",
 "./assets/ShapeCard-Ca6GlCxI.js",
 "./assets/ShapeMark-BmWU1RbO.js",
 "./assets/ShopDrawingsDialog-CdHB3T6y.js",
 "./assets/ShopFloor-Bv60YMav.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BOXy4WQ1.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-WJ-5QGGP.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D6vwHhrS.js",
 "./assets/TallDoorsDialog-DDP5oDco.js",
 "./assets/WallEditor-BvovNgde.js",
 "./assets/WallElevation-JkFORG5E.js",
 "./assets/WeekView-DKatLDy0.js",
 "./assets/WhatYouMake-B3tBh7GV.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BTPhmG_b.js",
 "./assets/backupRun-Cv9VttEo.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-CME5HqkK.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DCMzm0zS.js",
 "./assets/change-order-BX_Zw9Rc.js",
 "./assets/changelog-CqJEPwXG.js",
 "./assets/cnc-C-D2NdjO.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DFnMV9vh.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-EIPFHzk7.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CeLGarwj.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-Dqz9ZD0Y.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-37m1GQIu.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-fJKX89Qb.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DyclvCbL.js",
 "./assets/outlinesOut-CSKvqcxj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-CxMRsdbS.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CMoHxLkp.js",
 "./assets/price-book-D-S3qDi3.js",
 "./assets/priceBookStore-CWB7qt9F.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CcNuJBAR.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CB8hcfL3.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-DTDBlqHP.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BhPbtqU-.js",
 "./assets/syncRun-DPejEXJS.js",
 "./assets/syncStatus-BDz8EjMX.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BOQZ6UTm.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CONUn07x.js",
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
