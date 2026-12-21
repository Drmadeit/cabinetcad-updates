// CabinetCAD 0.7.317: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.317-a482300c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DhbGOxMN.js",
 "./assets/AccessoryPicker-C7rXvhaN.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bd-f_r0B.js",
 "./assets/ArrangeTools-CrAYM9i5.js",
 "./assets/AssistantPanel-DWl-zdgh.js",
 "./assets/BackupPlace-xr86d4Nw.js",
 "./assets/BallparkDialog-CtwzeWtL.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bp4nFlnR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Bky3eBKz.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-aIgeBlwK.js",
 "./assets/BuiltInDialog-8r6R1vYl.js",
 "./assets/CabinetDrawing-CRssfC5H.js",
 "./assets/CabinetParts-BOnKeuIR.js",
 "./assets/CadImport-DXmu8J_4.js",
 "./assets/CarveDialog-DEYY0cFZ.js",
 "./assets/CheatSheet-CfgYpCwL.js",
 "./assets/CncPanel-BLHkntTN.js",
 "./assets/CncQuoteDialog-CR3-AM0_.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D0HHlquf.js",
 "./assets/CommandBox-DMUCshUW.js",
 "./assets/CommunityPanel-BdfrwgPi.js",
 "./assets/CutListView-Eqf0xh5z.js",
 "./assets/CutViewer-jplWU6xt.js",
 "./assets/DrawerBoxPage-CpfiJKKn.js",
 "./assets/DrawingSet-C2ryAR6w.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dbm9tKFb.js",
 "./assets/FeatureMenu-SRjo2rS7.js",
 "./assets/FitDialog-DszRV-bC.js",
 "./assets/FixtureCard-DnYJM3vD.js",
 "./assets/FridgePanelDialog-FbddVZhn.js",
 "./assets/HardwarePicker-B40DQ_D3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-B2cK0zIR.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-27CooQjb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DHmNG527.js",
 "./assets/IslandBack-Cl14C5yv.js",
 "./assets/JobDetailsBox-BHV6OUvw.js",
 "./assets/LabelSheets-BKU7hB2F.js",
 "./assets/MachineSetup-DtPNPr2H.js",
 "./assets/MatchOverlay-VrqvkUFl.js",
 "./assets/MaterialSwap-DIoZLjHq.js",
 "./assets/MeasureRoom-CbbXpC5b.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BRn2rzlN.js",
 "./assets/MoneyViews-BKVfcqWO.js",
 "./assets/NotComplete-BuXODTXG.js",
 "./assets/OrdersView-Cmfw4dlb.js",
 "./assets/PartPicture-CktqeMLp.js",
 "./assets/PatternDialog-DvyuNkoZ.js",
 "./assets/Photos-6NoYdoqV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-C-H5ih-J.js",
 "./assets/QuoteDialog-Cp-8zKU8.js",
 "./assets/ReportDialog-Bdx9VfBT.js",
 "./assets/RevisionsPanel-DlYj6aqF.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DDPxEBzT.js",
 "./assets/RoomPanel-DDibKI4X.js",
 "./assets/RoomPlan-tmg-qsN4.js",
 "./assets/RunSheets-CgwZChmh.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-6bUmGCC2.js",
 "./assets/SetUpCnc-qOvq9e8M.js",
 "./assets/ShapeCard-DzRXKsXM.js",
 "./assets/ShapeMark-6ztKkuLJ.js",
 "./assets/ShopDrawingsDialog-CRNQtTSu.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BTI7jeDt.js",
 "./assets/ShortcutSheet-CkrU_jPl.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-EScWxe6h.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dmnv1yDN.js",
 "./assets/TallDoorsDialog-CBCJMWWf.js",
 "./assets/WallEditor-0PGOl6Dp.js",
 "./assets/WallElevation-KsYoG-tt.js",
 "./assets/WeekView-CZWh1gx8.js",
 "./assets/WhatYouMake-BrnHUxD_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BPNAavMg.js",
 "./assets/assistant-C4VgyuLo.js",
 "./assets/backupRun-BokXzZYJ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CunbUk9R.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Bzem81ZB.js",
 "./assets/change-order-DOWr2qq6.js",
 "./assets/changelog-CovmHbK9.js",
 "./assets/cnc-nF9dL_XC.js",
 "./assets/commands-BB8S0K2e.js",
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
 "./assets/drawnStockNow-s3mYju1f.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CkMCjs7p.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CCV_OVRi.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BTxz5xMr.js",
 "./assets/host-CI68mJHe.js",
 "./assets/index-BkvnqI8g.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-BkM88-Oa.js",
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
 "./assets/node.browser-D-1KtKA6.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-XQVxO658.js",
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
 "./assets/plugin-Mvl06WkN.js",
 "./assets/plugins-BDZtr74k.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-k63eUQl1.js",
 "./assets/price-vNnSSJXR.js",
 "./assets/priceBookStore-DJH-jCh5.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-luT1ozjn.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bc0nw7P0.js",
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
 "./assets/sheets-4YZUBtwF.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-CqcwF_71.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D442gkWT.js",
 "./assets/syncRun-B-E-G4iO.js",
 "./assets/syncStatus-BtmhyV94.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BM0PvL7G.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bl3dfOFU.js",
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
