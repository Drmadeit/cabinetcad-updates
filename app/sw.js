// CabinetCAD 0.7.166: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.166-d65e11c1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bi5EmC-I.js",
 "./assets/AccessoryPicker-BEKn4DVR.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-eZ2BkT7N.js",
 "./assets/ArrangeTools-BXc5eFyO.js",
 "./assets/AssistantPanel-DKRMPGoS.js",
 "./assets/BackupPlace-BkRSqTGl.js",
 "./assets/BallparkDialog-d3SolRC0.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ChNTCM8U.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CWoz4LXq.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-ACbtSgMW.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-beaC2fL7.js",
 "./assets/CabinetDrawing-TkRKi-wD.js",
 "./assets/CabinetParts-B3bUkELl.js",
 "./assets/CadImport-QPkAE-fu.js",
 "./assets/CarveDialog-DewLzSKa.js",
 "./assets/CheatSheet-Bpm6hQVs.js",
 "./assets/CncPanel-gPBKMow-.js",
 "./assets/CncQuoteDialog-D8LjMBVq.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CxezY2bC.js",
 "./assets/CommandBox-BKNDpO2L.js",
 "./assets/CommunityPanel-BPFR2gex.js",
 "./assets/CutListView-kwMD-jhs.js",
 "./assets/CutViewer-WjDPUju-.js",
 "./assets/DrawerBoxPage-BejLNpfG.js",
 "./assets/DrawingSet-RgeJzhoq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CdZPQ_yg.js",
 "./assets/FeatureMenu-DurEtvx_.js",
 "./assets/FitDialog-DfHV7HhQ.js",
 "./assets/FixtureCard-CjzUVcHU.js",
 "./assets/FridgePanelDialog-BUBkMXCo.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DsMUoRo_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-kpm7rLHb.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-_6dpjvwK.js",
 "./assets/InteriorEditor-BwUkNtae.js",
 "./assets/JobDetailsBox-Dj9INM1G.js",
 "./assets/LabelSheets-CKdrZxQt.js",
 "./assets/MachineSetup-CFzNzYZK.js",
 "./assets/MatchOverlay-eAQIy_q9.js",
 "./assets/MaterialSwap-DgzmjDJB.js",
 "./assets/MeasureRoom-CGw5dScu.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-0rTRVKCR.js",
 "./assets/MoneyViews-Dw9eiTo3.js",
 "./assets/NotComplete-DOQAmnk1.js",
 "./assets/OrdersView-Cs0h4j8K.js",
 "./assets/PartPicture-BVAwmuJ8.js",
 "./assets/PatternDialog-Czusg6Nn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-NgwPxH81.js",
 "./assets/PurchasePanel-wJyEw1Ti.js",
 "./assets/QuoteDialog-cv99ebKY.js",
 "./assets/ReportDialog-Cslld9o5.js",
 "./assets/RevisionsPanel-Bra5LJBO.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DSeQ2NEf.js",
 "./assets/RoomPanel-DeU-_S1y.js",
 "./assets/RoomPlan-BEmtUjAR.js",
 "./assets/RunSheets-DEOW6jZn.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CY6Sy61w.js",
 "./assets/SetUpCnc-CVXjtH4k.js",
 "./assets/ShapeCard-CDFOZl-0.js",
 "./assets/ShapeMark-6htYmpcJ.js",
 "./assets/ShopDrawingsDialog-CD61qgaL.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-sttMVlWD.js",
 "./assets/ShortcutSheet-B891kv5q.js",
 "./assets/SignOffDialog-Bxa6zk6p.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-_lFR4Yvn.js",
 "./assets/TallDoorsDialog-l_7cjnaX.js",
 "./assets/WallEditor-UL_TwQuT.js",
 "./assets/WallElevation-lO5huQDK.js",
 "./assets/WeekView-BWs_nGBe.js",
 "./assets/WhatYouMake-DefE7iHo.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C8sOzKiu.js",
 "./assets/backupRun-cm_pLW6V.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BUrzhqvh.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DiIDcVZ1.js",
 "./assets/change-order-DV4XwbE5.js",
 "./assets/changelog-C0iWKGlf.js",
 "./assets/cnc-B7Yh0Nln.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CTF4IgdB.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello--eaLMv3f.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D5af5Ndr.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DQrqv0Me.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DoQIvii9.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CCBDprTZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-YAgJqXBN.js",
 "./assets/outlinesOut-YBtH84k3.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-NoKmRnFv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BZe80yNn.js",
 "./assets/price-book-fjmMhg3z.js",
 "./assets/priceBookStore-CCxR00de.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D2GCfbxk.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DRpx2vH6.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-vY3silzS.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C_TAy9CQ.js",
 "./assets/syncRun-EwCNifAm.js",
 "./assets/syncStatus-B5riSjAw.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Bq6TieGh.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DLu8wpnu.js",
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
