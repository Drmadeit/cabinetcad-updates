// CabinetCAD 0.7.231: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.231-3f152a99";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DKFluixl.js",
 "./assets/AccessoryPicker-MbWCwl3D.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-4wQ2RdGn.js",
 "./assets/ArrangeTools-Dn2KHXqh.js",
 "./assets/AssistantPanel-D1WXvCTL.js",
 "./assets/BackupPlace-BbOKtspi.js",
 "./assets/BallparkDialog-BPGP2rk1.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DtocTl3B.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DJ7QvMhQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DsCkhMmB.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Bgc7qE51.js",
 "./assets/CabinetDrawing-Bjb-Jivr.js",
 "./assets/CabinetParts-BcqObstk.js",
 "./assets/CadImport-BSV0bY2m.js",
 "./assets/CarveDialog-CXEVyoXd.js",
 "./assets/CheatSheet-2nS6XkM5.js",
 "./assets/CncPanel-BP-xNoKX.js",
 "./assets/CncQuoteDialog-fToAtT2f.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CH0qg7tE.js",
 "./assets/CommandBox-B7vWXQjh.js",
 "./assets/CommunityPanel-B_BaeS5Q.js",
 "./assets/CutListView-D1zVcuJ9.js",
 "./assets/CutViewer-BbhrFvsX.js",
 "./assets/DrawerBoxPage-CdE55mMI.js",
 "./assets/DrawingSet-Bskb1bVO.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DQbc3JWN.js",
 "./assets/FeatureMenu-nZ5xDdG6.js",
 "./assets/FitDialog-CphY0iSX.js",
 "./assets/FixtureCard-CohibA-X.js",
 "./assets/FridgePanelDialog-DGSuoynm.js",
 "./assets/HardwarePicker-BOktpqvM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-05Fs7fgE.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-2zwiNQ_2.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DKvIB2Y3.js",
 "./assets/JobDetailsBox-C_v8C9An.js",
 "./assets/LabelSheets-DtZGo-58.js",
 "./assets/MachineSetup-D8due9HZ.js",
 "./assets/MatchOverlay-CU3GpCFe.js",
 "./assets/MaterialSwap-BQ7wXHPX.js",
 "./assets/MeasureRoom-Dgc8_mSQ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DKgVVMmq.js",
 "./assets/MoneyViews-C8g4zwc9.js",
 "./assets/NotComplete-QGKXgMPj.js",
 "./assets/OrdersView-Ccbw3U5z.js",
 "./assets/PartPicture-CKam-Lt1.js",
 "./assets/PatternDialog-CaJwQkcn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CN3bWblx.js",
 "./assets/PurchasePanel-Bkfpczef.js",
 "./assets/QuoteDialog-D5D3D4AE.js",
 "./assets/ReportDialog-Da63rE-o.js",
 "./assets/RevisionsPanel-BVwPWhx4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-pnIjLsGI.js",
 "./assets/RoomPanel-kEp0y8Lu.js",
 "./assets/RoomPlan-Dc38EG6O.js",
 "./assets/RunSheets-DP3fcVTD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Ijg7rIlk.js",
 "./assets/SetUpCnc-BxhLV9D9.js",
 "./assets/ShapeCard-Mwoes45X.js",
 "./assets/ShapeMark-xDemdJRQ.js",
 "./assets/ShopDrawingsDialog-DtQqFEnv.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DovpkRLv.js",
 "./assets/ShortcutSheet-xycAeKkH.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CDIPHbbF.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CoD3mfrB.js",
 "./assets/TallDoorsDialog-BObcmQgr.js",
 "./assets/WallEditor-BF0ueAXI.js",
 "./assets/WallElevation-B1Gemvxl.js",
 "./assets/WeekView-B2gopdPW.js",
 "./assets/WhatYouMake-B_szg_1u.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DYs7JKQN.js",
 "./assets/backupRun-BG9JO5n0.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-2rBJtJzL.js",
 "./assets/change-order-DoVoeBcq.js",
 "./assets/changelog-Dp9LQupC.js",
 "./assets/cnc-BS5_doAx.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/commands-zdg2yGOY.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CO_w1kGG.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DCHNH1uu.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-LhivEE0v.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BJcX2OCw.js",
 "./assets/index-D5EZeMVd.css",
 "./assets/index-D7KQcsgJ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-8h5-VHly.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CE3_GNh3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bponan0N.js",
 "./assets/model-HkkueOjt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D2E2Fx3m.js",
 "./assets/outlinesOut-DzD2tHWq.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-B5qh3RPk.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DeT1TO_f.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DzFT8F6S.js",
 "./assets/plugins-Bbu_XH92.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BSPBAxrX.js",
 "./assets/price-book-CqViTjYQ.js",
 "./assets/priceBookStore-DRWKDVtB.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DsnltZvo.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CstF-ub8.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Dn2WYSux.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-5kDHV0gY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C6keTSeM.js",
 "./assets/sketchExport-BxA3Sdtl.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CyLHS4qw.js",
 "./assets/syncRun-BHEQy3UU.js",
 "./assets/syncStatus-uhMnl_vR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-COXcB0aq.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-zKlOcdR_.js",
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
