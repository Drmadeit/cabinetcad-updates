// CabinetCAD 0.7.306: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.306-e75f4df5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-iV2_5apB.js",
 "./assets/AccessoryPicker-BUPHrbIm.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BPiCyilH.js",
 "./assets/ArrangeTools-zUbU70n_.js",
 "./assets/AssistantPanel-D2j3J4Be.js",
 "./assets/BackupPlace-C4SQLJiF.js",
 "./assets/BallparkDialog-BVXsouOt.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BZvK1Vfe.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-xC7PoP64.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BJV6vSbs.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BRVaoBeI.js",
 "./assets/CabinetDrawing-DIcXJvla.js",
 "./assets/CabinetParts-DAYLmyIc.js",
 "./assets/CadImport-BxSZgmGa.js",
 "./assets/CarveDialog-h-jzpeE7.js",
 "./assets/CheatSheet-Db0uuwHN.js",
 "./assets/CncPanel-6VsuUAh-.js",
 "./assets/CncQuoteDialog-Begis8wH.js",
 "./assets/CncZonePage-3kVwBLoO.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-DXUHp-AP.js",
 "./assets/CommunityPanel-9AY4UMBi.js",
 "./assets/CutListView-CqqcMnrV.js",
 "./assets/CutViewer-Cq2sRPH0.js",
 "./assets/DrawerBoxPage-Dr0AWciV.js",
 "./assets/DrawingSet-CpmJSZok.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BTsycRkn.js",
 "./assets/FeatureMenu-B53IrdUF.js",
 "./assets/FitDialog-BTHyTezI.js",
 "./assets/FixtureCard-BfZIcE3a.js",
 "./assets/FridgePanelDialog-BZ42NnjX.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CEhuW54Z.js",
 "./assets/HoodPage-CTHoxNlc.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dj4N3w6M.js",
 "./assets/InteriorEditor-DQpFQ63E.js",
 "./assets/IslandBack-DqQ1jZyT.js",
 "./assets/JobDetailsBox-CAPIqILy.js",
 "./assets/LabelSheets-EE_qjfaV.js",
 "./assets/MachineSetup-BP-iHMk4.js",
 "./assets/MatchOverlay-DRb8bhlU.js",
 "./assets/MaterialSwap-DVITsXfV.js",
 "./assets/MeasureRoom-Dk6-nNk8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-e1x13Dwy.js",
 "./assets/MoneyViews-DvIlI6eV.js",
 "./assets/NotComplete-tkdwLwZl.js",
 "./assets/OrdersView-Dl2_1dio.js",
 "./assets/PartPicture-DeubdGQa.js",
 "./assets/PatternDialog-2p0m2oJ8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C77EUJQE.js",
 "./assets/PurchasePanel-DLOhgKS_.js",
 "./assets/QuoteDialog-CMQcsWBi.js",
 "./assets/ReportDialog-CASgcm0j.js",
 "./assets/RevisionsPanel-B6P25RlY.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DOlpPgvQ.js",
 "./assets/RoomPanel-BDs91Z-4.js",
 "./assets/RoomPlan-DGKZqYic.js",
 "./assets/RunSheets-BCBxiLfC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CY5ZkEro.js",
 "./assets/SetUpCnc-D0_42fcR.js",
 "./assets/ShapeCard-2CkuJYFm.js",
 "./assets/ShapeMark-HcdjnLsQ.js",
 "./assets/ShopDrawingsDialog-CYnFLCEw.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cxqo6dQq.js",
 "./assets/ShortcutSheet-BvV8wDRS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DySejs22.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C4Z9Goko.js",
 "./assets/TallDoorsDialog-BHLgnBy4.js",
 "./assets/WallEditor-EQDwvwN5.js",
 "./assets/WallElevation-CpcmtdGP.js",
 "./assets/WeekView-DJbJesUw.js",
 "./assets/WhatYouMake-DfwSMcwe.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CQu1zCZ5.js",
 "./assets/backupRun-BOAeHQNR.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DGuk2qQv.js",
 "./assets/change-order-DVYUdgrI.js",
 "./assets/changelog-D4aULAX8.js",
 "./assets/cnc-D9W3m9T4.js",
 "./assets/commands-BO4yjSQ-.js",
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
 "./assets/drawnStockNow-CBK5V2za.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BADnZ0Mu.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BZY2texO.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BSxdRq0Z.js",
 "./assets/host-DcUOv4m1.js",
 "./assets/index-CPcJwnZS.css",
 "./assets/index-CbOzGGeP.js",
 "./assets/interior-BxcngLm3.js",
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
 "./assets/node.browser-D_L1sixv.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-BRmsdyGL.js",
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
 "./assets/plugins-DG8-bslF.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CMi8i_D6.js",
 "./assets/price-grCKouVp.js",
 "./assets/priceBookStore-D-iycPpc.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D9kVtCuD.js",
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
 "./assets/sheets-TPlfnNG5.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-DOs4xBr8.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D7aBmaB7.js",
 "./assets/syncRun-8U7sqCro.js",
 "./assets/syncStatus-CbNaCh_N.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-oCAQ0ZSi.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BVzVrhnm.js",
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
