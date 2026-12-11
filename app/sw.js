// CabinetCAD 0.7.143: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.143-7d67fa27";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-e585KqC4.js",
 "./assets/AccessoryPicker-YKoTDVBP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CY7d2JEB.js",
 "./assets/ArrangeTools-gXpwLOvo.js",
 "./assets/AssistantPanel-ByrhUDR3.js",
 "./assets/BackupPlace-B_TW6ty9.js",
 "./assets/BallparkDialog-BADddjPk.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Cf4dUqzL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BIyv58aE.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-MeOQIV8x.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-oFZxdJEY.js",
 "./assets/CabinetDrawing-C-6upcvr.js",
 "./assets/CabinetParts-C8xpc5d0.js",
 "./assets/CadImport-BeqqmxVm.js",
 "./assets/CarveDialog-B0jkYwj5.js",
 "./assets/CheatSheet-BCMknLoY.js",
 "./assets/CncPanel-Cg1w2nC0.js",
 "./assets/CncQuoteDialog-sHqkWtXt.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-DG_l4-9U.js",
 "./assets/CommandBox-BDe9llxj.js",
 "./assets/CommunityPanel-BdkXrjbT.js",
 "./assets/CutListView-NtnhwrPV.js",
 "./assets/CutViewer-MY-6KZ76.js",
 "./assets/DrawerBoxPage-Ipy0qANv.js",
 "./assets/DrawingSet-Cn388p7W.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CddggJ07.js",
 "./assets/FeatureMenu-VQkZn2Ju.js",
 "./assets/FitDialog-D6-ph9Zg.js",
 "./assets/FixtureCard-DwU0nfh5.js",
 "./assets/FridgePanelDialog-DQ36xvoi.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dyr5vaoK.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-uD3rKwuL.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BN86OwIe.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C1R7FoZt.js",
 "./assets/JobDetailsBox-JUn_dv0B.js",
 "./assets/LabelSheets-BTNijlrE.js",
 "./assets/MachineSetup-hDJr9Y3F.js",
 "./assets/MatchOverlay-6QHyE2Ez.js",
 "./assets/MaterialSwap-YpiDaraU.js",
 "./assets/MeasureRoom-BEqbzYu8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DNgaEi5G.js",
 "./assets/MoneyViews-Bau9iw4O.js",
 "./assets/NotComplete-SK_QRrb4.js",
 "./assets/OrdersView-hHStwhHb.js",
 "./assets/PartPicture-abSFyyNe.js",
 "./assets/PatternDialog-y1uLDe1I.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DxTx4DKU.js",
 "./assets/PurchasePanel-Bm1RaJF_.js",
 "./assets/QuoteDialog-fRxa6bWL.js",
 "./assets/ReportDialog-AgYEPIWW.js",
 "./assets/RevisionsPanel-DU0Ea_EL.js",
 "./assets/Room3D-B69X97Oe.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DLXKj-no.js",
 "./assets/RoomPlan-SxpOpoiO.js",
 "./assets/RunSheets-BQhwAuSp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DE5F_uUD.js",
 "./assets/SetUpCnc-BR9iKFVu.js",
 "./assets/ShapeCard-p3qYhjkR.js",
 "./assets/ShapeMark-hzQ-Va4X.js",
 "./assets/ShopDrawingsDialog-BQ4I6FVN.js",
 "./assets/ShopFloor-BE1aUW2D.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DCoculnZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DcgPLsIb.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BmmInojS.js",
 "./assets/TallDoorsDialog-T0I8Zbdt.js",
 "./assets/WallEditor-yy-Wx1Ra.js",
 "./assets/WallElevation-_2trcOv0.js",
 "./assets/WeekView-CcRqUAol.js",
 "./assets/WhatYouMake-DV72vGZx.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DusG_Kzy.js",
 "./assets/backupRun-B4hbqwPS.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CKr3xUu6.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CY6GTWHk.js",
 "./assets/change-order-Ds5R8NJI.js",
 "./assets/changelog-CnA9MUrZ.js",
 "./assets/cnc-DUhyOLKf.js",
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
 "./assets/drawnStockNow-1d6WAnpA.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BfbcIiY_.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-jgiokhlP.js",
 "./assets/index-CE7v_k-y.js",
 "./assets/index-CLkXkH_m.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B0GA1-Fb.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BiPINrLc.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DDj68Mxn.js",
 "./assets/outlinesOut-Cq_wfGVa.js",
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
 "./assets/plugins-_IdLWTFl.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Cb70-aGU.js",
 "./assets/price-book-Bu7ngzal.js",
 "./assets/priceBookStore-DqoDTrFH.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cn6ZngPh.js",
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
 "./assets/shopViews-C1hwXv_l.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DUMVRRjA.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C8De2IdJ.js",
 "./assets/syncRun-DeVf6nSn.js",
 "./assets/syncStatus-CKisCelF.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-HoFhVOWY.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-YfqXYWK7.js",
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
