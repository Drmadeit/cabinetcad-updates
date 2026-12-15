// CabinetCAD 0.7.214: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.214-9ff546d1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CwLBktmf.js",
 "./assets/AccessoryPicker-QYur72hV.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C8LeTxJI.js",
 "./assets/ArrangeTools-tyocNs_3.js",
 "./assets/AssistantPanel-C_XZSSqz.js",
 "./assets/BackupPlace-39UZR7c-.js",
 "./assets/BallparkDialog-BKtiqyNQ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-eRptmrc0.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B2_XEb1f.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BNbXaQkc.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-21mTp943.js",
 "./assets/CabinetDrawing-CxYb-NwD.js",
 "./assets/CabinetParts-CucXZ0WG.js",
 "./assets/CadImport-BAlfVqmh.js",
 "./assets/CarveDialog-Ctre-ANc.js",
 "./assets/CheatSheet-C73sW5YG.js",
 "./assets/CncPanel-c4Vbl5d8.js",
 "./assets/CncQuoteDialog-C8hupJgB.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D_b4QTJ7.js",
 "./assets/CommandBox-ChY8l8VU.js",
 "./assets/CommunityPanel-CkLcGQbC.js",
 "./assets/CutListView-DYcm02ll.js",
 "./assets/CutViewer-sfLR_gpw.js",
 "./assets/DrawerBoxPage-CSbylaN9.js",
 "./assets/DrawingSet-CtKfdMWJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dmsj5rEw.js",
 "./assets/FeatureMenu-C6a6OUFA.js",
 "./assets/FitDialog-Dd40sEVk.js",
 "./assets/FixtureCard-D9D3WxWJ.js",
 "./assets/FridgePanelDialog-CqvyfXwE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CojK-N-F.js",
 "./assets/HoodPage-C0tqsWB-.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CrxcYtAO.js",
 "./assets/InteriorEditor-C0rL1njW.js",
 "./assets/JobDetailsBox-8SnEfFEj.js",
 "./assets/LabelSheets-CPWwg_7d.js",
 "./assets/MachineSetup-xZxwdGBZ.js",
 "./assets/MatchOverlay-PsEIhdZr.js",
 "./assets/MaterialSwap-DgLqrz_N.js",
 "./assets/MeasureRoom-CB_6LY84.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DtNXA_O3.js",
 "./assets/MoneyViews-gVLkd8bm.js",
 "./assets/NotComplete-CiR3jiUG.js",
 "./assets/OrdersView-BJfDh-VD.js",
 "./assets/PartPicture-BwGsC9HV.js",
 "./assets/PatternDialog-C93SxOsh.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-au199Acn.js",
 "./assets/PurchasePanel-B_0YXAr8.js",
 "./assets/QuoteDialog-BmKwwzvx.js",
 "./assets/ReportDialog-DBZ268yv.js",
 "./assets/RevisionsPanel-B9Ox4iOy.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bp23NCq_.js",
 "./assets/RoomPanel-C5EJYDjT.js",
 "./assets/RoomPlan-_RkCYtng.js",
 "./assets/RunSheets-DKbhAArK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-qXMrRf3k.js",
 "./assets/SetUpCnc-DHSR_e1l.js",
 "./assets/ShapeCard-B-P-wWR2.js",
 "./assets/ShapeMark-B0NkQF16.js",
 "./assets/ShopDrawingsDialog-BkDJrWJd.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DFA3eby9.js",
 "./assets/ShortcutSheet-BAuj4I98.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cm5EluDu.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-c-YBPDxf.js",
 "./assets/TallDoorsDialog-UNUKixKj.js",
 "./assets/WallEditor-D4L2scfo.js",
 "./assets/WallElevation-BnC6cSaD.js",
 "./assets/WeekView-C_EN7Z2m.js",
 "./assets/WhatYouMake-CMRUPllX.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BWGLMn4a.js",
 "./assets/backupRun-VOfj8xi5.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DiiJi8rm.js",
 "./assets/change-order-CuRR9-dX.js",
 "./assets/changelog-DnIdrdrz.js",
 "./assets/cnc-DXpCFw-i.js",
 "./assets/commands-C1TN3B3R.js",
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
 "./assets/drawnStockNow-D1sIPu3w.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C6teP21o.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CGiJSiCn.js",
 "./assets/index-DU3louYG.js",
 "./assets/index-DfP7b5b1.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CoX58f9y.js",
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
 "./assets/node.browser-Ccxcr5if.js",
 "./assets/outlinesOut-DFqYB6jq.js",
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
 "./assets/plugins-CinuG3--.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CyAmtCsk.js",
 "./assets/price-r5EFLQni.js",
 "./assets/priceBookStore-bWYUAaLy.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BOGNlVab.js",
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
 "./assets/sketchExport-CMa1TY-t.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-2y61sYPb.js",
 "./assets/syncRun-D6T0rYq3.js",
 "./assets/syncStatus-Lkym-qXH.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DINPZP-v.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DXArr6dd.js",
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
