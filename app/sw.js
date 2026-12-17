// CabinetCAD 0.7.254: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.254-a0423cff";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-atjD89tg.js",
 "./assets/AccessoryPicker-D_SPkJQz.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dnej0SB9.js",
 "./assets/ArrangeTools-BL0VgeUp.js",
 "./assets/AssistantPanel-dnfY_oEU.js",
 "./assets/BackupPlace-CvEqOXna.js",
 "./assets/BallparkDialog-BDPOeXOn.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D38Gm2g6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D5_iw4tK.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DybU2TQc.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BXE3BhRF.js",
 "./assets/CabinetDrawing-Dt-a_r2F.js",
 "./assets/CabinetParts-CD1TBVZQ.js",
 "./assets/CadImport-CyRRPPvk.js",
 "./assets/CarveDialog-JkMzSV_m.js",
 "./assets/CheatSheet-B3LGuMF8.js",
 "./assets/CncPanel-xqeffk1o.js",
 "./assets/CncQuoteDialog-Dhf1lACf.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BOhvoLnc.js",
 "./assets/CommandBox-D-0HTiwG.js",
 "./assets/CommunityPanel-CSPVaFMZ.js",
 "./assets/CutListView-D7lesNJa.js",
 "./assets/CutViewer-mUkiGzZZ.js",
 "./assets/DrawerBoxPage-Rr2dprK-.js",
 "./assets/DrawingSet-DMYKBVHc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-JglrhqDR.js",
 "./assets/FeatureMenu-Wa2jlg6y.js",
 "./assets/FitDialog-6VyCiLuq.js",
 "./assets/FixtureCard-BpGGJPBF.js",
 "./assets/FridgePanelDialog-Co7cjL23.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-znKRoXhj.js",
 "./assets/HoodPage-BErJXcZk.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DHyBwmUz.js",
 "./assets/InteriorEditor-CUfAfTSo.js",
 "./assets/JobDetailsBox-0NaCE1yj.js",
 "./assets/LabelSheets-D_QwVPTG.js",
 "./assets/MachineSetup-BmUMG58x.js",
 "./assets/MatchOverlay-C0E9kTjA.js",
 "./assets/MaterialSwap-DtcjfHwK.js",
 "./assets/MeasureRoom-B6t5CmMM.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DhhdY-8U.js",
 "./assets/MoneyViews-BDywtCgQ.js",
 "./assets/NotComplete-B68sKxDx.js",
 "./assets/OrdersView-BCu-_ye1.js",
 "./assets/PartPicture-BWLcEzvm.js",
 "./assets/PatternDialog-CM6aEeDA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CgIeev6G.js",
 "./assets/PurchasePanel-BSpkAmD3.js",
 "./assets/QuoteDialog-CsDXoVTg.js",
 "./assets/ReportDialog-B6Q6Elwq.js",
 "./assets/RevisionsPanel-ClI4Rckp.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CxwvHm6d.js",
 "./assets/RoomPanel-2MU0HoDz.js",
 "./assets/RoomPlan-BIV6KYnS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-yVuAtToE.js",
 "./assets/SawPlanView-D9IWSQV7.js",
 "./assets/SetUpCnc-F5Aa7h-o.js",
 "./assets/ShapeCard-DeibVWr4.js",
 "./assets/ShapeMark-CQ5m5EPX.js",
 "./assets/ShopDrawingsDialog-Vz387Xv_.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-COz0TtEY.js",
 "./assets/ShortcutSheet-DxM0a8jy.js",
 "./assets/SignOffDialog-C0x3JiC2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C8rfnMU0.js",
 "./assets/TallDoorsDialog-DHuksaN1.js",
 "./assets/WallEditor-D6r93QOc.js",
 "./assets/WallElevation-D91jv47U.js",
 "./assets/WeekView-C1eD4jKK.js",
 "./assets/WhatYouMake-DK3KU1kX.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Br2pKzWf.js",
 "./assets/backupRun-BhiivRsO.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CDA054zl.js",
 "./assets/change-order-DFi9GR7Y.js",
 "./assets/changelog-DkDUekmh.js",
 "./assets/cnc-MKEdH2Ww.js",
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
 "./assets/drawnStockNow-CBR9L1eU.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cu67a3OY.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CpAU922i.js",
 "./assets/index-BfUprSiy.js",
 "./assets/index-CQL94cVC.css",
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
 "./assets/node.browser-gOgVg-uY.js",
 "./assets/outlinesOut-inkfGltS.js",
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
 "./assets/plugins-Bpk3s4cM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DAJFQW94.js",
 "./assets/price-book-CAfJznII.js",
 "./assets/priceBookStore-dRbxRHel.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CxflojsH.js",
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
 "./assets/sketchExport-z0ZMWlAi.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CfHw7EI3.js",
 "./assets/syncRun-OcDhf9tn.js",
 "./assets/syncStatus-gv3GVI62.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DbI9d77s.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DU--SkNM.js",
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
