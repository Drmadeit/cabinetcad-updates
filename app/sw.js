// CabinetCAD 0.7.275: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.275-abc1df1e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BFTbdHtf.js",
 "./assets/AccessoryPicker-ChUjUZtI.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-j8OmkyMt.js",
 "./assets/ArrangeTools-Dre5O2NT.js",
 "./assets/AssistantPanel-BmXnaRG-.js",
 "./assets/BackupPlace-BU9lXhWO.js",
 "./assets/BallparkDialog-B11Sa5iJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DfEt9mkn.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DtChmzdZ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-yf9Mmyg2.js",
 "./assets/BuiltInDialog-BuGrHji2.js",
 "./assets/CabinetDrawing-KhKLL5x-.js",
 "./assets/CabinetParts-Dbmwn8aK.js",
 "./assets/CadImport-qPJUbYCZ.js",
 "./assets/CarveDialog-CWigZU1K.js",
 "./assets/CheatSheet-DjM5unAa.js",
 "./assets/CncPanel-DbPWUAKh.js",
 "./assets/CncQuoteDialog-CG53L2KU.js",
 "./assets/CncZonePage-BCI55QF6.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-D6lmqHGx.js",
 "./assets/CommunityPanel-BdWSkzs6.js",
 "./assets/CutListView-RRSn0FmM.js",
 "./assets/CutViewer-DlPAhrxi.js",
 "./assets/DrawerBoxPage-Dx-3PhOV.js",
 "./assets/DrawingSet-BP2nE0gp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cr6oB4As.js",
 "./assets/FeatureMenu-pArTO-sn.js",
 "./assets/FitDialog-XoGxlIfn.js",
 "./assets/FixtureCard-B3ONqyh6.js",
 "./assets/FridgePanelDialog-DLoMdNtD.js",
 "./assets/HardwarePicker-B19h2_7G.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-ClAleco8.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DCOA0RYa.js",
 "./assets/InteriorEditor-DTJQ5F7c.js",
 "./assets/JobDetailsBox-EqSY_S-_.js",
 "./assets/LabelSheets-B7FTxWI5.js",
 "./assets/MachineSetup-DOJ_IyhI.js",
 "./assets/MatchOverlay-Cpprru0j.js",
 "./assets/MaterialSwap-D2QUsoZc.js",
 "./assets/MeasureRoom-D7A2tqew.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DbgDlCxM.js",
 "./assets/MoneyViews-3YUjj91h.js",
 "./assets/NotComplete-Co_WtHnE.js",
 "./assets/OrdersView-Bwux8EsB.js",
 "./assets/PartPicture-BTaXjOyZ.js",
 "./assets/PatternDialog-rfdxrIZ_.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DUM64gy4.js",
 "./assets/PurchasePanel-CfE1pJzc.js",
 "./assets/QuoteDialog-DeygXN3G.js",
 "./assets/ReportDialog-chO3_0Wr.js",
 "./assets/RevisionsPanel-wxknelQe.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CSFHdrba.js",
 "./assets/RoomPanel-MNoAreT6.js",
 "./assets/RoomPlan-DZMQX3yu.js",
 "./assets/RunSheets-C39e8DwN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-7VlX9jAy.js",
 "./assets/SetUpCnc-D7geqYAQ.js",
 "./assets/ShapeCard-CSpBMrzb.js",
 "./assets/ShapeMark-DHrts7mX.js",
 "./assets/ShopDrawingsDialog-Bs1FvwME.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CUC1H4zz.js",
 "./assets/ShortcutSheet-D4ciAMA3.js",
 "./assets/SignOffDialog-BMo4ZjfM.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BfefV6ub.js",
 "./assets/TallDoorsDialog-CY3KOS3e.js",
 "./assets/WallEditor-j1bmyJtF.js",
 "./assets/WallElevation-xh7Ye2aU.js",
 "./assets/WeekView-BDDcu_2o.js",
 "./assets/WhatYouMake-DbXwoQXS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DbiPTEkj.js",
 "./assets/backupRun-q2-bhgFO.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-r7IWKoZV.js",
 "./assets/change-order-DZ7WsaZO.js",
 "./assets/changelog-4qWB4DZe.js",
 "./assets/cnc-DxhUMEh9.js",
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
 "./assets/drawnStockNow-Db-GZ2Aq.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CkPdFhjY.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BTTh1nYN.js",
 "./assets/index-DTN6GXV9.css",
 "./assets/index-DwjgIdAJ.js",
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
 "./assets/node.browser-Dz4VH9RL.js",
 "./assets/outlinesOut-BrwCqqa2.js",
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
 "./assets/plugins-CUwodsIs.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DcstQqsK.js",
 "./assets/price-book-DkS8XXxR.js",
 "./assets/priceBookStore-Bn2tAVeJ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-2-skcrsw.js",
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
 "./assets/sketchExport-DA79UsF2.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BDbHTXQf.js",
 "./assets/syncRun-B150JohG.js",
 "./assets/syncStatus-BUaDKUaP.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CMtyvqSJ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B5A1-W7F.js",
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
