// CabinetCAD 0.7.253: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.253-775d784a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CfWpNCct.js",
 "./assets/AccessoryPicker-C1pksCLK.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DHJMlxHj.js",
 "./assets/ArrangeTools-C8fbk9bJ.js",
 "./assets/AssistantPanel-N5KfnbsP.js",
 "./assets/BackupPlace-DwJUugqJ.js",
 "./assets/BallparkDialog-Dr9bfafx.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-a4qMK_lN.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DQj5sQf5.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D8ajUkQd.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-LllP4HeW.js",
 "./assets/CabinetDrawing-CayiBd9n.js",
 "./assets/CabinetParts-Gq24r6aN.js",
 "./assets/CadImport-Bv5GU9qx.js",
 "./assets/CarveDialog-B08-cXAd.js",
 "./assets/CheatSheet-DtrgvXNc.js",
 "./assets/CncPanel-BKON6Ecv.js",
 "./assets/CncQuoteDialog-4km8Txfm.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bfei4rCO.js",
 "./assets/CommandBox-DGBZoa8X.js",
 "./assets/CommunityPanel-1RWpFB6y.js",
 "./assets/CutListView-DhmULzw3.js",
 "./assets/CutViewer-DDEyKlCR.js",
 "./assets/DrawerBoxPage-DNEWVddV.js",
 "./assets/DrawingSet-BkwIlrvl.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cm7pf0VO.js",
 "./assets/FeatureMenu-BiAnZ8jn.js",
 "./assets/FitDialog-MWAuAXTb.js",
 "./assets/FixtureCard-C0sZ12yS.js",
 "./assets/FridgePanelDialog-C3n_DwJL.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-T9MWKqy9.js",
 "./assets/HoodPage-BdgeELUC.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C1J3wfUU.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D0GdY3fi.js",
 "./assets/JobDetailsBox-CKXF8ras.js",
 "./assets/LabelSheets-BngJAWLR.js",
 "./assets/MachineSetup-BOtnsYbs.js",
 "./assets/MatchOverlay-DPqware-.js",
 "./assets/MaterialSwap-B6_njDjW.js",
 "./assets/MeasureRoom-DX-8PMHd.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DJfZjrUo.js",
 "./assets/MoneyViews-CbTRTBkG.js",
 "./assets/NotComplete-D99oBF_Q.js",
 "./assets/OrdersView-BrWyuinN.js",
 "./assets/PartPicture-DQ_AESYT.js",
 "./assets/PatternDialog-BzQy4wtY.js",
 "./assets/Photos-B54n6U28.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-D3_DN065.js",
 "./assets/QuoteDialog-Bf9nmhPo.js",
 "./assets/ReportDialog-zDaF4t3Q.js",
 "./assets/RevisionsPanel-DrY2lpyx.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D3tN8tZ2.js",
 "./assets/RoomPanel-DB3lxZP6.js",
 "./assets/RoomPlan-DaJwJhe2.js",
 "./assets/RunSheets-DgvQuzBu.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C2yy0k7H.js",
 "./assets/SetUpCnc-CyFbtFjF.js",
 "./assets/ShapeCard-D51aAxhn.js",
 "./assets/ShapeMark-1HSRyH_G.js",
 "./assets/ShopDrawingsDialog-CfL9cD_4.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CcbNkK-5.js",
 "./assets/ShortcutSheet-DvTzeq8_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-tk_CX4WX.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DXC2rDqG.js",
 "./assets/TallDoorsDialog-7hBzGHDv.js",
 "./assets/WallEditor-BIJq-mIX.js",
 "./assets/WallElevation-CcwSoFEl.js",
 "./assets/WeekView-lHWZq61j.js",
 "./assets/WhatYouMake-Bk8zDFqx.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Dp36PTTT.js",
 "./assets/backupRun-B_gpVSgb.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CO0vcttr.js",
 "./assets/change-order-DTjN66cZ.js",
 "./assets/changelog-DjwtCJVk.js",
 "./assets/cnc-Do_YeSJo.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Qb66BjN3.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-_b74xle6.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BWyrBnjb.js",
 "./assets/index-D0VznSZd.css",
 "./assets/index-upKiCEJf.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BshDJQD5.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DYZLtZ2i.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-Cj6uemKk.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-ByV8Fu_X.js",
 "./assets/price-book-CnqCGnsk.js",
 "./assets/priceBookStore-BbT5ZP_T.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-c6Tvn_kJ.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-ClV8foLi.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BlPHypGI.js",
 "./assets/syncRun-CRsvw_-f.js",
 "./assets/syncStatus-DP6XkkY8.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C1G24yjF.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-cniiAdBS.js",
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
