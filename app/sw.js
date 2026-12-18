// CabinetCAD 0.7.260: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.260-70182e24";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BFBil42m.js",
 "./assets/AccessoryPicker-CwALN6_L.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CXmuzPig.js",
 "./assets/ArrangeTools-Um4svYk3.js",
 "./assets/AssistantPanel-gv5fP1C2.js",
 "./assets/BackupPlace-iUbXWhcd.js",
 "./assets/BallparkDialog-BJD9qe_k.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C9lOjYki.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C2wdr5Q1.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DaFY5TSf.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B-jGCTj_.js",
 "./assets/CabinetDrawing-DVcYyNr5.js",
 "./assets/CabinetParts-Dj9Xcdbg.js",
 "./assets/CadImport-LOLScNIt.js",
 "./assets/CarveDialog-DTFLv7En.js",
 "./assets/CheatSheet-DpQUChqC.js",
 "./assets/CncPanel-BJPqrjg_.js",
 "./assets/CncQuoteDialog-4wyo8oz7.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CVOeHsvk.js",
 "./assets/CommandBox-91n2-f7D.js",
 "./assets/CommunityPanel-D5DTD3aZ.js",
 "./assets/CutListView-Cf9k8AxZ.js",
 "./assets/CutViewer-bivagPrH.js",
 "./assets/DrawerBoxPage-DWhRr1hY.js",
 "./assets/DrawingSet-C5-3ws-A.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-JfBMklZg.js",
 "./assets/FeatureMenu-DwJ9LqAr.js",
 "./assets/FitDialog-Cq4LUutH.js",
 "./assets/FixtureCard-CjdONApG.js",
 "./assets/FridgePanelDialog-ufaUNKHi.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-fiWNPJ_z.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DFXRd7i_.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Kl6XMb__.js",
 "./assets/InteriorEditor-lN5a894e.js",
 "./assets/JobDetailsBox-B4d8pqIz.js",
 "./assets/LabelSheets-BFl8NkGI.js",
 "./assets/MachineSetup-BJN2hKKM.js",
 "./assets/MatchOverlay-BVHHSvRD.js",
 "./assets/MaterialSwap-Ccl2zBKj.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-XN2wdPcl.js",
 "./assets/Model3D-BhOagoe4.js",
 "./assets/MoneyViews-C0hYDsB7.js",
 "./assets/NotComplete-CNGpd7AD.js",
 "./assets/OrdersView-B1YyHSap.js",
 "./assets/PartPicture-pXanqwGx.js",
 "./assets/PatternDialog-CJ4-hxNV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-XrbC3Y9q.js",
 "./assets/PurchasePanel-Dt2MMh3a.js",
 "./assets/QuoteDialog-cI28W0kF.js",
 "./assets/ReportDialog-Dl_c9XSB.js",
 "./assets/RevisionsPanel-dWeyrSqU.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BXChQQOV.js",
 "./assets/RoomPanel-BlxgXBM_.js",
 "./assets/RoomPlan-BLNjlvnL.js",
 "./assets/RunSheets-BPWXGqWq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-funSWGjU.js",
 "./assets/SetUpCnc-BMTt2YGI.js",
 "./assets/ShapeCard-DSZJmjoB.js",
 "./assets/ShapeMark-D6fXSJ1R.js",
 "./assets/ShopDrawingsDialog-BVuLu00m.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CUXZGTTP.js",
 "./assets/ShortcutSheet-Dafx5i_L.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-oKCaE7dj.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DlMqHcYO.js",
 "./assets/TallDoorsDialog-DKPFKB_Y.js",
 "./assets/WallEditor-C4cBm7Wb.js",
 "./assets/WallElevation-DEwxfg48.js",
 "./assets/WeekView-C50H2XZC.js",
 "./assets/WhatYouMake-TT2W9gwu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BbrSZeWv.js",
 "./assets/backupRun-CMwW0sGE.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-_TUQ41aZ.js",
 "./assets/change-order-Cn6Nsqq1.js",
 "./assets/changelog-DGyfSwda.js",
 "./assets/cnc-Ca_G_qUE.js",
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
 "./assets/drawnStockNow-CHtLsg07.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DaVDGKAz.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BcR25rbM.js",
 "./assets/index-B7vYWi9a.js",
 "./assets/index-CP_h3-xh.css",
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
 "./assets/node.browser-DWBzWzvP.js",
 "./assets/outlinesOut-Dauq_QAl.js",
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
 "./assets/plugins-DQNUcqrJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Cmgie3g-.js",
 "./assets/price-book-bkM1QTAT.js",
 "./assets/priceBookStore-D-jBqLBr.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B2LLQypf.js",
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
 "./assets/sketchExport-BWgpK_sR.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CUhqmPMS.js",
 "./assets/syncRun-BFh8lALE.js",
 "./assets/syncStatus-BBWRsU-n.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BU50kJTu.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-cVogW86X.js",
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
