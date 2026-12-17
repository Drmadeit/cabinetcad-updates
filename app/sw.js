// CabinetCAD 0.7.255: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.255-54e970af";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D7TXucL-.js",
 "./assets/AccessoryPicker-C5I_0ggJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-bVvyIkao.js",
 "./assets/ArrangeTools-YWv3spti.js",
 "./assets/AssistantPanel-BSQajak4.js",
 "./assets/BackupPlace-DSErtk_6.js",
 "./assets/BallparkDialog-B1Hp6bM0.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D2zaP_ZV.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CX0NCfUq.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Ns6F8Evu.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DEeeK_ez.js",
 "./assets/CabinetDrawing-C9QI9boX.js",
 "./assets/CabinetParts-Fdr6GXyA.js",
 "./assets/CadImport-DsjcaIcP.js",
 "./assets/CarveDialog-DeQRizf3.js",
 "./assets/CheatSheet-nmsFcjre.js",
 "./assets/CncPanel-DNV4yWs7.js",
 "./assets/CncQuoteDialog-CwotmGu_.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-MTXqpfqx.js",
 "./assets/CommandBox-GNopLyHI.js",
 "./assets/CommunityPanel-Cp92FJXU.js",
 "./assets/CutListView-CszA-Izq.js",
 "./assets/CutViewer-g50OfZEl.js",
 "./assets/DrawerBoxPage-d3XkYBCz.js",
 "./assets/DrawingSet-DIS5Q3Kb.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-vxXlK1KY.js",
 "./assets/FeatureMenu-Bgq8BKrB.js",
 "./assets/FitDialog-CYA9qmbQ.js",
 "./assets/FixtureCard-BpZhnfhY.js",
 "./assets/FridgePanelDialog-B-cs_bcW.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CRWXuD00.js",
 "./assets/HoodPage-B-A5xQI2.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-B78x2e2L.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-vqO4q-AI.js",
 "./assets/JobDetailsBox-D206nkhW.js",
 "./assets/LabelSheets-BoEgeTl5.js",
 "./assets/MachineSetup-DOfL1mBk.js",
 "./assets/MatchOverlay-DFkTLG-L.js",
 "./assets/MaterialSwap-BNC52ib6.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-Znkd_s1c.js",
 "./assets/Model3D-BxzPSp3k.js",
 "./assets/MoneyViews-BEMOzeaI.js",
 "./assets/NotComplete-X802SUXT.js",
 "./assets/OrdersView-CII0q7A2.js",
 "./assets/PartPicture-C4usB10c.js",
 "./assets/PatternDialog-C3l7W4Xj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-FFRmbc27.js",
 "./assets/PurchasePanel-Czyo6HQ0.js",
 "./assets/QuoteDialog-lJWQ6Ntx.js",
 "./assets/ReportDialog-Dk6UwZGw.js",
 "./assets/RevisionsPanel-C_w6ev9K.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C_Z8E14o.js",
 "./assets/RoomPanel-CAGaD4V5.js",
 "./assets/RoomPlan-CFyO387K.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-evqC2LXo.js",
 "./assets/SawPlanView--sVCYtGx.js",
 "./assets/SetUpCnc-NNXXhp9I.js",
 "./assets/ShapeCard-CVd2-xzy.js",
 "./assets/ShapeMark-B5tdmPjI.js",
 "./assets/ShopDrawingsDialog-Mchhtzd2.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-xl_qh3WC.js",
 "./assets/ShortcutSheet-C_sNa1JC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-w_D_5v8K.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DECCnQi1.js",
 "./assets/TallDoorsDialog-CT7Ipcmz.js",
 "./assets/WallEditor-BaJxbbot.js",
 "./assets/WallElevation-DfzhsHQR.js",
 "./assets/WeekView-CpYYDgVR.js",
 "./assets/WhatYouMake-CQlCPG8T.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-3NkcK7tS.js",
 "./assets/backupRun-CiPhQX6q.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BVb7Wq3Q.js",
 "./assets/change-order-8kKgMgBf.js",
 "./assets/changelog-II6e6X8n.js",
 "./assets/cnc-BrSaH0Du.js",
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
 "./assets/drawnStockNow-CHXwpRMn.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-R1H6b6fS.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CEkysUIr.js",
 "./assets/index-YvAxHjvQ.js",
 "./assets/index-mGm0qDqM.css",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CW6-f1xp.js",
 "./assets/outlinesOut-CGhlHYR-.js",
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
 "./assets/plugins-auerhIwU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CJi1a5v-.js",
 "./assets/price-book-BpFgzVnx.js",
 "./assets/priceBookStore-ckNV-t6D.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BxYZwPiQ.js",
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
 "./assets/sketchExport-Ct8W9ZWv.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CP2sA70P.js",
 "./assets/syncRun-C2zUnYl2.js",
 "./assets/syncStatus-DSu6LoNw.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BiH3SGIl.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BbI56msU.js",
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
