// CabinetCAD 0.7.249: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.249-e1877ea8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CI-gF5lq.js",
 "./assets/AccessoryPicker-B8apwb3N.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CwZ8HvtX.js",
 "./assets/ArrangeTools-DsmHLkni.js",
 "./assets/AssistantPanel-CeYGi2zT.js",
 "./assets/BackupPlace-6Vu-Xvvf.js",
 "./assets/BallparkDialog-C-JM1EGg.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ByJpIfMh.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BesWAnPr.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Cp-ywTDf.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ClZDCwIE.js",
 "./assets/CabinetDrawing-Crf-juGp.js",
 "./assets/CabinetParts-DMpWDfEY.js",
 "./assets/CadImport-DDsyXoFp.js",
 "./assets/CarveDialog-B9nnkn1b.js",
 "./assets/CheatSheet-DAvdpRZu.js",
 "./assets/CncPanel-BegDculW.js",
 "./assets/CncQuoteDialog-Dih61YUo.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CmvPCB8u.js",
 "./assets/CommandBox-QbILeyql.js",
 "./assets/CommunityPanel-7YPFWi9M.js",
 "./assets/CutListView-DuXym-f5.js",
 "./assets/CutViewer-DN7JEKeg.js",
 "./assets/DrawerBoxPage-C8w4u4zA.js",
 "./assets/DrawingSet-DruTllkx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-8RBeWLrc.js",
 "./assets/FeatureMenu-Dfujw2zV.js",
 "./assets/FitDialog-D4kbm8Os.js",
 "./assets/FixtureCard-C38fcr68.js",
 "./assets/FridgePanelDialog-CpKWyrVv.js",
 "./assets/HardwarePicker-BN8XkLC9.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-U-1Q-Zj2.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-4H17UQFk.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BrHJ4Ssg.js",
 "./assets/JobDetailsBox-DQ9VYVom.js",
 "./assets/LabelSheets-BUcFbeT9.js",
 "./assets/MachineSetup-CKIdo1ac.js",
 "./assets/MatchOverlay-HafcWU4F.js",
 "./assets/MaterialSwap-BJuZMH2F.js",
 "./assets/MeasureRoom-Cr5sIVr5.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B060azEl.js",
 "./assets/MoneyViews-C4oZgsIW.js",
 "./assets/NotComplete-w2DkI13Y.js",
 "./assets/OrdersView-Dsj0Bt_L.js",
 "./assets/PartPicture-DKAWLpwh.js",
 "./assets/PatternDialog-C_kBWk0h.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D_fXxl32.js",
 "./assets/PurchasePanel-ag-qOOG2.js",
 "./assets/QuoteDialog-B6nXUAK8.js",
 "./assets/ReportDialog-DM_CJt8U.js",
 "./assets/RevisionsPanel-BMstF2za.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-GdLBc_VB.js",
 "./assets/RoomPanel-CdfJpZu6.js",
 "./assets/RoomPlan-K1AOGe6w.js",
 "./assets/RunSheets-CEiisEgn.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DK9U6lsn.js",
 "./assets/SetUpCnc-_7KL_3-N.js",
 "./assets/ShapeCard-DGCmZNKW.js",
 "./assets/ShapeMark-Bi2fhsQM.js",
 "./assets/ShopDrawingsDialog-DgAGULNf.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D193B5vT.js",
 "./assets/ShortcutSheet-tWw7XfhW.js",
 "./assets/SignOffDialog-Br-lBO9b.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C3wLSjqu.js",
 "./assets/TallDoorsDialog-CP954fCN.js",
 "./assets/WallEditor-eTJxih6N.js",
 "./assets/WallElevation-BCWXCrba.js",
 "./assets/WeekView-DZmmSXZ9.js",
 "./assets/WhatYouMake-875IoiZc.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BowmmAxy.js",
 "./assets/backupRun-CWS4H2HC.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BERu6ykQ.js",
 "./assets/change-order-BZzBmEdH.js",
 "./assets/changelog-BG1JF7gQ.js",
 "./assets/cnc-CqjhtTQ2.js",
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
 "./assets/drawnStockNow-C53mFqyt.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CBwrrA8e.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-kq8Y7f1X.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-WgBf5q5R.js",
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
 "./assets/node.browser-DxBEm6q-.js",
 "./assets/outlinesOut-BxsdbtF2.js",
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
 "./assets/plugins-PcK63xE4.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-ClBScKc0.js",
 "./assets/price-book-C8TdsiRq.js",
 "./assets/priceBookStore-DWX94NlG.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dsxl_Eja.js",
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
 "./assets/sketchExport-BV6Jz_pb.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-3l1XoHRU.js",
 "./assets/syncRun-DRAKVYaS.js",
 "./assets/syncStatus--SrFH553.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DNIWIkzm.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CU5_xQhj.js",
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
