// CabinetCAD 0.7.220: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.220-5d599a9e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-dLcDB_yT.js",
 "./assets/AccessoryPicker-Dx4UyBfq.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-FdVff_-8.js",
 "./assets/ArrangeTools-3JwEzFwT.js",
 "./assets/AssistantPanel-C3UE_c5u.js",
 "./assets/BackupPlace-Bq3ZYaVM.js",
 "./assets/BallparkDialog-CYcTcERY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B1j9o0q4.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-nJbtAE8g.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DFn51GQV.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BxvYKypM.js",
 "./assets/CabinetDrawing-CGwrqhVj.js",
 "./assets/CabinetParts-BO48n3I3.js",
 "./assets/CadImport-zxQEI4_a.js",
 "./assets/CarveDialog-eNZtzyKl.js",
 "./assets/CheatSheet-BVxj6U7n.js",
 "./assets/CncPanel-Cp-zg5et.js",
 "./assets/CncQuoteDialog-aHcSk_iL.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BaOhXl5M.js",
 "./assets/CommandBox-DkyjWRhZ.js",
 "./assets/CommunityPanel-MqgxYkyy.js",
 "./assets/CutListView-2-6j74QJ.js",
 "./assets/CutViewer-ObcuaYrx.js",
 "./assets/DrawerBoxPage-CAImOCrv.js",
 "./assets/DrawingSet-BmFxYhjp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dv2teQFK.js",
 "./assets/FeatureMenu-1Z6uTB7z.js",
 "./assets/FitDialog-Q49VlzNh.js",
 "./assets/FixtureCard-C6lNjRA7.js",
 "./assets/FridgePanelDialog-dwj-i5mW.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-SZpVKAGq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DDA0v1ae.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-B7PZ2XpO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-fQg6nDR9.js",
 "./assets/JobDetailsBox-Cg86W7sx.js",
 "./assets/LabelSheets-B1Kfdivk.js",
 "./assets/MachineSetup-BwOYxA52.js",
 "./assets/MatchOverlay-D8YplYYv.js",
 "./assets/MaterialSwap-DaLBcylT.js",
 "./assets/MeasureRoom-Crji1U7v.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BuTk9jP1.js",
 "./assets/MoneyViews-8QTwe3C1.js",
 "./assets/NotComplete-DUlHXAqe.js",
 "./assets/OrdersView-DPW2UqRd.js",
 "./assets/PartPicture-Dlg6O5ir.js",
 "./assets/PatternDialog-DUu0u96f.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BvctJT7S.js",
 "./assets/PurchasePanel-B6cK2btn.js",
 "./assets/QuoteDialog-Bl-nBX5o.js",
 "./assets/ReportDialog-vyf3kquS.js",
 "./assets/RevisionsPanel-DTpejR37.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dm0PA8hD.js",
 "./assets/RoomPanel-bQLwBnu6.js",
 "./assets/RoomPlan-CMBewL5T.js",
 "./assets/RunSheets-C_tP5Swj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BOUwwzsx.js",
 "./assets/SetUpCnc-CkLyzIge.js",
 "./assets/ShapeCard-CnhHTezN.js",
 "./assets/ShapeMark-CDHUAbhN.js",
 "./assets/ShopDrawingsDialog-C1uT54_g.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BsQra3mo.js",
 "./assets/ShortcutSheet-21XvmryU.js",
 "./assets/SignOffDialog-33OO59XR.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DgOKMtcv.js",
 "./assets/TallDoorsDialog-CkZI9uoJ.js",
 "./assets/WallEditor-Cw8j2sF1.js",
 "./assets/WallElevation-H-j8SN6T.js",
 "./assets/WeekView-D9RX8ZBI.js",
 "./assets/WhatYouMake-ChqRx4le.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cfqq7vli.js",
 "./assets/backupRun-Bc2SDTN_.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dkqu6EJN.js",
 "./assets/change-order-2gIkDjGj.js",
 "./assets/changelog-DUfQWuQG.js",
 "./assets/cnc-Be8rGzAX.js",
 "./assets/commands-5NSG_oQL.js",
 "./assets/commands-DzWhn7v9.js",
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
 "./assets/drawnStockNow-DCzQF95l.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-CTxjxuP7.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DLu-93gV.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-B9N-bxPJ.js",
 "./assets/index-CX3NgfFt.js",
 "./assets/index-DqWB2rRb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DPAg1TRd.js",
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
 "./assets/node.browser-D8j74A0P.js",
 "./assets/outlinesOut-C-PL2WDy.js",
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
 "./assets/plugins-QDjsXY-K.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bk4ogl9S.js",
 "./assets/price-book-94bIt3E7.js",
 "./assets/priceBookStore-D7Cqmpl4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-tjLDtcaU.js",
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
 "./assets/sketchExport-obiSh9Z8.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CswpTC18.js",
 "./assets/syncRun-DVfIR_1g.js",
 "./assets/syncStatus-CoX67K24.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DOZxIqJs.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-oHSRZ2Fx.js",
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
