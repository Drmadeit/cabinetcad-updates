// CabinetCAD 0.7.324: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.324-bd9e421c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DGDsHaf-.js",
 "./assets/AccessoryPicker-bU-gm2Ng.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-OjF2Aan0.js",
 "./assets/ArrangeTools-Bf6SQs_C.js",
 "./assets/AssistantPanel-CQCZ7BbJ.js",
 "./assets/BackupPlace-CpqzP0jk.js",
 "./assets/BallparkDialog-CtgiJD8b.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CVKUk-4T.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CD0mjgEE.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CkC4hpMx.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Chb1J3YF.js",
 "./assets/CabinetDrawing-B_i3YU2R.js",
 "./assets/CabinetParts-Bgnz_ADc.js",
 "./assets/CadImport-DP0FkE4I.js",
 "./assets/CarveDialog-dBfEJPXG.js",
 "./assets/CheatSheet-BPwEvVnK.js",
 "./assets/CncPanel-qoPioHF3.js",
 "./assets/CncQuoteDialog-NxgNAHxR.js",
 "./assets/CncZonePage-7JUtk_8-.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-DDrEjBmu.js",
 "./assets/CommunityPanel-CO4UJ3lA.js",
 "./assets/CutListView-BZipAcMB.js",
 "./assets/CutViewer-Ctx6CHnn.js",
 "./assets/DrawerBoxPage-CnY6jO8v.js",
 "./assets/DrawingSet-DQQtVjjS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-iNTtB5p9.js",
 "./assets/FeatureMenu-mzbiNUBG.js",
 "./assets/FitDialog-BZufaEw0.js",
 "./assets/FixtureCard-BkMc0SnK.js",
 "./assets/FridgePanelDialog-wdVgXzoY.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cn5cCIED.js",
 "./assets/HoodPage-BpMq0JxS.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D_dMhg65.js",
 "./assets/InteriorEditor-CHI1E4Z6.js",
 "./assets/IslandBack-CS-C4yTF.js",
 "./assets/JobDetailsBox-Bq-PwmVC.js",
 "./assets/LabelSheets-B3k_Ws2S.js",
 "./assets/MachineSetup-CNLcMSok.js",
 "./assets/MatchOverlay-M5DZUVkd.js",
 "./assets/MaterialSwap-mdz0hHSo.js",
 "./assets/MeasureRoom-NqXomuSw.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DLlAy-Cj.js",
 "./assets/MoneyViews-kVyPD8UP.js",
 "./assets/NotComplete-D9fsiRnm.js",
 "./assets/OrdersView-Cfv4h5HA.js",
 "./assets/PartPicture-ZpLqvEHu.js",
 "./assets/PatternDialog-BYqkmL6M.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DxBbJHpP.js",
 "./assets/PurchasePanel-U22qG7CM.js",
 "./assets/QuoteDialog-CnlPAT8P.js",
 "./assets/ReportDialog-CSX5ct0X.js",
 "./assets/RevisionsPanel-BLoijNYP.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C0BoX9gO.js",
 "./assets/RoomPanel-Bd4BPm6n.js",
 "./assets/RoomPlan-Bhlz-edn.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-mNypDaHn.js",
 "./assets/SawPlanView-c2o4vcyi.js",
 "./assets/SetUpCnc-BUvY55FU.js",
 "./assets/ShapeCard-B-54TXbe.js",
 "./assets/ShapeMark-CxbSpMaz.js",
 "./assets/ShopDrawingsDialog-BWeE-zFN.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-gGtVQQfs.js",
 "./assets/ShortcutSheet-vgI0sI-a.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DU7ZPv2S.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-X8K2nMXf.js",
 "./assets/TallDoorsDialog-bAkpRSLM.js",
 "./assets/WallEditor-YigM5rr7.js",
 "./assets/WallElevation-C43Ocooq.js",
 "./assets/WeekView-Ba-XLdfK.js",
 "./assets/WhatYouMake-NcIar8gy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-D_RPB7eS.js",
 "./assets/assistant-D-6zV4yc.js",
 "./assets/backupRun-DDnRNZWL.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BV48r2fK.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DPZwXlTs.js",
 "./assets/change-order-Blobu-zi.js",
 "./assets/changelog-DA_IN7GE.js",
 "./assets/cnc-J0-Mh7bp.js",
 "./assets/commands-5snADfXs.js",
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
 "./assets/drawnStockNow-DqNTVwzN.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CnynbPSg.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-ZWeulr3S.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CCOiYIEW.js",
 "./assets/host-0IRHCR_Y.js",
 "./assets/index-BhjQunY7.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-hmvB2eqj.js",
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
 "./assets/node.browser-dTO8IQEm.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-CKhBHjLY.js",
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
 "./assets/plugin-C3e2W5S1.js",
 "./assets/plugins-Dxj8ofG4.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DaEDn5Cp.js",
 "./assets/price-book-oCMkhOs2.js",
 "./assets/priceBookStore-Bul2xZvH.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B1mGliq9.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BbWwJkwo.js",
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
 "./assets/sheets-BWzfK6KF.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BBXCRvkx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DyI40Jos.js",
 "./assets/syncRun-CAh9nBFo.js",
 "./assets/syncStatus-B7iTK1sg.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BRf7iFHr.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Omv-lA5w.js",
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
