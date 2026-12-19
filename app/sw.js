// CabinetCAD 0.7.265: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.265-159e446d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-6lz4afs3.js",
 "./assets/AccessoryPicker-D_T0RqZW.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DDRvXlDW.js",
 "./assets/ArrangeTools-Co6gRLyI.js",
 "./assets/AssistantPanel-c7d6mfi_.js",
 "./assets/BackupPlace-k_0sRexK.js",
 "./assets/BallparkDialog-PKmCYBH6.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BcL8hvpU.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ComBTcVZ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DzAN0bVt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-vgZmFHzn.js",
 "./assets/CabinetDrawing-DEtX5fES.js",
 "./assets/CabinetParts-DkKZ0jaE.js",
 "./assets/CadImport-CjfKS3T3.js",
 "./assets/CarveDialog-CdoJo7ct.js",
 "./assets/CheatSheet-CvHj7MG5.js",
 "./assets/CncPanel-BKL3Ti0H.js",
 "./assets/CncQuoteDialog-CbtCYQns.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DGDC9fcT.js",
 "./assets/CommandBox-DIeQf8k7.js",
 "./assets/CommunityPanel-CjeYA0Ic.js",
 "./assets/CutListView-B1dJ094d.js",
 "./assets/CutViewer-C0tiVwd2.js",
 "./assets/DrawerBoxPage-C6Dlhzeq.js",
 "./assets/DrawingSet-CxrWcxlX.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CaTfbtls.js",
 "./assets/FeatureMenu-iHBvIQYl.js",
 "./assets/FitDialog-CmqCruvn.js",
 "./assets/FixtureCard-zCD4t84t.js",
 "./assets/FridgePanelDialog-CQ1guQbM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-FKZDADD5.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D7GspuiJ.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-09qJuSqn.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BSCww0RT.js",
 "./assets/JobDetailsBox-D2KRqCmP.js",
 "./assets/LabelSheets--569BLXu.js",
 "./assets/MachineSetup-CgAwHiXW.js",
 "./assets/MatchOverlay-saPhUBtV.js",
 "./assets/MaterialSwap-vTW8KulY.js",
 "./assets/MeasureRoom-B8-RhdwE.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DFKIIqAC.js",
 "./assets/MoneyViews-A0BTMG2B.js",
 "./assets/NotComplete-D07WmYIW.js",
 "./assets/OrdersView-Dl-D38LF.js",
 "./assets/PartPicture-CTXx_lYk.js",
 "./assets/PatternDialog-DrskuTn8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cj2imI6u.js",
 "./assets/PurchasePanel-C0kPZPDU.js",
 "./assets/QuoteDialog-DYTLQy-_.js",
 "./assets/ReportDialog-D3WQkzqq.js",
 "./assets/RevisionsPanel-CBhXlwf8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CFN5DAZo.js",
 "./assets/RoomPanel-CCfzRpxT.js",
 "./assets/RoomPlan-Ba7-_z_n.js",
 "./assets/RunSheets-DRZsOOvq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DiM-qscu.js",
 "./assets/SetUpCnc-M5ZL1XfD.js",
 "./assets/ShapeCard-DR7F1Ovn.js",
 "./assets/ShapeMark-D4Zvbf_3.js",
 "./assets/ShopDrawingsDialog-zuCF2LJN.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CVxi88w-.js",
 "./assets/ShortcutSheet-BIdcFm35.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Fh4dJK5e.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BX7PChHl.js",
 "./assets/TallDoorsDialog-DDc-c_xa.js",
 "./assets/WallEditor-dm3jRu0c.js",
 "./assets/WallElevation-pM10kSAX.js",
 "./assets/WeekView-B3W5UvUW.js",
 "./assets/WhatYouMake-zGxLEY6C.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Dtao78R5.js",
 "./assets/backupRun-CpZgld68.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Bqw7e-a6.js",
 "./assets/change-order-ChcoIOh-.js",
 "./assets/changelog-xNpFlxdv.js",
 "./assets/cnc-DtlPPF76.js",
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
 "./assets/drawnStockNow-CnNbluQc.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D8WSoabl.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BnLdm6Lc.js",
 "./assets/index-CHR4v9Ku.js",
 "./assets/index-CP_h3-xh.css",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CqAZj3en.js",
 "./assets/outlinesOut-UNzJ2czG.js",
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
 "./assets/plugins-BSvvKX7S.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-Cq_G0HAQ.js",
 "./assets/price-vHz-ZY2v.js",
 "./assets/priceBookStore-DFXMX4jq.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Ci4OgPDY.js",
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
 "./assets/sketchExport-BMlGfiLL.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Co52kQA7.js",
 "./assets/syncRun-Carkuh3X.js",
 "./assets/syncStatus-DD5r180Q.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DaHYHcSd.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BFNuy7M5.js",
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
