// CabinetCAD 0.7.200: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.200-4c079f6d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CzsJnYV4.js",
 "./assets/AccessoryPicker-Cl8gM-fP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CFdl0Nnq.js",
 "./assets/ArrangeTools-CvQercbm.js",
 "./assets/AssistantPanel-DqM-nCDm.js",
 "./assets/BackupPlace-CoZKRXa1.js",
 "./assets/BallparkDialog-BBQmeErK.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DAE5LZq9.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D6JECjsO.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DKdS0Rb6.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-n1TwuOZ0.js",
 "./assets/CabinetDrawing-axlrzd_1.js",
 "./assets/CabinetParts-D4lKUnt0.js",
 "./assets/CadImport-BIbkpOLx.js",
 "./assets/CarveDialog-BrercATi.js",
 "./assets/CheatSheet-3lBKte8r.js",
 "./assets/CncPanel-NreI2hQm.js",
 "./assets/CncQuoteDialog-DxjcAMTs.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DspC48vS.js",
 "./assets/CommandBox-Cn0VRo9c.js",
 "./assets/CommunityPanel-DuHyXbdg.js",
 "./assets/CutListView-DfKHQukT.js",
 "./assets/CutViewer-DwolPEeH.js",
 "./assets/DrawerBoxPage-reuXOaqM.js",
 "./assets/DrawingSet-BE5594h9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CRWpM24L.js",
 "./assets/FeatureMenu-ucNPQ7n8.js",
 "./assets/FitDialog-B5Un_Be3.js",
 "./assets/FixtureCard-BReHrNIf.js",
 "./assets/FridgePanelDialog-BXw37-9o.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bsd6EBZ_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DmDkQ_tv.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DtJOH_Pd.js",
 "./assets/InteriorEditor-CAu68-bY.js",
 "./assets/JobDetailsBox-BOhFsr7a.js",
 "./assets/LabelSheets-D7ql7m0f.js",
 "./assets/MachineSetup-yDx2ZtXG.js",
 "./assets/MatchOverlay-Qxnsh2Y0.js",
 "./assets/MaterialSwap-CGOHJRQY.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-s0ZMaepJ.js",
 "./assets/Model3D-ClH3HEnO.js",
 "./assets/MoneyViews-zc_JWGON.js",
 "./assets/NotComplete-BLNHHqMI.js",
 "./assets/OrdersView-CrRqQMKS.js",
 "./assets/PartPicture-BLF_73hO.js",
 "./assets/PatternDialog-C2-1rX9B.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CTSHDuWi.js",
 "./assets/PurchasePanel-B8kfEP2w.js",
 "./assets/QuoteDialog-DnBQ3agi.js",
 "./assets/ReportDialog-8U4btvhb.js",
 "./assets/RevisionsPanel-Dta-5IY0.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CZJdBSHk.js",
 "./assets/RoomPanel-CaIFJxZG.js",
 "./assets/RoomPlan-BFcnVHL5.js",
 "./assets/RunSheets-BiGaVE0i.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CiLS5Ab6.js",
 "./assets/SetUpCnc-DG7kY3d9.js",
 "./assets/ShapeCard-BGK1y_X3.js",
 "./assets/ShapeMark-D9CA4tRd.js",
 "./assets/ShopDrawingsDialog-D5B1T1Hy.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Bntwk4Vk.js",
 "./assets/ShortcutSheet-Cn7dQQ9o.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dt_4VF-E.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-jeX5z1F9.js",
 "./assets/TallDoorsDialog-DxMNHTsp.js",
 "./assets/WallEditor-DQUr8G-3.js",
 "./assets/WallElevation-B1kAfV12.js",
 "./assets/WeekView-DbMc30xf.js",
 "./assets/WhatYouMake-BZ4Ybadn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CB1Y9ZTo.js",
 "./assets/backupRun-CvjEGStd.js",
 "./assets/bad-spots-euUkDr8U.js",
 "./assets/brep-C4Ql8o69.js",
 "./assets/build-sheet-CWrtPV-X.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DENHzZ8D.js",
 "./assets/change-order-DHhFSyd4.js",
 "./assets/changelog-Dkcg_kJI.js",
 "./assets/cnc-DDLMOjPT.js",
 "./assets/commands-BBfIfh8I.js",
 "./assets/commands-DRFiWged.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-C_aaRdsY.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-iztSCOgP.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CgX5LsiD.js",
 "./assets/engine-DtUMoj9X.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-BfnmpHQQ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BakuQ_rP.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C7uIgBaY.js",
 "./assets/index-AWnkpfP2.js",
 "./assets/index-ECajscIx.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-R-A7KWue.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CKCkik2k.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-D0mWvr-v.js",
 "./assets/model-gEJTFdaK.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CpsQCiMp.js",
 "./assets/outlinesOut-C6Yh8J6k.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BWF_3rfH.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DN8wHmTp.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DSEqRL1D.js",
 "./assets/plugins-DsjnfSbs.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BHBc1JH4.js",
 "./assets/price-book-Cpe--RTX.js",
 "./assets/priceBookStore-CnwnltJT.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DYQEhlLR.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-mCUsEWeL.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-B6CX0dfG.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CxaYluwo.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C5aBKIPQ.js",
 "./assets/sketchExport-a3I10Ypq.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cbr5M5oH.js",
 "./assets/syncRun-Cl0C3qEk.js",
 "./assets/syncStatus-Bo7DC-e3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C8Wm8bd2.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C9BpvgJq.js",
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
