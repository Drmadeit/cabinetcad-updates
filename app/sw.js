// CabinetCAD 0.7.147: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.147-f17d9244";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CiEnuRvo.js",
 "./assets/AccessoryPicker-ChvAX4Zt.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CtSinfFw.js",
 "./assets/ArrangeTools-C6Mmk7tc.js",
 "./assets/AssistantPanel-GmofDECy.js",
 "./assets/BackupPlace-BAxaUjJD.js",
 "./assets/BallparkDialog-DGs2INAk.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BWurclSL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BYxg7uHm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DER0Jr38.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DQ_ITWH4.js",
 "./assets/CabinetDrawing-DpJT_lVO.js",
 "./assets/CabinetParts-DDbuRerg.js",
 "./assets/CadImport-BJhCJM2h.js",
 "./assets/CarveDialog-OAACGSnN.js",
 "./assets/CheatSheet-DnGItW2A.js",
 "./assets/CncPanel-Cspo2-cG.js",
 "./assets/CncQuoteDialog-0JXGqjj6.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-DEN8nyMw.js",
 "./assets/CommandBox-ChTlSMKq.js",
 "./assets/CommunityPanel-nda2LSg6.js",
 "./assets/CutListView-eMUVDCy1.js",
 "./assets/CutViewer-f7Wx_YN0.js",
 "./assets/DrawerBoxPage-D-_3R9hO.js",
 "./assets/DrawingSet-4rSC5acX.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Baw4Bgsn.js",
 "./assets/FeatureMenu-BVKoTWqJ.js",
 "./assets/FitDialog-CbaUAJ42.js",
 "./assets/FixtureCard-DTJcg5_8.js",
 "./assets/FridgePanelDialog-DxaWWyIG.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bnle2a68.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-y6ZCrWr5.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D5n5w0fz.js",
 "./assets/InteriorEditor-7ifdkQBu.js",
 "./assets/JobDetailsBox-zKjJodrH.js",
 "./assets/LabelSheets-Cn5shnQw.js",
 "./assets/MachineSetup-CqEmo4OJ.js",
 "./assets/MatchOverlay-BVrODQwm.js",
 "./assets/MaterialSwap-ycYUlrm0.js",
 "./assets/MeasureRoom-Cny4vKJC.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BteUOn6B.js",
 "./assets/MoneyViews-BGvgeA4R.js",
 "./assets/NotComplete-B2ospChp.js",
 "./assets/OrdersView-DoMrjoNZ.js",
 "./assets/PartPicture-Ckn_mQjO.js",
 "./assets/PatternDialog-bTBCVdHL.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bzl-Perc.js",
 "./assets/PurchasePanel-DyeO7ubv.js",
 "./assets/QuoteDialog-Cc_86gAb.js",
 "./assets/ReportDialog-BwCNXqfD.js",
 "./assets/RevisionsPanel-CcsOc1Ln.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DzXaxglM.js",
 "./assets/RoomPanel-RB0_xt1q.js",
 "./assets/RoomPlan-Bh-HScDU.js",
 "./assets/RunSheets-RJ0CsgWN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CtrrzkuO.js",
 "./assets/SetUpCnc-B5miBPq7.js",
 "./assets/ShapeCard-wvC7XJDK.js",
 "./assets/ShapeMark-NqmvagG_.js",
 "./assets/ShopDrawingsDialog-BRhf1rKU.js",
 "./assets/ShopFloor-Dd2pEs3a.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DwQztd87.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DLz_C5V8.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C9NAVt21.js",
 "./assets/TallDoorsDialog-DAE2AzI5.js",
 "./assets/WallEditor-ivWlAnO7.js",
 "./assets/WallElevation-C1VRFaLL.js",
 "./assets/WeekView-Ckkqk-U6.js",
 "./assets/WhatYouMake-DpoS5t16.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CFqf-F6j.js",
 "./assets/backupRun-DAZPMXAV.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BM9fX-5b.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-wtUzCctb.js",
 "./assets/change-order-WKY3kPwv.js",
 "./assets/changelog-OkGJuAGP.js",
 "./assets/cnc-BOkN2NB9.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-NdBY18Il.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CG-FkrGE.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BlKCeqtv.js",
 "./assets/index-C8W0z9YX.js",
 "./assets/index-ubmHFH9A.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CyvJB9Y_.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DqZSElab.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BeT_OBA5.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DBD-atKm.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-BayAkg9D.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B7QudTf2.js",
 "./assets/price-book-D3ddVTv6.js",
 "./assets/priceBookStore-CTc6NPsa.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C1IYSAC6.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-B4LXXDYI.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DgWDBr2L.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D_B4SxUA.js",
 "./assets/syncRun-DyqKyWoz.js",
 "./assets/syncStatus-5lgRmARA.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D378xArK.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BbF4k49e.js",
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
