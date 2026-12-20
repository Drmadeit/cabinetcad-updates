// CabinetCAD 0.7.314: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.314-96327ca0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CMFnYmej.js",
 "./assets/AccessoryPicker-C4xfCkHm.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C2eWLEgs.js",
 "./assets/ArrangeTools-DU9J36ke.js",
 "./assets/AssistantPanel-DXHwxbeZ.js",
 "./assets/BackupPlace-BwH5sjxK.js",
 "./assets/BallparkDialog-Bx7RnQpT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-eIlJE3Ye.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BThkUovr.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BmmgUyzG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CpKdNF-_.js",
 "./assets/CabinetDrawing-C1YQA1ut.js",
 "./assets/CabinetParts-Chy1LI5h.js",
 "./assets/CadImport-DnRf-lU8.js",
 "./assets/CarveDialog-BzWBNWvO.js",
 "./assets/CheatSheet-DDoTwmN2.js",
 "./assets/CncPanel-DrvTx75E.js",
 "./assets/CncQuoteDialog-CE2m4jYn.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BVk8fMk1.js",
 "./assets/CommandBox-nnApp7Ue.js",
 "./assets/CommunityPanel-DhcqeAQz.js",
 "./assets/CutListView-BuXwDp5t.js",
 "./assets/CutViewer-W85n1dq3.js",
 "./assets/DrawerBoxPage-B6BMnXcV.js",
 "./assets/DrawingSet-CKZIOSv4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dk_BYTSG.js",
 "./assets/FeatureMenu-Ch72Xwdw.js",
 "./assets/FitDialog-o3bJkrVf.js",
 "./assets/FixtureCard-CPBErNOw.js",
 "./assets/FridgePanelDialog-D-GiRqii.js",
 "./assets/HardwarePicker-B5RTZ3le.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-BlPQ7HIN.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DbdZxTYB.js",
 "./assets/InteriorEditor-BHQ98ywn.js",
 "./assets/IslandBack-Da-11dsW.js",
 "./assets/JobDetailsBox-CFr3tK0W.js",
 "./assets/LabelSheets-CqOPuGgu.js",
 "./assets/MachineSetup-BazhRh7u.js",
 "./assets/MatchOverlay-BqGIB5_P.js",
 "./assets/MaterialSwap-DaEcml9Y.js",
 "./assets/MeasureRoom-Dp8VllV7.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Ceompvej.js",
 "./assets/MoneyViews-BWb_G2Vt.js",
 "./assets/NotComplete-BveP-i1G.js",
 "./assets/OrdersView-iJd9FiXp.js",
 "./assets/PartPicture-BrmNY0e2.js",
 "./assets/PatternDialog-C6EX8p3Z.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bvcm0jQ2.js",
 "./assets/PurchasePanel-n_esR8eP.js",
 "./assets/QuoteDialog-D1KggKd6.js",
 "./assets/ReportDialog-D43uc1JX.js",
 "./assets/RevisionsPanel-C0NT2Xzg.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Ejxp5FvG.js",
 "./assets/RoomPanel-BiwFKDVu.js",
 "./assets/RoomPlan-CnM2KYsO.js",
 "./assets/RunSheets-Bpq-mNmM.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DuvSaFEh.js",
 "./assets/SetUpCnc-BevpwCSQ.js",
 "./assets/ShapeCard-DHu3m1ZY.js",
 "./assets/ShapeMark-Clid4wBm.js",
 "./assets/ShopDrawingsDialog-D_uxvc4K.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-rH9puNMp.js",
 "./assets/ShortcutSheet-CQHmsfM7.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CBm7Kzfo.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-A-GmsfK5.js",
 "./assets/TallDoorsDialog-C9_wcpJF.js",
 "./assets/WallEditor--nr2SBaE.js",
 "./assets/WallElevation-CE52Wlo4.js",
 "./assets/WeekView-D4j95_d2.js",
 "./assets/WhatYouMake-CCqKVSzZ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BR6Wo4SQ.js",
 "./assets/backupRun-D7wmqCAB.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CUvQyCw1.js",
 "./assets/change-order-CSbNVs_Q.js",
 "./assets/changelog-B2ifOFDL.js",
 "./assets/cnc-DVIswvrx.js",
 "./assets/commands-C6Zlz-dQ.js",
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
 "./assets/drawnStockNow-DeKKhN9y.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-SC_vlr1B.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-4agJJggU.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cd-55Deu.js",
 "./assets/host-DX_ZR95R.js",
 "./assets/index-Dowd3q29.js",
 "./assets/index-lXdpvm8a.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-Bs7V3F5o.js",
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
 "./assets/node.browser-BMlXlCAd.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-Puea-0BH.js",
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
 "./assets/plugins-BwiLNya0.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DJT0cofl.js",
 "./assets/price-book-CHQ2AhAT.js",
 "./assets/priceBookStore-CnslfllE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Ca0OQ-AQ.js",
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
 "./assets/sheets-DW8BgfN4.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-C8_xhiSC.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CrBnayXr.js",
 "./assets/syncRun-BfSUleLD.js",
 "./assets/syncStatus-_Y6PxDem.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-6Xwo-Hhz.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BBvPqm0s.js",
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
