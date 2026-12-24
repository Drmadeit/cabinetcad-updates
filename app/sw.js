// CabinetCAD 0.7.379: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.379-63dac7f1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DyrnS6uJ.js",
 "./assets/AccessoryPicker-C1lSMM2X.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DoWxZMzI.js",
 "./assets/ArrangeTools-DSZSdaJD.js",
 "./assets/AssistantPanel-Br50vOf_.js",
 "./assets/BackupPlace-5RNUBX18.js",
 "./assets/BallparkDialog-DGfj4aBF.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DWmSvHla.js",
 "./assets/BuildSheets-2Eak5635.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CiuHbTjL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CmdTtKMs.js",
 "./assets/CabinetDrawing-BsJwW-W4.js",
 "./assets/CabinetParts-IBtBSG5A.js",
 "./assets/CadImport-CpvRpfn_.js",
 "./assets/CarveDialog-CJGa-j5m.js",
 "./assets/CheatSheet-BxZ0kPP_.js",
 "./assets/CncPanel-CTwFthXj.js",
 "./assets/CncQuoteDialog-Dry-RRa2.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DZFEMwNv.js",
 "./assets/CommandBox-DmyA78oV.js",
 "./assets/CommunityPanel-shSyxCwN.js",
 "./assets/CutListView-DACTFGl5.js",
 "./assets/CutViewer-DaKV0NCz.js",
 "./assets/DrawerBoxPage-C6s4FGJu.js",
 "./assets/DrawingSet-QT_YsqX8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-lSQbtQxW.js",
 "./assets/FeatureMenu-Dehk4GS3.js",
 "./assets/FitDialog-CY8lnBTA.js",
 "./assets/FixtureCard-DDncVi8R.js",
 "./assets/FridgePanelDialog-CqEUv2jB.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Sk7J63d9.js",
 "./assets/HoodPage-D3Bmlfe2.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Bn2AoGwl.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Dx6TwaRq.js",
 "./assets/IslandBack-CJHg0a0r.js",
 "./assets/JobDetailsBox-OdbO2fyI.js",
 "./assets/LabelSheets-BJTbDJzE.js",
 "./assets/MachineSetup-B8luh_Fy.js",
 "./assets/MatchOverlay-Zcxw2XHB.js",
 "./assets/MaterialSwap-Bd1b6tGF.js",
 "./assets/MeasureRoom-CpPA-5fs.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-UseV-zca.js",
 "./assets/MoneyViews-s_cIuxrO.js",
 "./assets/NotComplete-CmyXMAFu.js",
 "./assets/OrdersView-farZ5X00.js",
 "./assets/PartPicture-DIkasfZq.js",
 "./assets/PatternDialog-Dsz3RBZz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-tt5_rJgY.js",
 "./assets/PurchasePanel-BK39fxtH.js",
 "./assets/QuoteDialog-BGmQ706h.js",
 "./assets/ReportDialog-DIgB9wEb.js",
 "./assets/RevisionsPanel-DzCGaOag.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BRUJVoxg.js",
 "./assets/RoomPanel-DeoXJafc.js",
 "./assets/RoomPlan-DcrWDm9E.js",
 "./assets/RunSheets-CvvecPJv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BQu4pzEG.js",
 "./assets/SetUpCnc-BK9SJH6X.js",
 "./assets/ShapeCard-jn6l6BO7.js",
 "./assets/ShapeMark-DbwocsIC.js",
 "./assets/ShopDrawingsDialog-CIccksp4.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BsYJR_2m.js",
 "./assets/ShortcutSheet-9N7ONfYa.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CAtNnxaO.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DYPsFROC.js",
 "./assets/TallDoorsDialog-Cvvz8F0H.js",
 "./assets/WallEditor-BpOdCBLh.js",
 "./assets/WallElevation-C8ydttnH.js",
 "./assets/WeekView-RZLOb5Jz.js",
 "./assets/WhatYouMake-w-NIpxzt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DSVTM38H.js",
 "./assets/assistant-Cc-LWrpk.js",
 "./assets/backupRun-B29QhjPK.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-aY5R7D1L.js",
 "./assets/bought-cabinets-9kbclpkd.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BYr39O8y.js",
 "./assets/change-order-CAFp4YaN.js",
 "./assets/changelog-BMZU6YxI.js",
 "./assets/cnc-D7HOzFR8.js",
 "./assets/commands-BNHCCmmE.js",
 "./assets/commands-CBXeKrJ5.js",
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
 "./assets/drawnStockNow-DjWfMPbj.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DJhc-y_v.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-GROt_ECM.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DHN3uzrE.js",
 "./assets/host-DV34rnbg.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BfXd6cci.js",
 "./assets/interior-DNDmuGKF.js",
 "./assets/island-back-CTOQl6aS.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DQZsYnT8.js",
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
 "./assets/node.browser-ndRATMnT.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-C8H0RoUW.js",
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
 "./assets/plugin-gOuQgRbM.js",
 "./assets/plugins-Bz4l9geI.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-B6NyMAtx.js",
 "./assets/price-tOxd0WPT.js",
 "./assets/priceBookStore-g8EbeQ7F.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B_7AhByE.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CY8L8sRl.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-C4TyEhTn.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-CzzPG7qL.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-B32jDv8Y.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CI-mJBtx.js",
 "./assets/syncRun-CxiKKCBH.js",
 "./assets/syncStatus-phil1kCf.js",
 "./assets/template-BSiJVWGk.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C95d_XZu.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BWkISrzu.js",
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
