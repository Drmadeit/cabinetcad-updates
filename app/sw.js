// CabinetCAD 0.7.311: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.311-60a1d1b0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CUB3KsrC.js",
 "./assets/AccessoryPicker-CHB5twfX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DE_GfpFs.js",
 "./assets/ArrangeTools-BPlNbrVr.js",
 "./assets/AssistantPanel-yQncRpXP.js",
 "./assets/BackupPlace-CO_LWFK_.js",
 "./assets/BallparkDialog-DrZ-CqzX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-VP_CG-zQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CLci3C1F.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BpuNyASI.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DqEV3IW5.js",
 "./assets/CabinetDrawing-B3CLW4ZL.js",
 "./assets/CabinetParts-0FK0SGQV.js",
 "./assets/CadImport-CgSiT2K7.js",
 "./assets/CarveDialog-CdmOwwpd.js",
 "./assets/CheatSheet-sOimKkNa.js",
 "./assets/CncPanel-Cf_BOzTR.js",
 "./assets/CncQuoteDialog-BMC8fXQ1.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cj8-RmPs.js",
 "./assets/CommandBox-DSxT__Xt.js",
 "./assets/CommunityPanel-CjrAQa8s.js",
 "./assets/CutListView-55XO-8VN.js",
 "./assets/CutViewer-B4bDQuz-.js",
 "./assets/DrawerBoxPage-CbAjEgid.js",
 "./assets/DrawingSet-Bx3tmyxN.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-yYCaQDTK.js",
 "./assets/FeatureMenu-BvYagCdk.js",
 "./assets/FitDialog-Cg8DbZiT.js",
 "./assets/FixtureCard-BNjKZzDz.js",
 "./assets/FridgePanelDialog-Grqf6YmC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DnbHnckC.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-fT61tZFJ.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-B-BQ5fgv.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CYGXO0Te.js",
 "./assets/IslandBack-E5TMXxch.js",
 "./assets/JobDetailsBox-DrXq3szv.js",
 "./assets/LabelSheets-mGPpOEvL.js",
 "./assets/MachineSetup-BfzhpYtc.js",
 "./assets/MatchOverlay-DhP0KI0h.js",
 "./assets/MaterialSwap-2grO5Brn.js",
 "./assets/MeasureRoom-DjWzgzVh.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D6lKP-gy.js",
 "./assets/MoneyViews-DWbedA0V.js",
 "./assets/NotComplete-JReaRui0.js",
 "./assets/OrdersView-JBrSAHa7.js",
 "./assets/PartPicture-9-7yto8t.js",
 "./assets/PatternDialog-C_zBDXBf.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DNA38W27.js",
 "./assets/PurchasePanel-BTU9d40p.js",
 "./assets/QuoteDialog-BRzkrAW2.js",
 "./assets/ReportDialog-BqUuID5d.js",
 "./assets/RevisionsPanel-CbCt6p78.js",
 "./assets/Room3D-4oRZwwhg.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-B8TWtMpP.js",
 "./assets/RoomPlan-BkNVDdMr.js",
 "./assets/RunSheets-CxsdAnkv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CpMaxX8G.js",
 "./assets/SetUpCnc-xqWA0xZV.js",
 "./assets/ShapeCard-BKR3XnWZ.js",
 "./assets/ShapeMark-BjNHqL13.js",
 "./assets/ShopDrawingsDialog-2MorsVHE.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DKPIZpsV.js",
 "./assets/ShortcutSheet-C4n7Qdzv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D7Plvru2.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DWZoSoFj.js",
 "./assets/TallDoorsDialog-TQPH62yW.js",
 "./assets/WallEditor-DCTEFx7Z.js",
 "./assets/WallElevation-BbRoEoKe.js",
 "./assets/WeekView-6ymfcb5X.js",
 "./assets/WhatYouMake-CaZbXPZm.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BroR-Meg.js",
 "./assets/backupRun-C8uB8W3t.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dqfnxv6J.js",
 "./assets/change-order-BjntjlIw.js",
 "./assets/changelog-Cy29q8qh.js",
 "./assets/cnc-DHC2MJfw.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-RwXklKJz.js",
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
 "./assets/drawnStockNow-Cq8PP-0O.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-9u2FyGoJ.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DK9bGyU2.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Dn41CoUx.js",
 "./assets/host-BZ-IDZbU.js",
 "./assets/index-DTkzUbn8.js",
 "./assets/index-H7FC4xlj.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-BT1AFs9w.js",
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
 "./assets/node.browser-BP5dZrrv.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-8DY0xHMJ.js",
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
 "./assets/plugins-BLWtg0bY.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C0W95P8W.js",
 "./assets/price-book-DpsHDWuQ.js",
 "./assets/priceBookStore-D8U_G5TE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cra_MqSS.js",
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
 "./assets/sheets-Bgi2dM0F.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BC3nSDzp.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B9h87m0R.js",
 "./assets/syncRun-BRqcMW57.js",
 "./assets/syncStatus-BLYo_SIP.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DykCjMj4.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bue678e2.js",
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
