// CabinetCAD 0.7.327: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.327-bfd636a7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DKy3xJ3P.js",
 "./assets/AccessoryPicker-3woAlW2N.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DBL6iBPK.js",
 "./assets/ArrangeTools-DydN5VqN.js",
 "./assets/AssistantPanel-CCnFHGaj.js",
 "./assets/BackupPlace-k1aKWTEP.js",
 "./assets/BallparkDialog-CzEl3VjK.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-g2jqsDTL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CLZGrduy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-fV2rfWUe.js",
 "./assets/BuiltInDialog-CpjUcwnj.js",
 "./assets/CabinetDrawing-DbiBUZJs.js",
 "./assets/CabinetParts-D1cpYsMt.js",
 "./assets/CadImport-B_4r6mz3.js",
 "./assets/CarveDialog-DSA5566w.js",
 "./assets/CheatSheet-DsBrbKzl.js",
 "./assets/CncPanel-Ch1oMpDq.js",
 "./assets/CncQuoteDialog-DfmqmOxe.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CMPELYvy.js",
 "./assets/CommandBox-0mDF0wvX.js",
 "./assets/CommunityPanel-B9aWU3gj.js",
 "./assets/CutListView-DjaVgSVp.js",
 "./assets/CutViewer-Cuwkth22.js",
 "./assets/DrawerBoxPage-DVyfS-55.js",
 "./assets/DrawingSet-B_rSVohL.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B3_1YF-0.js",
 "./assets/FeatureMenu-QJLE6rq7.js",
 "./assets/FitDialog-B3PrDxzs.js",
 "./assets/FixtureCard-BCAQBLXx.js",
 "./assets/FridgePanelDialog-Cbeoutt3.js",
 "./assets/HardwarePicker-B6I_6VwE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-BMouAnVK.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CPSy6cdm.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BmBb5dd0.js",
 "./assets/IslandBack-5tjnfMQK.js",
 "./assets/JobDetailsBox-gkfD6e8Q.js",
 "./assets/LabelSheets-Bj908-ht.js",
 "./assets/MachineSetup-oJeFWUMW.js",
 "./assets/MatchOverlay-D1g4w6V_.js",
 "./assets/MaterialSwap-B6PxZxIi.js",
 "./assets/MeasureRoom-BiRMExgp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DFx6pmd0.js",
 "./assets/MoneyViews-CwX1oD_j.js",
 "./assets/NotComplete-Bw6ipXVq.js",
 "./assets/OrdersView-9QpUpRt8.js",
 "./assets/PartPicture-C6cxXAwA.js",
 "./assets/PatternDialog-BswUP0kC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bicv0XVB.js",
 "./assets/PurchasePanel-C6A53Mj5.js",
 "./assets/QuoteDialog-BMhF7euj.js",
 "./assets/ReportDialog-CiZbvRiw.js",
 "./assets/RevisionsPanel-ZY5K7B4o.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dcc8aK83.js",
 "./assets/RoomPanel-CTFavBh6.js",
 "./assets/RoomPlan-VliO1vUg.js",
 "./assets/RunSheets-D3hmhrlq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DK-Nj6e5.js",
 "./assets/SetUpCnc-BClHbubi.js",
 "./assets/ShapeCard-D9EKgv-X.js",
 "./assets/ShapeMark-Cy3Sx_wL.js",
 "./assets/ShopDrawingsDialog-CMA29FmB.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DeUh9ZBV.js",
 "./assets/ShortcutSheet-cB2dvTAM.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cw3QGnlw.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-rfG6AnpT.js",
 "./assets/TallDoorsDialog-D74VXQIB.js",
 "./assets/WallEditor-Ui6WPYbG.js",
 "./assets/WallElevation-DKi6BVC4.js",
 "./assets/WeekView-C-z4P7QV.js",
 "./assets/WhatYouMake-hkwuhrR8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-D5-nJzgO.js",
 "./assets/assistant-CBqFVmvx.js",
 "./assets/backupRun-DWMRuETM.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DBBnHlSm.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-aVwxCMrr.js",
 "./assets/change-order-CmR3em92.js",
 "./assets/changelog-O30qN09n.js",
 "./assets/cnc-CcgXL67P.js",
 "./assets/commands-CTz4N7Hj.js",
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
 "./assets/drawnStockNow-Dhed5iux.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CK0kbi5F.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BuB2s7rn.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DL2BHKKL.js",
 "./assets/host-D8oPqbkQ.js",
 "./assets/index-CPg3URGN.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-CXOkjU75.js",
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
 "./assets/node.browser-DZ1TdKMY.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-DdIS4wj3.js",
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
 "./assets/plugin-C56jaSO4.js",
 "./assets/plugins-DRNAalid.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DJRSQnQ-.js",
 "./assets/price-book--T5yHBs8.js",
 "./assets/priceBookStore-BXBPtysG.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DmYMSzwz.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C7Ptb_Hf.js",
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
 "./assets/sheets-B3msv96N.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BIervpHH.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CrmJ1diy.js",
 "./assets/syncRun-7D4rknZZ.js",
 "./assets/syncStatus-CXKcPC73.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CG7ALGOJ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Br7qNsW6.js",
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
