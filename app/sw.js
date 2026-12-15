// CabinetCAD 0.7.208: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.208-f892c039";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D04cDUym.js",
 "./assets/AccessoryPicker-Cye-sR26.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BzyIYtG7.js",
 "./assets/ArrangeTools-D1zYWzGE.js",
 "./assets/AssistantPanel-rRNNieu3.js",
 "./assets/BackupPlace--e8fN7Oq.js",
 "./assets/BallparkDialog-nLxdERk4.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BW8LtKpv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-fr7eyQU9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CYof6BwV.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-nORLjjEz.js",
 "./assets/CabinetDrawing-DOZHBfZt.js",
 "./assets/CabinetParts-Cw-LXlbI.js",
 "./assets/CadImport-CLUPEK46.js",
 "./assets/CarveDialog-0M8hdsVQ.js",
 "./assets/CheatSheet-DY8qj7rU.js",
 "./assets/CncPanel-Fpvqk_7-.js",
 "./assets/CncQuoteDialog-BQ1Gb-WX.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CFrUCJSV.js",
 "./assets/CommandBox-BVix_nxj.js",
 "./assets/CommunityPanel-B5-2rrAm.js",
 "./assets/CutListView-5ZOcGy1h.js",
 "./assets/CutViewer-az1CPs-W.js",
 "./assets/DrawerBoxPage-B_VTaCDe.js",
 "./assets/DrawingSet-bUusxk7A.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BCDpRrLd.js",
 "./assets/FeatureMenu-D-venj9W.js",
 "./assets/FitDialog-BK8zdHWD.js",
 "./assets/FixtureCard-DZp6xV35.js",
 "./assets/FridgePanelDialog-CFtDRslx.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-NjG90lCR.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DQYLwMMb.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DCwkXOBu.js",
 "./assets/InteriorEditor-LTcPn_gy.js",
 "./assets/JobDetailsBox-B6V3_N6X.js",
 "./assets/LabelSheets-BCu1CHYi.js",
 "./assets/MachineSetup-DmykKkim.js",
 "./assets/MatchOverlay-CBGKjHVR.js",
 "./assets/MaterialSwap-CDpq1P0C.js",
 "./assets/MeasureRoom-BUoMPhwP.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BBQrsCB9.js",
 "./assets/MoneyViews-BUwfgm7t.js",
 "./assets/NotComplete-D0E5ZkUc.js",
 "./assets/OrdersView-euo_kqjs.js",
 "./assets/PartPicture-DqKn3Z4Z.js",
 "./assets/PatternDialog-Bjqq5f4H.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-OJbRTaim.js",
 "./assets/PurchasePanel-DegHEV6C.js",
 "./assets/QuoteDialog-CbhbuXYl.js",
 "./assets/ReportDialog-Dj7S0qig.js",
 "./assets/RevisionsPanel-CeCSA1d6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DM2Gislg.js",
 "./assets/RoomPanel-DEVa8lxK.js",
 "./assets/RoomPlan-BEfuXYCq.js",
 "./assets/RunSheets-DULPpzkp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DL7RGWFC.js",
 "./assets/SetUpCnc-S6S4ETS2.js",
 "./assets/ShapeCard-C0NiJ08d.js",
 "./assets/ShapeMark-jPkt3_cW.js",
 "./assets/ShopDrawingsDialog-BiLquCDM.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C5YR7E8c.js",
 "./assets/ShortcutSheet-CimTk9hN.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C9qwlL4n.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D1W-_hTd.js",
 "./assets/TallDoorsDialog-DumlGRuy.js",
 "./assets/WallEditor-C6osGGCm.js",
 "./assets/WallElevation-BGf_4cSf.js",
 "./assets/WeekView-DlIeTvwh.js",
 "./assets/WhatYouMake-4VyUyNOz.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BDlId-PW.js",
 "./assets/backupRun-DuL94mCP.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BSLMMUte.js",
 "./assets/change-order-BsIDQ0_5.js",
 "./assets/changelog-CPkSAn8Z.js",
 "./assets/cnc-qHM3hhKM.js",
 "./assets/commands-B0OAYHAY.js",
 "./assets/commands-DGsZHBOR.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-fStHml3J.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BgYdGbfY.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bk_JvWRj.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BwV5we9w.js",
 "./assets/index-CnA67iYg.js",
 "./assets/index-CvJfG9od.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-HPeJK_Pw.js",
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
 "./assets/node.browser-CAEsKrlG.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Boo5abeG.js",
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
 "./assets/plugins-Dqn_7IAE.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CUsL_byM.js",
 "./assets/price-book-Bmw6XieB.js",
 "./assets/priceBookStore-C-v21WGF.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CIl6NX1M.js",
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
 "./assets/sketchExport-HkPIxLjQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DBXsdf-_.js",
 "./assets/syncRun-VdLTb3Ll.js",
 "./assets/syncStatus-Dq_IyuAh.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DiJyTz_X.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BEAX8yZ4.js",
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
