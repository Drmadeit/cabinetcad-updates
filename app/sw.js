// CabinetCAD 0.7.204: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.204-0460738b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CCT4ewtU.js",
 "./assets/AccessoryPicker-DcDXjV_w.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-lxG4ze9T.js",
 "./assets/ArrangeTools--OpazPop.js",
 "./assets/AssistantPanel-BOxTxcYu.js",
 "./assets/BackupPlace-DOMu-dnk.js",
 "./assets/BallparkDialog-CD_gvHX8.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CI5PsT9X.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BxAVUWQk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CR8TJTCW.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CK6oLIst.js",
 "./assets/CabinetDrawing-BiVTIm2Y.js",
 "./assets/CabinetParts-C8h_TyIy.js",
 "./assets/CadImport-Cf9H_4GN.js",
 "./assets/CarveDialog-De5Hp9Tr.js",
 "./assets/CheatSheet-_VfcqA82.js",
 "./assets/CncPanel-DgIMVME9.js",
 "./assets/CncQuoteDialog-Csy2BH3l.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BH31R52o.js",
 "./assets/CommandBox-DUTx5Wli.js",
 "./assets/CommunityPanel-BcPVbIu0.js",
 "./assets/CutListView-D9ysQeiM.js",
 "./assets/CutViewer-pQI58SvA.js",
 "./assets/DrawerBoxPage-fzzqdjHy.js",
 "./assets/DrawingSet-B9FOnio5.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DM_p3g98.js",
 "./assets/FeatureMenu-5yRPOKi-.js",
 "./assets/FitDialog-BQlVw9Ju.js",
 "./assets/FixtureCard-I4NqydWP.js",
 "./assets/FridgePanelDialog-Qz6yxFRf.js",
 "./assets/HardwarePicker-AZsOIf3g.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Cl5Kdltm.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-oeAXLO64.js",
 "./assets/InteriorEditor-U5VNd4_q.js",
 "./assets/JobDetailsBox-DJVs7Vdz.js",
 "./assets/LabelSheets-B6NlHa8q.js",
 "./assets/MachineSetup-BHl0DDaW.js",
 "./assets/MatchOverlay-D8tP7Zpt.js",
 "./assets/MaterialSwap-BvLe8jqo.js",
 "./assets/MeasureRoom-DL4XQBiS.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BHdbVB0z.js",
 "./assets/MoneyViews-BMf5VE-P.js",
 "./assets/NotComplete-DgMRhyy1.js",
 "./assets/OrdersView-CRSeOFui.js",
 "./assets/PartPicture-BneBl1rI.js",
 "./assets/PatternDialog-Dyn69ShE.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DOLeY74l.js",
 "./assets/PurchasePanel-DsvsoqHh.js",
 "./assets/QuoteDialog-qMy1c-qt.js",
 "./assets/ReportDialog-BK-4P9B_.js",
 "./assets/RevisionsPanel-CQrYRpXE.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BmP4ZxVr.js",
 "./assets/RoomPanel-DBJ1Pbxj.js",
 "./assets/RoomPlan-BgK0Zix7.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-t62TCMHK.js",
 "./assets/SawPlanView-CtlmLHUG.js",
 "./assets/SetUpCnc-B7QTlbvW.js",
 "./assets/ShapeCard-krjrFiQh.js",
 "./assets/ShapeMark-BQt_RNDR.js",
 "./assets/ShopDrawingsDialog-5FpMzwvM.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BaAyGrBG.js",
 "./assets/ShortcutSheet-DXTUGOQk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CxsTc7NV.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DnSEAPKy.js",
 "./assets/TallDoorsDialog-jJNoZ4bU.js",
 "./assets/WallEditor-B0cc3KJS.js",
 "./assets/WallElevation-D1qHEQOc.js",
 "./assets/WeekView-B-FcSVLX.js",
 "./assets/WhatYouMake-DdYSCXeN.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-iMW0srsd.js",
 "./assets/backupRun-5md-pYPg.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-1AkYSbM-.js",
 "./assets/change-order-CkN_UXGJ.js",
 "./assets/changelog-Dc9Y7_lO.js",
 "./assets/cnc-Bu1XZ7wa.js",
 "./assets/commands-DGsZHBOR.js",
 "./assets/commands-DgOJsQOG.js",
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
 "./assets/drawnStockNow-Ccsxaaut.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DpUi3kiJ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CvgQCUkt.js",
 "./assets/index-Bx3on86j.js",
 "./assets/index-DzrMs96g.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-dpOFLKKV.js",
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
 "./assets/node.browser-swFzG5Zh.js",
 "./assets/outlinesOut-DR2GEUHo.js",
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
 "./assets/plugins-lF5hIrJ2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BBro0LGg.js",
 "./assets/price-book-BXFSnwXU.js",
 "./assets/priceBookStore-Bf2rKys8.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-vqTWLcTL.js",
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
 "./assets/sketchExport-ZDvlkJSR.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C88NEb2n.js",
 "./assets/syncRun-D3m89iFN.js",
 "./assets/syncStatus-Cb7g2FAp.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-u3NEIrv4.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DExQmP1c.js",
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
