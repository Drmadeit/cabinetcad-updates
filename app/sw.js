// CabinetCAD 0.7.273: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.273-f98c95b6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-De9xWUCA.js",
 "./assets/AccessoryPicker-FAR58kPO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DrOP809Y.js",
 "./assets/ArrangeTools-DLCmE-5J.js",
 "./assets/AssistantPanel-40c0gKiW.js",
 "./assets/BackupPlace-CxDTtciS.js",
 "./assets/BallparkDialog-Dn05999J.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BWakY9RM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cba8qvla.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B2mGV9h8.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CxDVV-Ez.js",
 "./assets/CabinetDrawing-CRx6TwoS.js",
 "./assets/CabinetParts-DQBTHRqB.js",
 "./assets/CadImport-DvUJXJN4.js",
 "./assets/CarveDialog-BtT1oewI.js",
 "./assets/CheatSheet-3GEmtekc.js",
 "./assets/CncPanel-BaalC9wK.js",
 "./assets/CncQuoteDialog-Cn9RoHb8.js",
 "./assets/CncZonePage-5PI0KSkY.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-Cw8Ql3Wr.js",
 "./assets/CommunityPanel-rglVHPBA.js",
 "./assets/CutListView-NbxJLNHX.js",
 "./assets/CutViewer-DuMEFqwW.js",
 "./assets/DrawerBoxPage-D_5t3NVq.js",
 "./assets/DrawingSet-CwTyDlP9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-8KC5EjGS.js",
 "./assets/FeatureMenu-aDXdT5bi.js",
 "./assets/FitDialog-BdgTdDKc.js",
 "./assets/FixtureCard-BkfI4iPd.js",
 "./assets/FridgePanelDialog-DsBgCTnX.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CI4tLx6L.js",
 "./assets/HoodPage-CFs4G3rD.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BBiDiuuw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C4QDRf6o.js",
 "./assets/JobDetailsBox-Dok6Znh0.js",
 "./assets/LabelSheets-CCKTXhd0.js",
 "./assets/MachineSetup-Y4mIkxJL.js",
 "./assets/MatchOverlay-Qcn74D_T.js",
 "./assets/MaterialSwap-C79_Ztg_.js",
 "./assets/MeasureRoom-DJIgdoC1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DsQZfzqF.js",
 "./assets/MoneyViews-C7_dPpYA.js",
 "./assets/NotComplete-swM0KAEI.js",
 "./assets/OrdersView-DJEnTU6e.js",
 "./assets/PartPicture-B3cBPSsu.js",
 "./assets/PatternDialog-Bfh-p4Up.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BiirouV7.js",
 "./assets/PurchasePanel-B1DmSOxH.js",
 "./assets/QuoteDialog-CN8Ao1no.js",
 "./assets/ReportDialog-BM7E8Vxl.js",
 "./assets/RevisionsPanel-DkfHnL9N.js",
 "./assets/Room3D-B2oBtqoq.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BLv4bD75.js",
 "./assets/RoomPlan-CbXOPa5U.js",
 "./assets/RunSheets-B1SUpIRl.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dpry5L0n.js",
 "./assets/SetUpCnc-BqsMbsB6.js",
 "./assets/ShapeCard-sk4_sFiX.js",
 "./assets/ShapeMark-D1wQuYRy.js",
 "./assets/ShopDrawingsDialog-DKyKNmxb.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cqyx23ny.js",
 "./assets/ShortcutSheet-BrwvOUT8.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DMz68fwI.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dk8QeEwy.js",
 "./assets/TallDoorsDialog-DIMLRaCY.js",
 "./assets/WallEditor-DxXp_mn2.js",
 "./assets/WallElevation-BJztGirL.js",
 "./assets/WeekView-CLocGwnV.js",
 "./assets/WhatYouMake-CBqvRLG1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BJj1b1QV.js",
 "./assets/backupRun-DHknuj5U.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CD5jvW_f.js",
 "./assets/change-order-WBcwqmJQ.js",
 "./assets/changelog-HrsI7Lue.js",
 "./assets/cnc-CwadHDDS.js",
 "./assets/commands-CJy6pniI.js",
 "./assets/commands-Co1dOQIK.js",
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
 "./assets/drawnStockNow-CzDNVZq9.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Xqzf5nFp.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Frw6-eIC.js",
 "./assets/index-BN_0Dzpo.js",
 "./assets/index-DTN6GXV9.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D5deQ4c3.js",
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
 "./assets/node.browser-BKWj3G-v.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D99ryaI6.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CyhaUmzF.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CuFe3cfX.js",
 "./assets/price-xhVALKSb.js",
 "./assets/priceBookStore-pU8RoKXP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D3pJUPb_.js",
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
 "./assets/sketchExport-DHut-G93.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DlqzajZH.js",
 "./assets/syncRun-CAY-x9Qr.js",
 "./assets/syncStatus-5-mWg7Qd.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CNIkc6C8.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-E6llbUsU.js",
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
