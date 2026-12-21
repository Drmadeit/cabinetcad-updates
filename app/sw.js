// CabinetCAD 0.7.321: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.321-27519f6e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-By13td-7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-ldlnWXjT.js",
 "./assets/AccountPlace-BMHIbnt_.js",
 "./assets/ArrangeTools-B8iGi5ge.js",
 "./assets/AssistantPanel-CLD7Xo4g.js",
 "./assets/BackupPlace-b4ZliwyY.js",
 "./assets/BallparkDialog-BtJRqy_L.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DckOOmUo.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CfZSKzIe.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DZzNY6s7.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D5XyTGEK.js",
 "./assets/CabinetDrawing-fM6IEeJJ.js",
 "./assets/CabinetParts-BkZG84-x.js",
 "./assets/CadImport-CHXDSdH4.js",
 "./assets/CarveDialog-KAyWigVT.js",
 "./assets/CheatSheet-B7JF8HY6.js",
 "./assets/CncPanel-DrArC1OF.js",
 "./assets/CncQuoteDialog-BsMiKL1Y.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-C46yNvfs.js",
 "./assets/CommandBox-DyA5JvkX.js",
 "./assets/CommunityPanel-B1sjJJNA.js",
 "./assets/CutListView-B_poexbC.js",
 "./assets/CutViewer-C7FarUSi.js",
 "./assets/DrawerBoxPage-B8ubSkA5.js",
 "./assets/DrawingSet-m1uyZCh9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dd44hP-U.js",
 "./assets/FeatureMenu-C3UxsxdU.js",
 "./assets/FitDialog-C1oUMSv3.js",
 "./assets/FixtureCard-C-jgxcTR.js",
 "./assets/FridgePanelDialog-D6ti0xhe.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dy8Uj8wU.js",
 "./assets/HoodPage-Bpin5Oxf.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dl9wP1V4.js",
 "./assets/InteriorEditor-LbRw--0O.js",
 "./assets/IslandBack-DbWjhtai.js",
 "./assets/JobDetailsBox-qlqNeTfK.js",
 "./assets/LabelSheets-BqOQEeNj.js",
 "./assets/MachineSetup-DJImeOmp.js",
 "./assets/MatchOverlay-REju0i9P.js",
 "./assets/MaterialSwap-4rhHfvAK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-a9htRd4s.js",
 "./assets/Model3D-B_-JzYf9.js",
 "./assets/MoneyViews-BwfmoD-Y.js",
 "./assets/NotComplete-Clyc9Oq2.js",
 "./assets/OrdersView-pl0ZOPfm.js",
 "./assets/PartPicture-BjnR6xti.js",
 "./assets/PatternDialog-Cla5uqSZ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CSLk45BN.js",
 "./assets/PurchasePanel-B88C5FIR.js",
 "./assets/QuoteDialog-BwBSYk2W.js",
 "./assets/ReportDialog-C3b4Jnjd.js",
 "./assets/RevisionsPanel-B_0O00OD.js",
 "./assets/Room3D-BOO58IBi.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CR09IrJd.js",
 "./assets/RoomPlan-drFnBZTA.js",
 "./assets/RunSheets-CdJPnh1F.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B_TK2_mx.js",
 "./assets/SetUpCnc-DIV6XJqK.js",
 "./assets/ShapeCard-Cdz6KZ6Y.js",
 "./assets/ShapeMark-CcArNdoC.js",
 "./assets/ShopDrawingsDialog-Cae5vx60.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D4Kx3uPn.js",
 "./assets/ShortcutSheet-DWa--oKC.js",
 "./assets/SignOffDialog-BU0SJI0b.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-kXDaplRP.js",
 "./assets/TallDoorsDialog-DzfZedOD.js",
 "./assets/WallEditor-DPFjoB8z.js",
 "./assets/WallElevation-Biq3o7bS.js",
 "./assets/WeekView-Dt9bjqdJ.js",
 "./assets/WhatYouMake-Be0YPNoQ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CTTlia3Y.js",
 "./assets/assistant-DkUrg_Il.js",
 "./assets/backupRun-C92K4flA.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CeacdB1i.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CwYD5kWQ.js",
 "./assets/change-order-RcPBhKDa.js",
 "./assets/changelog-wC3QsuX8.js",
 "./assets/cnc-B6oe37DG.js",
 "./assets/commands-D1EQimLm.js",
 "./assets/commands-D2NAO5YS.js",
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
 "./assets/drawnStockNow-BVaSSESs.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BBk7xGe3.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DWsR5qZ_.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Nrz2dVol.js",
 "./assets/host-DUeYeYmt.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-uHnQ0jdr.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-DqfV8inE.js",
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
 "./assets/node.browser-EfIKXFM8.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-CiKckxwb.js",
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
 "./assets/plugin-D1aexezE.js",
 "./assets/plugins-YfywleNn.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C4ZpV2ex.js",
 "./assets/price-book-Dk1MCRb-.js",
 "./assets/priceBookStore-CsMTrpjW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-CpXEsk-b.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BXIrjHQ1.js",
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
 "./assets/sheets-DTBPDj5N.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-D7vE3buh.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B2jGTArn.js",
 "./assets/syncRun-DDneOHto.js",
 "./assets/syncStatus-BjdhREHB.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-D7OQiQYn.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CmDWog5I.js",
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
