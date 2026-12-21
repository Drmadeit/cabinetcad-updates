// CabinetCAD 0.7.316: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.316-477a13de";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CuGS6eD4.js",
 "./assets/AccessoryPicker-T0JxXsGB.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BhCGWBKM.js",
 "./assets/ArrangeTools-DKqd3MlD.js",
 "./assets/AssistantPanel-DLDnAkHP.js",
 "./assets/BackupPlace-h9qcNz76.js",
 "./assets/BallparkDialog-WbX6kxYe.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ChtcnQlr.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DPgJDVWd.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CnQjZBVH.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DLzwgWMM.js",
 "./assets/CabinetDrawing-8zeT6UeX.js",
 "./assets/CabinetParts-Dlqlxr2d.js",
 "./assets/CadImport-DLcN6eST.js",
 "./assets/CarveDialog-BdcBH6qq.js",
 "./assets/CheatSheet-BTwE28NC.js",
 "./assets/CncPanel-4NEdVM9Z.js",
 "./assets/CncQuoteDialog-CkXK4oHO.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CG3Tm9ea.js",
 "./assets/CommandBox-DaexLzjc.js",
 "./assets/CommunityPanel-C5iYhcTV.js",
 "./assets/CutListView-DIR8M8u_.js",
 "./assets/CutViewer-BWqbutIj.js",
 "./assets/DrawerBoxPage-D0aZyvUU.js",
 "./assets/DrawingSet-DsmsFYKq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DVcAbj55.js",
 "./assets/FeatureMenu-B9IqHe7v.js",
 "./assets/FitDialog-RxpA9Pvb.js",
 "./assets/FixtureCard-CSVrUzxo.js",
 "./assets/FridgePanelDialog-Cak1pf8J.js",
 "./assets/HardwarePicker-B4x2h5_v.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-DoqRVvLk.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cy4lU7TB.js",
 "./assets/InteriorEditor-RwsBIs_w.js",
 "./assets/IslandBack-CyPpke9G.js",
 "./assets/JobDetailsBox-BOcOfkgV.js",
 "./assets/LabelSheets-CHHQTjs1.js",
 "./assets/MachineSetup-BGQjTr0_.js",
 "./assets/MatchOverlay-CdxtMilc.js",
 "./assets/MaterialSwap-B6uuyFJM.js",
 "./assets/MeasureRoom-CdlmL9iq.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-hJRONHHa.js",
 "./assets/MoneyViews-BY1S7mAT.js",
 "./assets/NotComplete-BDj0ZibP.js",
 "./assets/OrdersView-DK_-xKLa.js",
 "./assets/PartPicture-DA3eVdEG.js",
 "./assets/PatternDialog-B3qWoOMD.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DyuLXT0E.js",
 "./assets/PurchasePanel-CUWXLD2F.js",
 "./assets/QuoteDialog-B1tktJsn.js",
 "./assets/ReportDialog-B_p9dU5_.js",
 "./assets/RevisionsPanel-CMzn41Z3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CDnztrNl.js",
 "./assets/RoomPanel-DLirY97a.js",
 "./assets/RoomPlan-CsVp6r8_.js",
 "./assets/RunSheets-DP9WEhUV.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-swyhy59b.js",
 "./assets/SetUpCnc-8XjZJ5n1.js",
 "./assets/ShapeCard-CXnlpYSA.js",
 "./assets/ShapeMark-BbUk1t1z.js",
 "./assets/ShopDrawingsDialog-BN4GrXoy.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CikSptdi.js",
 "./assets/ShortcutSheet-y1N-U0NW.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-qJTy7uzL.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CT9NrNt2.js",
 "./assets/TallDoorsDialog-Bi4mqgVO.js",
 "./assets/WallEditor--ndyEeMP.js",
 "./assets/WallElevation-BMiSnAXR.js",
 "./assets/WeekView-bl048zi9.js",
 "./assets/WhatYouMake-DgAX-pSp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-jgmno9fO.js",
 "./assets/assistant-DWMv26sI.js",
 "./assets/backupRun-Bq0qLdwd.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DBtfqBhh.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B-atPAq0.js",
 "./assets/change-order-PLYcukZw.js",
 "./assets/changelog-DaKmRqaw.js",
 "./assets/cnc-BroP8rNR.js",
 "./assets/commands-B5ynN6Oy.js",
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
 "./assets/drawnStockNow-B_pGGdKq.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BictR4JO.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Az14KYGA.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BmXvppkN.js",
 "./assets/host-ysgIpmWC.js",
 "./assets/index-D0GPCiNU.css",
 "./assets/index-DKxHS7jh.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-DWknC4bi.js",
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
 "./assets/node.browser-DJiqjFSj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-CPgDJ-5l.js",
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
 "./assets/plugin-DrMH8MP_.js",
 "./assets/plugins-B69XWexI.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Br2GTc2T.js",
 "./assets/price-book-PKshpex8.js",
 "./assets/priceBookStore-oQPT2cL2.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BV3ipcdR.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C7qjwx__.js",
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
 "./assets/sheets-DNdiSrRl.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-Du6V5Jzs.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-AkfVdxaP.js",
 "./assets/syncRun-EkxdNIWu.js",
 "./assets/syncStatus-CUWNGl8B.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DT1fwYVk.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BwAsDlE0.js",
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
