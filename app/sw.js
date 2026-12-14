// CabinetCAD 0.7.191: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.191-95b66b12";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D0UZThYS.js",
 "./assets/AccessoryPicker-DdfSDZU-.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Csbok8cP.js",
 "./assets/ArrangeTools-Dt60o7RE.js",
 "./assets/AssistantPanel-CyYTLdl-.js",
 "./assets/BackupPlace-Dpz7no9k.js",
 "./assets/BallparkDialog-Bm1_i0La.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DZTHPoz2.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-iGP3SA5z.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BPLZfTUT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dslfmt80.js",
 "./assets/CabinetDrawing-CIQHH5lz.js",
 "./assets/CabinetParts-COHuVEot.js",
 "./assets/CadImport-BKD89bmF.js",
 "./assets/CarveDialog-ywJPtwfm.js",
 "./assets/CheatSheet-Dio8WB5D.js",
 "./assets/CncPanel-CtrM9TX7.js",
 "./assets/CncQuoteDialog-C2qECsGY.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DR5H-QN5.js",
 "./assets/CommandBox-CEjeOjM-.js",
 "./assets/CommunityPanel-CMwaHNra.js",
 "./assets/CutListView-DV8Y-WK2.js",
 "./assets/CutViewer-Z3Rrp87R.js",
 "./assets/DrawerBoxPage-u6oxsJrt.js",
 "./assets/DrawingSet-CkZk0yOM.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DKQXhFhL.js",
 "./assets/FeatureMenu-hv7IcQAP.js",
 "./assets/FitDialog-CTUBaZV7.js",
 "./assets/FixtureCard-BOjMSNZU.js",
 "./assets/FridgePanelDialog-DKoLajkv.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DLDGOpcH.js",
 "./assets/HoodPage-BeK_unGT.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-X3D9jfzX.js",
 "./assets/InteriorEditor-D2C-iY-Q.js",
 "./assets/JobDetailsBox-Cbcii7fQ.js",
 "./assets/LabelSheets-D7R4y1rv.js",
 "./assets/MachineSetup-Cf5OnZMX.js",
 "./assets/MatchOverlay-BMd3c9B2.js",
 "./assets/MaterialSwap-CPBgYJpw.js",
 "./assets/MeasureRoom-B_7hUT2q.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CCd7UVhB.js",
 "./assets/MoneyViews-BCHrpWUM.js",
 "./assets/NotComplete-B9CNHIfV.js",
 "./assets/OrdersView-2CZMwyzk.js",
 "./assets/PartPicture-BvoMCBqd.js",
 "./assets/PatternDialog-ESzL36vM.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DTnaFg1j.js",
 "./assets/PurchasePanel-BGnlvvyz.js",
 "./assets/QuoteDialog-BpEyVuq-.js",
 "./assets/ReportDialog-DbGBYfdH.js",
 "./assets/RevisionsPanel-DOxUslwL.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BxMWB3hs.js",
 "./assets/RoomPanel-BhQ3ECHI.js",
 "./assets/RoomPlan-CHPFNKNv.js",
 "./assets/RunSheets-DKYq22Hf.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-KOVy9gk3.js",
 "./assets/SetUpCnc-DoWwBcfi.js",
 "./assets/ShapeCard-Bfvr20Ap.js",
 "./assets/ShapeMark-DX60zgGy.js",
 "./assets/ShopDrawingsDialog-DlzPyvoV.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ChH-lGwn.js",
 "./assets/ShortcutSheet-BQCdyEMm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DinlOoRQ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C6pBpnJx.js",
 "./assets/TallDoorsDialog-FszkTXyD.js",
 "./assets/WallEditor-DE7mu-4N.js",
 "./assets/WallElevation-BDfbSVKM.js",
 "./assets/WeekView-B0OUuSIK.js",
 "./assets/WhatYouMake-D8f4NK7S.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-COVU9fcY.js",
 "./assets/backupRun-VjSYUW5r.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B6j4beY2.js",
 "./assets/change-order-D4o2sFLD.js",
 "./assets/changelog-BNA3N5ua.js",
 "./assets/cnc-B0q_MNs1.js",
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
 "./assets/drawnStockNow-B-PbR-Rs.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C8hINLpP.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-46IcxKSW.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-DUb2Sw7D.js",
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
 "./assets/node.browser-Dl7sYjY3.js",
 "./assets/outlinesOut-DKF5b3cg.js",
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
 "./assets/plugins-DYpA5FAD.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-HXRDq2T6.js",
 "./assets/price-hoZ7RByJ.js",
 "./assets/priceBookStore-DRy4uoRS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BlcSkh1R.js",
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
 "./assets/sketchExport-ZOsLt6BJ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DXKRSFjU.js",
 "./assets/syncRun-CKF52Gc1.js",
 "./assets/syncStatus-9UkK_pKB.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CKj2zTaR.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BXni_xU_.js",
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
