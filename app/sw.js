// CabinetCAD 0.7.228: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.228-6fe3d393";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CYaVKmFE.js",
 "./assets/AccessoryPicker-CkGp_7S-.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BIHfuPeu.js",
 "./assets/ArrangeTools-Dny3yvcQ.js",
 "./assets/AssistantPanel-ueGEOiQA.js",
 "./assets/BackupPlace-BJMdOd07.js",
 "./assets/BallparkDialog-CUc6MvnX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DGM2GfbY.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CHXXlje0.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BgjNOnY0.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DY6-Zw8L.js",
 "./assets/CabinetDrawing-o9kMqAeu.js",
 "./assets/CabinetParts-BWeEzVWf.js",
 "./assets/CadImport-FU20JDRE.js",
 "./assets/CarveDialog-DCllsjU4.js",
 "./assets/CheatSheet-BUA4Po_q.js",
 "./assets/CncPanel-6bTRd3eR.js",
 "./assets/CncQuoteDialog-Bau-BqUb.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D8lV6c1I.js",
 "./assets/CommandBox-CQGO_ElP.js",
 "./assets/CommunityPanel-BVLXBzSj.js",
 "./assets/CutListView-KaFYMc2i.js",
 "./assets/CutViewer-CQY68eKr.js",
 "./assets/DrawerBoxPage-BlXY_3cU.js",
 "./assets/DrawingSet-BUqBRLT7.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BeoqXaLT.js",
 "./assets/FeatureMenu-CukekZ_V.js",
 "./assets/FitDialog-BJl68dWv.js",
 "./assets/FixtureCard-ClYVVZWC.js",
 "./assets/FridgePanelDialog-5S88_WzW.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-lGe8JB8Z.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DN7UhUyr.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BjbPiIt9.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BiSxma77.js",
 "./assets/JobDetailsBox-C9G5admd.js",
 "./assets/LabelSheets-CigjDela.js",
 "./assets/MachineSetup-D1Tlqfu5.js",
 "./assets/MatchOverlay-Bc_1N9ro.js",
 "./assets/MaterialSwap-Dr4G4Wzk.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-r1ajAHEk.js",
 "./assets/Model3D-yAgGAoWM.js",
 "./assets/MoneyViews-BKkLfiQr.js",
 "./assets/NotComplete-ucOet-Nx.js",
 "./assets/OrdersView-BsNZL_5_.js",
 "./assets/PartPicture-DPUi8ObY.js",
 "./assets/PatternDialog-Be1EhpQt.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DCI5ssnv.js",
 "./assets/PurchasePanel-BKjOpHN7.js",
 "./assets/QuoteDialog-jezNBHHz.js",
 "./assets/ReportDialog-DxXXJWQq.js",
 "./assets/RevisionsPanel-CW7HAwV8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-j4GNJYaa.js",
 "./assets/RoomPanel-CGEkjXU_.js",
 "./assets/RoomPlan-C2EqNTgo.js",
 "./assets/RunSheets-DPbSE5Fo.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DiFLKajr.js",
 "./assets/SetUpCnc-gH5-zRbo.js",
 "./assets/ShapeCard-DRk8JB4A.js",
 "./assets/ShapeMark-DgjKBl9a.js",
 "./assets/ShopDrawingsDialog-AxnXtOQw.js",
 "./assets/ShopFloor-46MhXLyh.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-CghoRvj1.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CTW0QLCv.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BcqWG1gj.js",
 "./assets/TallDoorsDialog-Bt3eXjzR.js",
 "./assets/WallEditor-uYR6iPHs.js",
 "./assets/WallElevation-CxO7Wb4R.js",
 "./assets/WeekView-BgmxbnY5.js",
 "./assets/WhatYouMake-D5lp3JhS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cywk12lx.js",
 "./assets/backupRun-9xe00v8t.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CblK-jTQ.js",
 "./assets/change-order-w_hKdbIf.js",
 "./assets/changelog-0Ip8fajS.js",
 "./assets/cnc-BkFb4MZe.js",
 "./assets/commands-BtoqMctw.js",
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
 "./assets/drawnStockNow-Z5cq8lJz.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C3tlqvXZ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Bm9-EBGN.js",
 "./assets/index-C4MbCHNg.js",
 "./assets/index-DqWB2rRb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRInnu4k.js",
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
 "./assets/node.browser-DTl7Ypto.js",
 "./assets/outlinesOut-MQA5Yc1K.js",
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
 "./assets/plugins-C2CaHDyG.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C2p4Ld5f.js",
 "./assets/price-book-BqQXXpGi.js",
 "./assets/priceBookStore-BltCh_Ko.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B4mSjmp5.js",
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
 "./assets/sketchExport-CS8zqdXZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-aKU-OxEG.js",
 "./assets/syncRun-D5ElD-Z5.js",
 "./assets/syncStatus-Bi2o6JGR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-iPDbcQNn.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DR5bpFQx.js",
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
