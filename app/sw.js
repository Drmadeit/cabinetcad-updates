// CabinetCAD 0.7.187: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.187-723e465c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-r_DRYD8V.js",
 "./assets/AccessoryPicker-CZjaiCrW.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DeEU9Fjc.js",
 "./assets/ArrangeTools-D8BIHa4N.js",
 "./assets/AssistantPanel-CiiM8_-m.js",
 "./assets/BackupPlace-ChujzF0F.js",
 "./assets/BallparkDialog-DvpkUdqy.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DG9hfssI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DXOuA1rl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C3drnTU1.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CFAxpMkB.js",
 "./assets/CabinetDrawing-DinBtjnd.js",
 "./assets/CabinetParts-CzwXfk7j.js",
 "./assets/CadImport-Oz4OFObm.js",
 "./assets/CarveDialog-DrBd7X01.js",
 "./assets/CheatSheet-DvyBboaq.js",
 "./assets/CncPanel-Dykalijr.js",
 "./assets/CncQuoteDialog-HzobAGKf.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-C9NVLq68.js",
 "./assets/CommandBox-BQnF1OIq.js",
 "./assets/CommunityPanel-BLoOIoUQ.js",
 "./assets/CutListView-9e-lMlMG.js",
 "./assets/CutViewer-SxCn93Jk.js",
 "./assets/DrawerBoxPage-BWoMJL-I.js",
 "./assets/DrawingSet-Cp5TEJay.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BDo3nWjT.js",
 "./assets/FeatureMenu-CuMIy4NZ.js",
 "./assets/FitDialog-Huenh26I.js",
 "./assets/FixtureCard-DAhgSoxB.js",
 "./assets/FridgePanelDialog-Cti9Z8v2.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CEBc89mz.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DbDZ-iWE.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CtK3GNOA.js",
 "./assets/InteriorEditor-BU07ate2.js",
 "./assets/JobDetailsBox-CvGTgLB0.js",
 "./assets/LabelSheets-DUkcBGrk.js",
 "./assets/MachineSetup-BRupoKZD.js",
 "./assets/MatchOverlay-D3vQQCfM.js",
 "./assets/MaterialSwap-COS56rM6.js",
 "./assets/MeasureRoom-Bd7caeSD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C3Qbvr38.js",
 "./assets/MoneyViews-BcP975He.js",
 "./assets/NotComplete-Cl2WLsbp.js",
 "./assets/OrdersView-DH1IAF7p.js",
 "./assets/PartPicture-CCV-IhU2.js",
 "./assets/PatternDialog-C7DsjBhj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dh5_AYl8.js",
 "./assets/PurchasePanel-Cxp5utK_.js",
 "./assets/QuoteDialog-Cv0aoZ1q.js",
 "./assets/ReportDialog-FgwMQH9r.js",
 "./assets/RevisionsPanel-BKvz7g85.js",
 "./assets/Room3D-BPC--BJI.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-nJPYvU0a.js",
 "./assets/RoomPlan-BWaQpwZx.js",
 "./assets/RunSheets-1bvBVIsg.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BTGImS8K.js",
 "./assets/SetUpCnc-DFehTuuT.js",
 "./assets/ShapeCard-DXwawRys.js",
 "./assets/ShapeMark-C8wXY1mB.js",
 "./assets/ShopDrawingsDialog-AfNyfv3r.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CbJhBoqi.js",
 "./assets/ShortcutSheet-D8FS_UQR.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-shn9-qHS.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CTIMGTuy.js",
 "./assets/TallDoorsDialog-DpeKSPnc.js",
 "./assets/WallEditor-BfMWOZit.js",
 "./assets/WallElevation-D9hzFvv3.js",
 "./assets/WeekView-DCZpDvc7.js",
 "./assets/WhatYouMake-kHyGddcb.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DDr-jyj5.js",
 "./assets/backupRun-D5jdzTa8.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CLH0rJYo.js",
 "./assets/change-order-zWUhKSFm.js",
 "./assets/changelog-Chur2DpW.js",
 "./assets/cnc-nnAMoOpl.js",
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
 "./assets/drawnStockNow-Cx8xlvoX.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CNHN6slj.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-VM4pzAP-.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-cOYZwJVR.js",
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
 "./assets/node.browser-8-Jf-ACn.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CNECbxQw.js",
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
 "./assets/plugins-DA46NEJk.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DAEGFSN9.js",
 "./assets/price-book-CRoGjeQS.js",
 "./assets/priceBookStore-BvO32ZZ5.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CqxXTH70.js",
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
 "./assets/sketchExport-n3SlM_b_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B7Sl8LpW.js",
 "./assets/syncRun-CNzOMDZR.js",
 "./assets/syncStatus-BUzpju6g.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-jSM1bPlv.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Dw6WVogS.js",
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
