// CabinetCAD 0.7.215: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.215-17970af0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D3eynUHj.js",
 "./assets/AccessoryPicker-GikDE4_x.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BvU_crT5.js",
 "./assets/ArrangeTools-Dw6TXQfX.js",
 "./assets/AssistantPanel-DKWkN_67.js",
 "./assets/BackupPlace-DxZ0r84Q.js",
 "./assets/BallparkDialog-C5c7wTis.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-y6Nt2Jxr.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BArzXfAK.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-4XYVplKz.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DtbRS3Hu.js",
 "./assets/CabinetDrawing-Bd8TXslb.js",
 "./assets/CabinetParts-CJeZC0bh.js",
 "./assets/CadImport-BbuxBAch.js",
 "./assets/CarveDialog-I0BvpGtR.js",
 "./assets/CheatSheet-C9gPHI9s.js",
 "./assets/CncPanel-DFV9mdMu.js",
 "./assets/CncQuoteDialog-D9nLRyln.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bg7OZJhM.js",
 "./assets/CommandBox-C55Sjy3T.js",
 "./assets/CommunityPanel-RvTSPF41.js",
 "./assets/CutListView-CU9kG6Wl.js",
 "./assets/CutViewer-Bg2nO7xU.js",
 "./assets/DrawerBoxPage-CBLVnDAj.js",
 "./assets/DrawingSet-BZ5TS-zG.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DwqtPwO5.js",
 "./assets/FeatureMenu-895NMmu3.js",
 "./assets/FitDialog-D5bFeA2Y.js",
 "./assets/FixtureCard-xHMdoaB4.js",
 "./assets/FridgePanelDialog-CrOA-yuD.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DKD5tMEB.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Dp7bzexT.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C_y83X67.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BylZDL9i.js",
 "./assets/JobDetailsBox-ZRmhip5H.js",
 "./assets/LabelSheets-BIms21tK.js",
 "./assets/MachineSetup-OgWw0BHm.js",
 "./assets/MatchOverlay-rSCua0Mx.js",
 "./assets/MaterialSwap-DVDnN_Xx.js",
 "./assets/MeasureRoom-CaDdDnaU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BG3ddVvj.js",
 "./assets/MoneyViews-DOBuVGZt.js",
 "./assets/NotComplete-D2gVwgui.js",
 "./assets/OrdersView-DLM3PiPt.js",
 "./assets/PartPicture-BiSS5_4X.js",
 "./assets/PatternDialog-CiEOHrek.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bh6b4iQU.js",
 "./assets/PurchasePanel-DVjo9ca4.js",
 "./assets/QuoteDialog-C3tWyvWv.js",
 "./assets/ReportDialog-DM7B1HPh.js",
 "./assets/RevisionsPanel-BXfXEpnx.js",
 "./assets/Room3D-5NWm89bR.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-G9nQmLCU.js",
 "./assets/RoomPlan-wrEIE83g.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-jurq8k5F.js",
 "./assets/SawPlanView-DvdAak_q.js",
 "./assets/SetUpCnc-NzNK76Ku.js",
 "./assets/ShapeCard-Cxmy8YDx.js",
 "./assets/ShapeMark-CW_U1wwL.js",
 "./assets/ShopDrawingsDialog-77xKv9wl.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BmXvwWbC.js",
 "./assets/ShortcutSheet-DooBfwkV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Ct-VLJfE.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-COWv18yg.js",
 "./assets/TallDoorsDialog-DNum2-k_.js",
 "./assets/WallEditor-CHInfL6V.js",
 "./assets/WallElevation-CJWCLna4.js",
 "./assets/WeekView-C8Sz1dwa.js",
 "./assets/WhatYouMake-CDMhY6P9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-4Ry92oJP.js",
 "./assets/backupRun-CxOzgAUJ.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C7ErDRAo.js",
 "./assets/change-order-ChqJPFrq.js",
 "./assets/changelog-DlzT94fo.js",
 "./assets/cnc-BVfSVS1A.js",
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
 "./assets/drawnStockNow-JeSb_RS4.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-aaM0dewt.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cbm1dbhD.js",
 "./assets/index-BIsYSP6m.css",
 "./assets/index-BzQakj7T.js",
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
 "./assets/node.browser-BaqBMZLM.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BT6oVtIv.js",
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
 "./assets/plugins-9pobQxGv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DKEqPWSU.js",
 "./assets/price-book-DFBjnd0j.js",
 "./assets/priceBookStore-BAcE7mCk.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ORxxeGmk.js",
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
 "./assets/sketchExport-glCyv8dG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-H75aKR8_.js",
 "./assets/syncRun-CnjRNvCb.js",
 "./assets/syncStatus-BY1YrPnE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BKYldgN1.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D8qCb8po.js",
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
