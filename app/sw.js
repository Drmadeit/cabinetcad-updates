// CabinetCAD 0.7.283: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.283-f972487a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BEy_1YrJ.js",
 "./assets/AccessoryPicker-DYjrtFeC.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BGhQd6rH.js",
 "./assets/ArrangeTools--qmK_NJf.js",
 "./assets/AssistantPanel-DH1uvXQS.js",
 "./assets/BackupPlace-I4jI33Bk.js",
 "./assets/BallparkDialog-C4MuD7Eb.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BtQ_PqIB.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CAZYXhIk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BPaahcsV.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-n2KPtExm.js",
 "./assets/CabinetDrawing-C141rztE.js",
 "./assets/CabinetParts-BUUa1fms.js",
 "./assets/CadImport-DCZY4Hpe.js",
 "./assets/CarveDialog-xWRaTxWy.js",
 "./assets/CheatSheet-CKlPLqXx.js",
 "./assets/CncPanel-CEgkBMnv.js",
 "./assets/CncQuoteDialog-CV2R3Gv7.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DsoCc4XC.js",
 "./assets/CommandBox-DZqHs9UT.js",
 "./assets/CommunityPanel-jz8I9BDS.js",
 "./assets/CutListView-DDqr1IEz.js",
 "./assets/CutViewer-BWs9CDYB.js",
 "./assets/DrawerBoxPage-YC_bcKEt.js",
 "./assets/DrawingSet-89nMppWr.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B4x4OJt4.js",
 "./assets/FeatureMenu-Bc6HSW7L.js",
 "./assets/FitDialog-DIF6xEzZ.js",
 "./assets/FixtureCard-DACCikL6.js",
 "./assets/FridgePanelDialog-BaSwAjmJ.js",
 "./assets/HardwarePicker-B0azjsAo.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-BDTNRKMz.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BHo8AImo.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-COAVCm--.js",
 "./assets/JobDetailsBox-mrPI_ZoR.js",
 "./assets/LabelSheets-3CcNyVuE.js",
 "./assets/MachineSetup-DSMdEzMH.js",
 "./assets/MatchOverlay-DhpBl2li.js",
 "./assets/MaterialSwap-D51ZGLls.js",
 "./assets/MeasureRoom-DVXW1XS_.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B-N_kvt3.js",
 "./assets/MoneyViews-CDKr4sl6.js",
 "./assets/NotComplete-DKJsFFRw.js",
 "./assets/OrdersView-DL5xnCL_.js",
 "./assets/PartPicture-XwC9efrP.js",
 "./assets/PatternDialog-DGaBfo2r.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BVNvn4z0.js",
 "./assets/PurchasePanel-kdFSMC_p.js",
 "./assets/QuoteDialog-B1Oj8VQ_.js",
 "./assets/ReportDialog-BHknZf75.js",
 "./assets/RevisionsPanel-CHkjvNkf.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Cbv521SZ.js",
 "./assets/RoomPanel-BFpkulgi.js",
 "./assets/RoomPlan-ZP4GKIZr.js",
 "./assets/RunSheets-CpNWBr6K.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DuQJW3rP.js",
 "./assets/SetUpCnc-iPlNgRdt.js",
 "./assets/ShapeCard-CthGlnN2.js",
 "./assets/ShapeMark-BTW5P2NM.js",
 "./assets/ShopDrawingsDialog-DEj6u0PU.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BMXsGQ--.js",
 "./assets/ShortcutSheet-lVbxgo-S.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DMPfdRFQ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CJfkCwFG.js",
 "./assets/TallDoorsDialog-DufqEn7u.js",
 "./assets/WallEditor-Dpbm9SmK.js",
 "./assets/WallElevation-DfGeVQ-2.js",
 "./assets/WeekView-DPLOW7FU.js",
 "./assets/WhatYouMake-DDDHN9Zr.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-zoNk6F51.js",
 "./assets/backupRun-Ommp0e8D.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DjGSeG9t.js",
 "./assets/change-order-BNTqp3zn.js",
 "./assets/changelog-BRGkj2LU.js",
 "./assets/cnc-CCwFDVMj.js",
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
 "./assets/drawnStockNow-Do0qwmvF.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-pcCPeizm.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DsGpAOhP.js",
 "./assets/index-Bxz7pdvv.js",
 "./assets/index-DB8XEts4.css",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DbzI2GYo.js",
 "./assets/outlinesOut-BOv2yFJZ.js",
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
 "./assets/plugins-Da3d_4Ac.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DszMQIrk.js",
 "./assets/price-book-DJZSCpJE.js",
 "./assets/priceBookStore-B-RVWTZ-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BwcRypCf.js",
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
 "./assets/sketchExport-B8xXmV4X.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B7THMxgv.js",
 "./assets/syncRun-B0Ubp8QI.js",
 "./assets/syncStatus-B_m_qgUx.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C9L2zgrs.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DazHuy3b.js",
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
