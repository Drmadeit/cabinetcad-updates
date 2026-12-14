// CabinetCAD 0.7.188: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.188-811ac7a9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-ByX8JXGy.js",
 "./assets/AccessoryPicker-BVF093p7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-WO5Fa1d8.js",
 "./assets/ArrangeTools-DR6-WvYp.js",
 "./assets/AssistantPanel-BLpFG-IO.js",
 "./assets/BackupPlace-DzTG3S-j.js",
 "./assets/BallparkDialog-BZ99KS6m.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CM2tCrk9.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-H7rvXurs.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DVT0r-gn.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CWCFza9T.js",
 "./assets/CabinetDrawing-DIHEWuZf.js",
 "./assets/CabinetParts-BnZtB2ZU.js",
 "./assets/CadImport-Cyrd_PnK.js",
 "./assets/CarveDialog-D4pcgHLX.js",
 "./assets/CheatSheet-CBusYcL0.js",
 "./assets/CncPanel-1TeJs2Q3.js",
 "./assets/CncQuoteDialog-D0Wfp3iW.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DQz6o2To.js",
 "./assets/CommandBox-BdPlwAXM.js",
 "./assets/CommunityPanel-Dwq45UqW.js",
 "./assets/CutListView-C-TNZxUN.js",
 "./assets/CutViewer-C4w4Yee7.js",
 "./assets/DrawerBoxPage-DkfTSkRX.js",
 "./assets/DrawingSet-C71HnwWZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D2pgIERp.js",
 "./assets/FeatureMenu-CCSl39qJ.js",
 "./assets/FitDialog-DSYOKK2f.js",
 "./assets/FixtureCard-ysFolTW6.js",
 "./assets/FridgePanelDialog-CzHRKf-M.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DKGgQRJw.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DYmDL8Hf.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BVGOADp_.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C5i7O3dk.js",
 "./assets/JobDetailsBox-nGlqS1_t.js",
 "./assets/LabelSheets-CwYdAspy.js",
 "./assets/MachineSetup-3fChDKkA.js",
 "./assets/MatchOverlay-CP4KsOpQ.js",
 "./assets/MaterialSwap-Ur5hcDUv.js",
 "./assets/MeasureRoom-CeqOSfTl.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-fOp65VED.js",
 "./assets/MoneyViews-Dy8KNLXz.js",
 "./assets/NotComplete-DfYCuLif.js",
 "./assets/OrdersView-9j7E99bg.js",
 "./assets/PartPicture-B-rGnhDb.js",
 "./assets/PatternDialog-CfHJsSv7.js",
 "./assets/Photos-B2nPiODF.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CRFFEB2c.js",
 "./assets/QuoteDialog-wuaHMFL1.js",
 "./assets/ReportDialog-DF4zDMDY.js",
 "./assets/RevisionsPanel-DSx3L9KQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-fxZOj3kf.js",
 "./assets/RoomPanel-ykQNjq4K.js",
 "./assets/RoomPlan-CQkjoiQ4.js",
 "./assets/RunSheets-VqFGFj3V.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BlnEIYCH.js",
 "./assets/SetUpCnc-DMEYANky.js",
 "./assets/ShapeCard-BAJzLkhr.js",
 "./assets/ShapeMark-BgOGjoQB.js",
 "./assets/ShopDrawingsDialog-CdDYGMkm.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DPPIh5ua.js",
 "./assets/ShortcutSheet-DLBKXtiO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D93Ufj9V.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-1MC2j71g.js",
 "./assets/TallDoorsDialog-Sp8gGTtY.js",
 "./assets/WallEditor-C8MFLE8p.js",
 "./assets/WallElevation-DjY11wmK.js",
 "./assets/WeekView-Ds5okskD.js",
 "./assets/WhatYouMake-Belo04da.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DSjWW0f6.js",
 "./assets/backupRun-4CPVm6j0.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-GidXC1II.js",
 "./assets/change-order-B4cL5OM2.js",
 "./assets/changelog-CQ_vlC-f.js",
 "./assets/cnc-DtjqATmm.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BI8Bwr5F.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BFnhyQ9W.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BTAyWihR.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-ufIGUAV7.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BzJK8AP8.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CVTBoQJq.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-CZ1q7BG9.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CP506lUa.js",
 "./assets/price-ckZ1VQl0.js",
 "./assets/priceBookStore-BVV-mgK7.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-j4V8s6Mn.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-FxQR6jcm.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-lOa6n9Yy.js",
 "./assets/syncRun-BbSE9onN.js",
 "./assets/syncStatus-BCNvkrAM.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-6O4hru7Q.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Ba_hT4u3.js",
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
