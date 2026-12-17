// CabinetCAD 0.7.256: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.256-b9b92fa4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CMG3ZGI8.js",
 "./assets/AccessoryPicker-DZiCdwAW.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CHkh_AP7.js",
 "./assets/ArrangeTools-BukbITJW.js",
 "./assets/AssistantPanel-qcyp4ypd.js",
 "./assets/BackupPlace-BhuBGk65.js",
 "./assets/BallparkDialog-UdvVFV5t.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BeLX4P9t.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DRm5Yuvk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Dh179MbU.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-u7A6GWbB.js",
 "./assets/CabinetDrawing-BHNpODAH.js",
 "./assets/CabinetParts-B8MlDLbE.js",
 "./assets/CadImport-B5Uar6HY.js",
 "./assets/CarveDialog-B_v6jiEy.js",
 "./assets/CheatSheet-DXiG14z_.js",
 "./assets/CncPanel-DSAKDzG6.js",
 "./assets/CncQuoteDialog-kgv2WLkz.js",
 "./assets/CncZonePage-50XGMoUa.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-wTWaLoR2.js",
 "./assets/CommunityPanel-DgbhFRN8.js",
 "./assets/CutListView-Cw2AHUoa.js",
 "./assets/CutViewer-BBpIuion.js",
 "./assets/DrawerBoxPage-DSiK1Awn.js",
 "./assets/DrawingSet-DP2pwUfq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BYC1mzDq.js",
 "./assets/FeatureMenu-BmFhdNqQ.js",
 "./assets/FitDialog-D91wPWBJ.js",
 "./assets/FixtureCard-BWZw1nRk.js",
 "./assets/FridgePanelDialog-DrYcL0hX.js",
 "./assets/HardwarePicker-B8-3GZNV.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CVJ9hLON.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DeeaR6sO.js",
 "./assets/InteriorEditor-DPH1OcfF.js",
 "./assets/JobDetailsBox-BSAiq3ex.js",
 "./assets/LabelSheets-CZSDbcm6.js",
 "./assets/MachineSetup-BBqLeVoV.js",
 "./assets/MatchOverlay-CRznJvBU.js",
 "./assets/MaterialSwap-CeuoVo8U.js",
 "./assets/MeasureRoom-BMQLPMcs.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B01GH7Kf.js",
 "./assets/MoneyViews-3crYzd65.js",
 "./assets/NotComplete-atzdpT68.js",
 "./assets/OrdersView-D55g_SQg.js",
 "./assets/PartPicture-CRU92VLd.js",
 "./assets/PatternDialog-DXkBKyRL.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-PEldFb6W.js",
 "./assets/PurchasePanel-NM73iXx4.js",
 "./assets/QuoteDialog-Bi29UqDu.js",
 "./assets/ReportDialog-12QKN6JA.js",
 "./assets/RevisionsPanel-Dw0Hnwik.js",
 "./assets/Room3D-B4Uw9CY9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BKoGIuU6.js",
 "./assets/RoomPlan-B4aWg1wZ.js",
 "./assets/RunSheets-CrftLhHY.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CiBHPVvo.js",
 "./assets/SetUpCnc-CY7sdOwC.js",
 "./assets/ShapeCard-C4OGou6l.js",
 "./assets/ShapeMark-BBwxNoRH.js",
 "./assets/ShopDrawingsDialog-C74nALkh.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-qlQKJGYa.js",
 "./assets/ShortcutSheet-BCXIUONg.js",
 "./assets/SignOffDialog-BXFzoS4w.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CDC30rMC.js",
 "./assets/TallDoorsDialog-BeTsedDy.js",
 "./assets/WallEditor-Cu7Tn9pH.js",
 "./assets/WallElevation-DmK9K9tf.js",
 "./assets/WeekView-cZEKOPuZ.js",
 "./assets/WhatYouMake-fRycedjp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CaJmqDzU.js",
 "./assets/backupRun-BYr1_tQd.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DdwVdgGx.js",
 "./assets/change-order-92RquL44.js",
 "./assets/changelog-sAJyXmWT.js",
 "./assets/cnc-CCL5nJs5.js",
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
 "./assets/drawnStockNow-SPqPk48h.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-aeUt3FD1.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BNFKDTor.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-weQQyLTS.js",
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
 "./assets/node.browser-CoQuSgZo.js",
 "./assets/outlinesOut-rsDCkquN.js",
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
 "./assets/plugins-BXYQpQ8x.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dj7vZaES.js",
 "./assets/price-book-CQ7eSXHx.js",
 "./assets/priceBookStore-C7wHFNer.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CyTNLPFL.js",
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
 "./assets/sketchExport-BaEerqI8.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DsDYX_-w.js",
 "./assets/syncRun-Cyrl4dAj.js",
 "./assets/syncStatus-BAhDmUFT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DYcL8CDD.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DzAl3XT-.js",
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
