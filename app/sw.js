// CabinetCAD 0.7.288: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.288-d469665f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C8tnXWiF.js",
 "./assets/AccessoryPicker-AhaVDWyl.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BQW5bAIG.js",
 "./assets/ArrangeTools-CHRSUy6V.js",
 "./assets/AssistantPanel-O0VGxRjv.js",
 "./assets/BackupPlace-V_f5dYu5.js",
 "./assets/BallparkDialog-BZGh7CY5.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B3jo3KUs.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-zQi3flPs.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-xgMImU0f.js",
 "./assets/BuiltInDialog-DWnBUiVR.js",
 "./assets/CabinetDrawing-Bx0v59dq.js",
 "./assets/CabinetParts-CxLm1cTl.js",
 "./assets/CadImport-BqCJgmcE.js",
 "./assets/CarveDialog-DOxKIa7R.js",
 "./assets/CheatSheet-CKIqGQL4.js",
 "./assets/CncPanel-DEkp-bz4.js",
 "./assets/CncQuoteDialog-BUIIVdcQ.js",
 "./assets/CncZonePage-BB0Izew4.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-DTq0feBr.js",
 "./assets/CommunityPanel-jLNRdrIS.js",
 "./assets/CutListView-DfTlMBOL.js",
 "./assets/CutViewer-CpZV1_wa.js",
 "./assets/DrawerBoxPage-CKW1Hfe6.js",
 "./assets/DrawingSet-BXsQ8Lik.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-w-G4b06H.js",
 "./assets/FeatureMenu-BMDbi3kP.js",
 "./assets/FitDialog-CHAUF6Cv.js",
 "./assets/FixtureCard-BwMPVnzV.js",
 "./assets/FridgePanelDialog-CfErp7c-.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CyfsXgSh.js",
 "./assets/HoodPage-DWNzOTS9.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-VEy3h0V9.js",
 "./assets/InteriorEditor-DzdWHciA.js",
 "./assets/JobDetailsBox-zVmbbg_P.js",
 "./assets/LabelSheets-CUeDVlVQ.js",
 "./assets/MachineSetup-CZQQwN4-.js",
 "./assets/MatchOverlay-BieW7gsB.js",
 "./assets/MaterialSwap-zMi3rzvu.js",
 "./assets/MeasureRoom-DJFFh25z.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-sTDOZYFO.js",
 "./assets/MoneyViews-DbRO-AYw.js",
 "./assets/NotComplete-CSEXDf_q.js",
 "./assets/OrdersView-C1AvYCTn.js",
 "./assets/PartPicture-xA6I4QDU.js",
 "./assets/PatternDialog-dCDhRqfU.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CpO0Jt39.js",
 "./assets/PurchasePanel--fLUAM4y.js",
 "./assets/QuoteDialog-hfOLfqf4.js",
 "./assets/ReportDialog-CTKKb1F9.js",
 "./assets/RevisionsPanel-BVlqtaKi.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dkm8pMGx.js",
 "./assets/RoomPanel-B5z7vCcm.js",
 "./assets/RoomPlan-BbHMPi1k.js",
 "./assets/RunSheets-CAG4hcVK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DbfrRCcx.js",
 "./assets/SetUpCnc-CCA4djun.js",
 "./assets/ShapeCard-BQAFrOGD.js",
 "./assets/ShapeMark-BlJfTRXv.js",
 "./assets/ShopDrawingsDialog-BNcNkWDk.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-KQH92x-V.js",
 "./assets/ShortcutSheet-CT707lo-.js",
 "./assets/SignOffDialog-BZs8UTA8.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Jvhzut2J.js",
 "./assets/TallDoorsDialog-B8GOxnsc.js",
 "./assets/WallEditor-xwhissqN.js",
 "./assets/WallElevation-CcXL05EA.js",
 "./assets/WeekView-CpzowSj9.js",
 "./assets/WhatYouMake-BBHMP9Lx.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-SI783Gv2.js",
 "./assets/backupRun-BfU1rB7z.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CLuYKicS.js",
 "./assets/change-order-BUWT0PfL.js",
 "./assets/changelog-DVLHUr7n.js",
 "./assets/cnc-DDEY7_dl.js",
 "./assets/commands-DLzNRWdn.js",
 "./assets/commands-Jn8cnMU9.js",
 "./assets/commands-hzGiO-Np.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-COTZ8SZT.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-InPyW3bF.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D5SGbnNU.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CzMPe7KU.js",
 "./assets/index-BkD5tMv0.css",
 "./assets/index-DNqbxaeO.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DZaYlKjf.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Cfp_Bcpa.js",
 "./assets/outlinesOut-HZ6UgSsZ.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-Dam7teW3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D_zCthr3.js",
 "./assets/price-book-BjJzcAlR.js",
 "./assets/priceBookStore-B8sZ8LSZ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C3MZOduA.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-Db-1W42X.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BqYAgrmv.js",
 "./assets/syncRun-4OJLPny3.js",
 "./assets/syncStatus-Bw8zZQdH.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-hfX-iyV5.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DsoS7NiW.js",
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
