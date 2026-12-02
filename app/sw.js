// CabinetCAD 0.7.7: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.7-c53769ce";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bm_1Bn-H.js",
 "./assets/AccessoryPicker-DCUyl9ly.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BbDDP20N.js",
 "./assets/ArrangeTools-DyXSH4D6.js",
 "./assets/AssistantPanel-Ci5vybhU.js",
 "./assets/BackupPlace-CS42bJKi.js",
 "./assets/BallparkDialog-DopDRBcZ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CGw0-xxQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-HyOOfHIW.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CQco0mbB.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dr4aOd5F.js",
 "./assets/CabinetDrawing-BysTuGdD.js",
 "./assets/CabinetParts-D4JZZqor.js",
 "./assets/CadImport-tkwoi9QG.js",
 "./assets/CarveDialog-pABYNc_-.js",
 "./assets/CheatSheet-zVBEbAo3.js",
 "./assets/CncPanel--uPNfz0N.js",
 "./assets/CncQuoteDialog-EiJn1Hs_.js",
 "./assets/CommandBox-gGWHEYrp.js",
 "./assets/CommunityPanel-tc4Rw-Cx.js",
 "./assets/CutListView-b2VsdpPk.js",
 "./assets/CutViewer-C1ZKdKOD.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Drmr8xyB.js",
 "./assets/DrawingSet-eZp4IWY3.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B4y3u6ld.js",
 "./assets/FeatureMenu-C5mxcoiD.js",
 "./assets/FitDialog-By21gPN1.js",
 "./assets/FixtureCard-bg00QIwn.js",
 "./assets/FridgePanelDialog-Dkw_2XuP.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C9vsx_lK.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Ciq0ZDKR.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-nCi1qbla.js",
 "./assets/InteriorEditor-Bwi8rQ4D.js",
 "./assets/JobDetailsBox-CoV8haKD.js",
 "./assets/LabelSheets-C1rOs0Tk.js",
 "./assets/MachineSetup-DECrhVRs.js",
 "./assets/MatchOverlay-DPkmxpBU.js",
 "./assets/MaterialSwap-DJBxXl1e.js",
 "./assets/MeasureRoom-DQQk7xxn.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DtnTPonH.js",
 "./assets/MoneyViews-D5s0mdDo.js",
 "./assets/NotComplete-D3UwYRkn.js",
 "./assets/OrdersView-hQkk992q.js",
 "./assets/PartPicture-BWKY06Go.js",
 "./assets/PatternDialog-BCkrmkkR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DbttyyNE.js",
 "./assets/PurchasePanel-32Yf4Pf0.js",
 "./assets/QuoteDialog-BJjKbmd_.js",
 "./assets/ReportDialog-BbaPy-Zw.js",
 "./assets/RevisionsPanel-BJszyVX1.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D-uCrhpJ.js",
 "./assets/RoomPanel-DnayVuXU.js",
 "./assets/RoomPlan-CfUKO2w_.js",
 "./assets/RunSheets-DFdA_O6m.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B57On3xY.js",
 "./assets/SetUpCnc-B_NbHqKj.js",
 "./assets/ShapeCard-SjuW87In.js",
 "./assets/ShapeMark-BETs2NbS.js",
 "./assets/ShopDrawingsDialog-DReuO3xT.js",
 "./assets/ShopFloor-NtVTZ4Ju.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-t5mwtTSo.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D3LaBR9R.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DwzRqRdf.js",
 "./assets/TallDoorsDialog-DwYGWjmN.js",
 "./assets/WallEditor-BFES-nrC.js",
 "./assets/WallElevation-DMEH1DIt.js",
 "./assets/WeekView-DoKWFjR2.js",
 "./assets/WhatYouMake-DTQ1mdCb.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-ChP4s9qp.js",
 "./assets/backupRun-BrT8RI1j.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BPg2q7wL.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-aLC04oCo.js",
 "./assets/change-order-cspoUJVy.js",
 "./assets/changelog-DZMP2Dtx.js",
 "./assets/cnc-DJPxE3Ic.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-3nRp3kVv.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-CF4lN-lX.js",
 "./assets/index-BkIGAdD_.js",
 "./assets/index-CNQAHhWF.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-rMGk3B9V.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-EqWLHTGI.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-Bi01IHGr.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-C0NvOYD1.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DbifFroJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DJU9Mzuy.js",
 "./assets/price-book-Da8thj3-.js",
 "./assets/priceBookStore-h3OcKTi4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BmmYKeVp.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-LGN4oAjA.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-OBEx2VdE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bf6yYKUf.js",
 "./assets/syncRun-BYhAeMbN.js",
 "./assets/syncStatus-D9XfIYru.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BMh7-yEe.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-tG1VnhUv.js",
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
