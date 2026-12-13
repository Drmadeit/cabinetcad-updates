// CabinetCAD 0.7.185: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.185-622805e5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Jk061u5y.js",
 "./assets/AccessoryPicker-BKJvJDTc.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-nE9l6pxK.js",
 "./assets/ArrangeTools-BXXttCBn.js",
 "./assets/AssistantPanel-iApjPuWd.js",
 "./assets/BackupPlace-BPOytyHs.js",
 "./assets/BallparkDialog-BNXa9zm_.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C8CrCU3V.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DPWYHOYw.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CWc80QNb.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-foE0BXkf.js",
 "./assets/CabinetDrawing-B_f_g7lh.js",
 "./assets/CabinetParts-B1pFD_XF.js",
 "./assets/CadImport-D4wklHrE.js",
 "./assets/CarveDialog-WQy6YQ0d.js",
 "./assets/CheatSheet-VIJuqNcF.js",
 "./assets/CncPanel-Bz2_S84r.js",
 "./assets/CncQuoteDialog-CCtuj1N8.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BiDvE9xB.js",
 "./assets/CommandBox-DEcqmb-l.js",
 "./assets/CommunityPanel-DZIiPn7-.js",
 "./assets/CutListView-s_78EY8Y.js",
 "./assets/CutViewer-udVCTM8S.js",
 "./assets/DrawerBoxPage-DH10IfIl.js",
 "./assets/DrawingSet-C-m-tAOC.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-yCNGOAo6.js",
 "./assets/FeatureMenu-BErlZw_6.js",
 "./assets/FitDialog-BTGhpiN_.js",
 "./assets/FixtureCard-Cq4NTB-U.js",
 "./assets/FridgePanelDialog-OzsP9MYE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CPo55fhi.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DSTbW6V0.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Csba3ngD.js",
 "./assets/InteriorEditor-ZLeKRvVw.js",
 "./assets/JobDetailsBox-KsxArsCR.js",
 "./assets/LabelSheets-rXYNJHNi.js",
 "./assets/MachineSetup-C8xC8RLH.js",
 "./assets/MatchOverlay-B8lIu_nE.js",
 "./assets/MaterialSwap-DiOhTf31.js",
 "./assets/MeasureRoom-DcoTl3sI.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DEBmJasA.js",
 "./assets/MoneyViews-CF-oubJw.js",
 "./assets/NotComplete-C9X4ST4N.js",
 "./assets/OrdersView-C_qxjdsC.js",
 "./assets/PartPicture-Bd2Gs1Bz.js",
 "./assets/PatternDialog-Cy4dQjpK.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cnj5sZQ9.js",
 "./assets/PurchasePanel-CHrIro6X.js",
 "./assets/QuoteDialog-CD-5G9J3.js",
 "./assets/ReportDialog-B8mh1LtU.js",
 "./assets/RevisionsPanel-DKqMAF1c.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CGU4p7qD.js",
 "./assets/RoomPanel-BoC6AEAz.js",
 "./assets/RoomPlan-C-kJe87O.js",
 "./assets/RunSheets-D2WCgI6_.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BSVpVgXd.js",
 "./assets/SetUpCnc-BpJFC8l-.js",
 "./assets/ShapeCard-DwSJG8gn.js",
 "./assets/ShapeMark-CiImz8Em.js",
 "./assets/ShopDrawingsDialog-C77H7CRe.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-xr8rSCV9.js",
 "./assets/ShortcutSheet-DrXqvHdl.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D_DMhFOv.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BiviVQ1k.js",
 "./assets/TallDoorsDialog-B3V_xZRN.js",
 "./assets/WallEditor-CTP3w8tQ.js",
 "./assets/WallElevation-BoC3XP2p.js",
 "./assets/WeekView-BNCImerj.js",
 "./assets/WhatYouMake-BM6V_S8U.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-ob7EZwJD.js",
 "./assets/backupRun-DcKaTL9r.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CPgQtpTO.js",
 "./assets/change-order-C-FMKnFY.js",
 "./assets/changelog-BSPx3yMl.js",
 "./assets/cnc-B1I1-7kG.js",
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
 "./assets/drawnStockNow-DzOVnlNv.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DvAmfuUY.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-B9Lbtk6G.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-CYN0eXUN.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-bVawVPWC.js",
 "./assets/outlinesOut-CKTIKQ5w.js",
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
 "./assets/plugins-DRBeuQIX.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Do23iZst.js",
 "./assets/price-book-_OXYLkbH.js",
 "./assets/priceBookStore-CZNfuwxz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DaqFNrP1.js",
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
 "./assets/sketchExport-JjIMOdQo.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C7vQq-qP.js",
 "./assets/syncRun-C5Az_QKS.js",
 "./assets/syncStatus-DdJQYrP2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-_LlJozVt.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CtQpEoCi.js",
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
