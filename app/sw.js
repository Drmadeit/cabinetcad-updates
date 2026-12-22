// CabinetCAD 0.7.339: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.339-1062e573";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bps8Sf9M.js",
 "./assets/AccessoryPicker-CFGB0Ok4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CI1h9wzo.js",
 "./assets/ArrangeTools-DrmD4dLI.js",
 "./assets/AssistantPanel-Dr6vNoGP.js",
 "./assets/BackupPlace-z3ykvOxb.js",
 "./assets/BallparkDialog-lyTnfaqD.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CEkeKP1S.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CGjpmi8J.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B3npFu56.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-nGCmLytr.js",
 "./assets/CabinetDrawing-hrkoSs9J.js",
 "./assets/CabinetParts-CIjGGF-J.js",
 "./assets/CadImport-BsJfL5UH.js",
 "./assets/CarveDialog-CmQrAhWq.js",
 "./assets/CheatSheet-D0aO_1QP.js",
 "./assets/CncPanel-C3Pir5cm.js",
 "./assets/CncQuoteDialog-CWmHzVCF.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CppP1TcU.js",
 "./assets/CommandBox-zHTgR96Y.js",
 "./assets/CommunityPanel-D7_dpEt4.js",
 "./assets/CutListView-C6AzgEfC.js",
 "./assets/CutViewer-Di_k3pgo.js",
 "./assets/DrawerBoxPage-ClK-lSA7.js",
 "./assets/DrawingSet-CESa2WGt.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CkzVyjSY.js",
 "./assets/FeatureMenu-cu2giXW0.js",
 "./assets/FitDialog-Cxv31HnI.js",
 "./assets/FixtureCard-Dt-zFQox.js",
 "./assets/FridgePanelDialog-DkqXlokO.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DD3A974L.js",
 "./assets/HoodPage-B0VMlR5j.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-a5VR_egc.js",
 "./assets/InteriorEditor-BJ-GCHWG.js",
 "./assets/IslandBack-BqbNkOyM.js",
 "./assets/JobDetailsBox-DzyZXFR7.js",
 "./assets/LabelSheets--VD_X-8j.js",
 "./assets/MachineSetup-BZGH_uLf.js",
 "./assets/MatchOverlay-PmUtWwNe.js",
 "./assets/MaterialSwap-CfYzmxGh.js",
 "./assets/MeasureRoom-D5tpBA2G.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C1uWvsxE.js",
 "./assets/MoneyViews-BYhqkdCb.js",
 "./assets/NotComplete-CAL1gR5Z.js",
 "./assets/OrdersView-LFF-h0AF.js",
 "./assets/PartPicture-BBVz5ca5.js",
 "./assets/PatternDialog-fl6aozhB.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C0XrXtj2.js",
 "./assets/PurchasePanel-CB1uBjuN.js",
 "./assets/QuoteDialog-CZiEcH5x.js",
 "./assets/ReportDialog-BAss-SAH.js",
 "./assets/RevisionsPanel-MR7TPlwk.js",
 "./assets/Room3D-B-_Ob0Zl.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-ndq2lnVj.js",
 "./assets/RoomPlan-B1iue_N6.js",
 "./assets/RunSheets-CCDD2-85.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CxNt3gwk.js",
 "./assets/SetUpCnc-CglA6Rx-.js",
 "./assets/ShapeCard-BNCwD_T1.js",
 "./assets/ShapeMark-CiDVqG5f.js",
 "./assets/ShopDrawingsDialog-DU_8upS-.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BOrFvUai.js",
 "./assets/ShortcutSheet-D22RIhfz.js",
 "./assets/SignOffDialog-2nPsCf2G.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-mNmsr8mP.js",
 "./assets/TallDoorsDialog-DuKHAbvN.js",
 "./assets/WallEditor-D56lbZYd.js",
 "./assets/WallElevation-VWl9vQC4.js",
 "./assets/WeekView-DHQ31wTh.js",
 "./assets/WhatYouMake-B6kSsIvL.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-okKENyyp.js",
 "./assets/assistant-zk8TxHUG.js",
 "./assets/backupRun-s97Xg02g.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-XauWOSnf.js",
 "./assets/bought-cabinets-C-U3gqK-.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BqzgEGTS.js",
 "./assets/change-order-DgRjbgrt.js",
 "./assets/changelog-B3FLOJ8g.js",
 "./assets/cnc-DgVSkv25.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-BZcPe5vP.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BJzUF--y.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DZYHkRbJ.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BetQDj-z.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Rd4FZQv1.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-BWvloxgf.js",
 "./assets/host-CI0stklX.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BYnaE0qW.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-CLWQqG0s.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRS50f7r.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CuBXGezz.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmDxm5pr.js",
 "./assets/model-DBWG33kV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CL-R57O8.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-CBZQhAy7.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bhxt7sAb.js",
 "./assets/photos-BbyE-hr2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DbfadBTX.js",
 "./assets/plugin-fER6CO5H.js",
 "./assets/plugins-BaC-tXYf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DiPE2S59.js",
 "./assets/price-book-BTfBJGLM.js",
 "./assets/priceBookStore-Dky3DhfN.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-C4tA-hxR.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CwQmmZy3.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-RoBwW8fs.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CYsNFlzH.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DRxkS8gU.js",
 "./assets/sheets-nedvvm4A.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-BYAsXT4M.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D3-qeOYz.js",
 "./assets/syncRun-DXvMHckB.js",
 "./assets/syncStatus-DDxb9aDF.js",
 "./assets/template-Dq6J8xWg.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DaMVVatE.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CFfqBkOA.js",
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
