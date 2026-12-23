// CabinetCAD 0.7.370: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.370-f425365a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CLr-SSZt.js",
 "./assets/AccessoryPicker-hlJ25qj7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CfVA3XN-.js",
 "./assets/ArrangeTools-C6dGH4l-.js",
 "./assets/AssistantPanel-DHN_l3sy.js",
 "./assets/BackupPlace-DssRYdvf.js",
 "./assets/BallparkDialog-Dl1bOMw0.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DGikQmwA.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BUGkq65_.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BlKco0vV.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-dE6cg81Z.js",
 "./assets/CabinetDrawing-MStIEq1U.js",
 "./assets/CabinetParts-BAOhtXT1.js",
 "./assets/CadImport-SHPDR_UJ.js",
 "./assets/CarveDialog-BzQhAYhs.js",
 "./assets/CheatSheet-Km9CcZMm.js",
 "./assets/CncPanel-B-M4bmbL.js",
 "./assets/CncQuoteDialog-VLnu3C1R.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Dw75fIms.js",
 "./assets/CommandBox-Dwoavx3m.js",
 "./assets/CommunityPanel-B4KkFpqS.js",
 "./assets/CutListView-OzRnJTze.js",
 "./assets/CutViewer-BO446_cd.js",
 "./assets/DrawerBoxPage-B1KzSL2m.js",
 "./assets/DrawingSet-Dh5NPsbR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CCr_fUxz.js",
 "./assets/FeatureMenu-Cu7916LH.js",
 "./assets/FitDialog-DYv25FEW.js",
 "./assets/FixtureCard-DEXToX-5.js",
 "./assets/FridgePanelDialog-DDsGhoEW.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DJLFWtpL.js",
 "./assets/HoodPage-DMLaFbJ_.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-BzVdtF85.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BvjXTFNF.js",
 "./assets/IslandBack-CHJ445Pp.js",
 "./assets/JobDetailsBox-oKBeVdri.js",
 "./assets/LabelSheets-wLyGMHfm.js",
 "./assets/MachineSetup-aT7yi7jD.js",
 "./assets/MatchOverlay-BSKCR6Fd.js",
 "./assets/MaterialSwap-DU4mQ77r.js",
 "./assets/MeasureRoom-DOi2NLwY.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CkTTjvmW.js",
 "./assets/MoneyViews-DZpgeo0j.js",
 "./assets/NotComplete-QjaxkB_7.js",
 "./assets/OrdersView-BF4rbGcQ.js",
 "./assets/PartPicture-cEPT4569.js",
 "./assets/PatternDialog-DUOEoddB.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BVJGMuN9.js",
 "./assets/PurchasePanel-kz_O9MzF.js",
 "./assets/QuoteDialog-BOlxSy86.js",
 "./assets/ReportDialog-DcXQ_h0_.js",
 "./assets/RevisionsPanel-BxvPI4pd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CtI3d8kk.js",
 "./assets/RoomPanel-VvRS4Wad.js",
 "./assets/RoomPlan-BsGFmxH4.js",
 "./assets/RunSheets-ByBwZgve.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Yfaj06zl.js",
 "./assets/SetUpCnc-B0EUt8ej.js",
 "./assets/ShapeCard-D6aE3jii.js",
 "./assets/ShapeMark-CuCWLRL_.js",
 "./assets/ShopDrawingsDialog-CRgfg60l.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DKpXj6aP.js",
 "./assets/ShortcutSheet-CNZu_FHd.js",
 "./assets/SignOffDialog-B3eLDLFk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dk_mMrx7.js",
 "./assets/TallDoorsDialog-Cab0p3YB.js",
 "./assets/WallEditor-Di7k2e_c.js",
 "./assets/WallElevation-DQ345Yrz.js",
 "./assets/WeekView-DxnsMJ42.js",
 "./assets/WhatYouMake-DpcI0GDv.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DKyTUAyE.js",
 "./assets/assistant-SLhJStCg.js",
 "./assets/backupRun-CmALOieK.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Cb1PrFwR.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DGebhCfz.js",
 "./assets/change-order-CQL3PHGw.js",
 "./assets/changelog-CNQlH0VE.js",
 "./assets/cnc-Tyk_HiNv.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-D0xVT0Pf.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-G_cER_C6.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CbFYv48X.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DicEZw8Y.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-efSGkl-c.js",
 "./assets/host-_BpZOImJ.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-x_6amS14.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-C_6KCAKk.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Degy7r3A.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-SLu7VAa5.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-D3pL3p5n.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-BfMVgMcC.js",
 "./assets/plugins-DvhMRPbv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BUoTkNiY.js",
 "./assets/price-book-Cbb8t39S.js",
 "./assets/priceBookStore-IMC-lzLo.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Dcm9KOqW.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D0gdjDuE.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CWW7Men0.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-DSqnvmwA.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-CPrjsK8d.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cs2A1Zwz.js",
 "./assets/syncRun-Bcx6jvDN.js",
 "./assets/syncStatus-B-m8RsmB.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BeRwQF2a.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DWDD0wHv.js",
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
