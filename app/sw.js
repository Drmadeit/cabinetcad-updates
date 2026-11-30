// CabinetCAD 0.6.58: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.58-bc560d80";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-DX5beEEe.js",
 "./assets/AssistantPanel-KMrghcgq.js",
 "./assets/BackupPlace-tdCOSBoV.js",
 "./assets/BallparkDialog-B4Z23Ces.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CfDh80QW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-UwTMTBde.js",
 "./assets/BuiltInDialog-CKNPKNDx.js",
 "./assets/CabinetDrawing-BiVu4rZI.js",
 "./assets/CabinetParts-B2Ka2V25.js",
 "./assets/CadImport-mdsSH53l.js",
 "./assets/CarveDialog-D06lxAvW.js",
 "./assets/CheatSheet-CDkJOr6T.js",
 "./assets/CncPanel-BkHQPF2v.js",
 "./assets/CommandBox-B409kR2Q.js",
 "./assets/CommunityPanel-DZT3c0ZV.js",
 "./assets/CutListView-pXIkvfB0.js",
 "./assets/CutViewer-CNlDSHrP.js",
 "./assets/DrawingSet-DUcxdf5V.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Q6CTyEsM.js",
 "./assets/FeatureMenu-Cw0fVPjM.js",
 "./assets/FitDialog-CD-LPQAi.js",
 "./assets/FixtureCard-q7L9nuCt.js",
 "./assets/FridgePanelDialog-DN9_4bQ5.js",
 "./assets/HardwarePicker-08uD4CmX.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-q3zPQSr_.js",
 "./assets/InstallPacket-BYr2o-sg.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C8RjR_jT.js",
 "./assets/JobDetailsBox-C2p40lY8.js",
 "./assets/LabelSheets-DsGAn_cq.js",
 "./assets/MachineSetup-BfmyKZC8.js",
 "./assets/MatchOverlay-BBVk-jA1.js",
 "./assets/MaterialSwap-D45SKG_R.js",
 "./assets/MeasureRoom-BfCsx-WU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-SzSxp7FU.js",
 "./assets/NotComplete-liquPDwl.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-ZTo94H4u.js",
 "./assets/PartPicture-DaItcEmD.js",
 "./assets/PatternDialog-Cp8GxmK1.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BzA2Nqob.js",
 "./assets/PurchasePanel-CVsudM4b.js",
 "./assets/QuoteDialog-uB_VkeZ3.js",
 "./assets/ReportDialog-BLlEYuPd.js",
 "./assets/RevisionsPanel-BmGWFxT3.js",
 "./assets/Room3D-DiJwGfBd.js",
 "./assets/RoomPanel-CO06ebqg.js",
 "./assets/RoomPlan-DuXaYShI.js",
 "./assets/RunSheets-C0WnWbLH.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CMHvN0Rm.js",
 "./assets/SetUpCnc-D5CbI4ev.js",
 "./assets/ShapeCard-BAR9nCxX.js",
 "./assets/ShapeMark-C8CyPHrr.js",
 "./assets/ShopDrawingsDialog-iPqhWxI9.js",
 "./assets/ShopFloor-DDaVm2Pz.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BHQK5z_Z.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-wi5dHCUm.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-TQX4kJk5.js",
 "./assets/TallDoorsDialog-CeHMI8n5.js",
 "./assets/WallEditor-uefWm3Nn.js",
 "./assets/WallElevation-Bbl6vkXb.js",
 "./assets/WeekView-C1hzrPEV.js",
 "./assets/WhatYouMake-CU-ShKYC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-z4gbC7l1.js",
 "./assets/backupRun-D0Mx79mK.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-C20MZYgf.js",
 "./assets/brep-CFnRF3iC.js",
 "./assets/build-sheet-CGHMwy_r.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BK-PNh0Q.js",
 "./assets/change-order-C2CWaQFV.js",
 "./assets/changelog-CxpluTZ7.js",
 "./assets/commands-DrJ1KahS.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C8cIIT_c.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-DZYbuxK5.js",
 "./assets/index-JJhwKgjz.css",
 "./assets/index-sb1bGaxI.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-gXAvdoQt.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-BNr-HQUY.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DIn48Eah.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-CBP0z0sg.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-BoMQlZaS.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-TD6it4Qt.js",
 "./assets/price-book-BLJGLiDP.js",
 "./assets/priceBookStore-5VfqXPEh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D4O8GrhF.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-MB4Uq7Wq.js",
 "./assets/shopViews-QMCX0HLP.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnkpMMaw.js",
 "./assets/sketchExport-ofW0CAaE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BFdGJDSU.js",
 "./assets/syncRun-Bvp73ifn.js",
 "./assets/syncStatus-Cz2lz5Fo.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DED1JxI-.js",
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
