// CabinetCAD 0.7.280: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.280-40d70007";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CNeCZNDN.js",
 "./assets/AccessoryPicker-BsWpivLR.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CNuIObh8.js",
 "./assets/ArrangeTools-CYjoBLe7.js",
 "./assets/AssistantPanel-B04iljOK.js",
 "./assets/BackupPlace-C1UEW_kE.js",
 "./assets/BallparkDialog-Dy3-Db7j.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DGZdIE_v.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D-Vn0DNm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DxG9eDef.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CNIoZzUj.js",
 "./assets/CabinetDrawing-DJzSWeGA.js",
 "./assets/CabinetParts-CAx0XwiW.js",
 "./assets/CadImport-eRgW9Aw-.js",
 "./assets/CarveDialog-B2V1wB6H.js",
 "./assets/CheatSheet-CJ0ig70u.js",
 "./assets/CncPanel-DxAtD8tb.js",
 "./assets/CncQuoteDialog-BFo2Lhvb.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-sVKa6aeq.js",
 "./assets/CommandBox-BFfVuz-e.js",
 "./assets/CommunityPanel-B6UXB0FX.js",
 "./assets/CutListView-DPC85Are.js",
 "./assets/CutViewer-qn23z7Mq.js",
 "./assets/DrawerBoxPage-ChtwLZmm.js",
 "./assets/DrawingSet-BhU1nAI8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-hLMoNbaB.js",
 "./assets/FeatureMenu-DCQBh6qw.js",
 "./assets/FitDialog-DBOKF48D.js",
 "./assets/FixtureCard-Dk_zSF4O.js",
 "./assets/FridgePanelDialog-NWFNihhq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Coyj4U7a.js",
 "./assets/HoodPage-CPABI5je.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DHq1Bhtg.js",
 "./assets/InteriorEditor-2HjKwq1X.js",
 "./assets/JobDetailsBox-DhWMmYT2.js",
 "./assets/LabelSheets-2nlttAAk.js",
 "./assets/MachineSetup-DIucYHJn.js",
 "./assets/MatchOverlay-COR_m3SE.js",
 "./assets/MaterialSwap-ByNDq-u2.js",
 "./assets/MeasureRoom-DcRC0mcs.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-vZqSUUsM.js",
 "./assets/MoneyViews-CyNRCEBR.js",
 "./assets/NotComplete-DSRieFd8.js",
 "./assets/OrdersView-CHXeQAvn.js",
 "./assets/PartPicture-B6TqdF4Q.js",
 "./assets/PatternDialog-DmAd3qeY.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BHtN4X96.js",
 "./assets/PurchasePanel-EBxZjtlL.js",
 "./assets/QuoteDialog-BEE_eIxn.js",
 "./assets/ReportDialog-sfDeBbHq.js",
 "./assets/RevisionsPanel-C_LHvBTh.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-fXFDoeH8.js",
 "./assets/RoomPanel-DcaZsG1s.js",
 "./assets/RoomPlan-Drt_euu-.js",
 "./assets/RunSheets--r5ZbVro.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ClBgPzD4.js",
 "./assets/SetUpCnc-CPNcMZS_.js",
 "./assets/ShapeCard-B6N8oXST.js",
 "./assets/ShapeMark-CSlyMKTi.js",
 "./assets/ShopDrawingsDialog-D0-FyhBc.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-anT_5_6m.js",
 "./assets/ShortcutSheet-CbDdNlEI.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DfEizu7s.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BMcCWa2d.js",
 "./assets/TallDoorsDialog-DlDhPoSU.js",
 "./assets/WallEditor-C3T1c4vG.js",
 "./assets/WallElevation-Cmy4bqOF.js",
 "./assets/WeekView-BZZLevVB.js",
 "./assets/WhatYouMake-CcZUTPec.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BREqy5xM.js",
 "./assets/backupRun-BrKwXf8B.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Qex6BZg3.js",
 "./assets/change-order-DuKcYsle.js",
 "./assets/changelog-PkvrlA8d.js",
 "./assets/cnc-CfFDsMxy.js",
 "./assets/commands-CJy6pniI.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B5mO5dS8.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bmy0M5yF.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Dv2tK0jJ.js",
 "./assets/index-COi6RPr4.js",
 "./assets/index-DB8XEts4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D5deQ4c3.js",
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
 "./assets/node.browser-CFL6hwW0.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BM9kVj1_.js",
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
 "./assets/plugins-FhwYXOYG.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BaNVbBrj.js",
 "./assets/price-book-DiSEwpiW.js",
 "./assets/priceBookStore-Cf0Bk6xJ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CI_LAULO.js",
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
 "./assets/sketchExport-BulAluKK.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D88knQhv.js",
 "./assets/syncRun-DjObv0D8.js",
 "./assets/syncStatus-impbi0Mv.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-5XA4BvjE.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DW9Nj6w_.js",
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
