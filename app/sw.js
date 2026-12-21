// CabinetCAD 0.7.331: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.331-cf9822dd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C5Nn_H2x.js",
 "./assets/AccessoryPicker-MPpaSRQP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DUzvlQIF.js",
 "./assets/ArrangeTools-Dc8HxeoT.js",
 "./assets/AssistantPanel-CkksNoXG.js",
 "./assets/BackupPlace-Do_-K_p0.js",
 "./assets/BallparkDialog-D0pdKYYg.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DEX0jD1P.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-COVfU0gQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-sIMOOKXk.js",
 "./assets/BuiltInDialog-BR_kQIyl.js",
 "./assets/CabinetDrawing-Da-Ggfuf.js",
 "./assets/CabinetParts-CnhDX380.js",
 "./assets/CadImport-BCrISMxK.js",
 "./assets/CarveDialog-Cn8dC5sx.js",
 "./assets/CheatSheet-HnSeyFjB.js",
 "./assets/CncPanel-CznYx5FA.js",
 "./assets/CncQuoteDialog-Bk_dFeGr.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CD_0iy7b.js",
 "./assets/CommandBox-DTbP45Px.js",
 "./assets/CommunityPanel-DnlMx91u.js",
 "./assets/CutListView-sMiTb0dj.js",
 "./assets/CutViewer-ClJbVLd4.js",
 "./assets/DrawerBoxPage-By4jsU88.js",
 "./assets/DrawingSet-FRj3scsf.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DwA9Pm8C.js",
 "./assets/FeatureMenu-BmNZJqBq.js",
 "./assets/FitDialog-XlMYahGs.js",
 "./assets/FixtureCard-DPjWz7cP.js",
 "./assets/FridgePanelDialog-BlcTqWdg.js",
 "./assets/HardwarePicker-BLUh9qnl.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CIi0CRG1.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DQC-Cg56.js",
 "./assets/InteriorEditor-DlxpMdfp.js",
 "./assets/IslandBack-DntakPeu.js",
 "./assets/JobDetailsBox-BR0ClUMT.js",
 "./assets/LabelSheets-OEVunfRq.js",
 "./assets/MachineSetup-C5GHfn_a.js",
 "./assets/MatchOverlay-DWb_N-bN.js",
 "./assets/MaterialSwap-CPDnAhyW.js",
 "./assets/MeasureRoom-Cl9wqKok.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BgyBNUZ0.js",
 "./assets/MoneyViews-Dq4rSA3C.js",
 "./assets/NotComplete-o7iE_pc0.js",
 "./assets/OrdersView-Ch-lwhY8.js",
 "./assets/PartPicture-BYsgvL_r.js",
 "./assets/PatternDialog-B3q91n7N.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-S8GKgwOu.js",
 "./assets/PurchasePanel-Bg3izFL_.js",
 "./assets/QuoteDialog-CRPMCkS7.js",
 "./assets/ReportDialog-DTu3nM6z.js",
 "./assets/RevisionsPanel-BNwtAWKz.js",
 "./assets/Room3D-BHCd_A-V.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-D_VgsMRi.js",
 "./assets/RoomPlan-DAxht-CW.js",
 "./assets/RunSheets-BDheUTUR.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bo_JuW5B.js",
 "./assets/SetUpCnc-CXRCTjsF.js",
 "./assets/ShapeCard-BdXumr3P.js",
 "./assets/ShapeMark-BXrZ0oNv.js",
 "./assets/ShopDrawingsDialog-RH0qpLq4.js",
 "./assets/ShopFloor-3-leJvcO.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-Bv2vl7g9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-iTUNfoAK.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-MKtXrtX-.js",
 "./assets/TallDoorsDialog-CdptviaY.js",
 "./assets/WallEditor-ClfHkgHP.js",
 "./assets/WallElevation-DiEgZXfC.js",
 "./assets/WeekView-DpgVbBrV.js",
 "./assets/WhatYouMake-B1d0vg6C.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DKynmOgE.js",
 "./assets/assistant-zvaaT7_k.js",
 "./assets/backupRun-H9QZ3iXf.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CUTHNxOC.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DPL0ePv_.js",
 "./assets/change-order-CowIAfJv.js",
 "./assets/changelog-CRVOY5XR.js",
 "./assets/cnc-B0qfqCaN.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-D9iQzE7D.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Bwnnt3Sj.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DQRBib3b.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DQUJHPyO.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-V9HJn90Y.js",
 "./assets/host-DkHR5s8T.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BHR4gzY_.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-n-vFLuqc.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-IcIxHhvr.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-i7AK9vKr.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugin-CVKEY27l.js",
 "./assets/plugins-DHYVF2CW.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CxkM3Vg8.js",
 "./assets/price-book-DTr9iy2f.js",
 "./assets/priceBookStore-u7-1Qagp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DWOi8Y7O.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DUAFiSku.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-BXwxesH_.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-C1MlsBK_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DaALl5Rb.js",
 "./assets/syncRun-Dy6Ku1HA.js",
 "./assets/syncStatus-DacL1fHR.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Ddr5Xaqp.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BBPxcFzj.js",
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
