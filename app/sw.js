// CabinetCAD 0.7.295: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.295-bf62801c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C2hRH773.js",
 "./assets/AccessoryPicker-Br_B5GcY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BX7SbGFT.js",
 "./assets/ArrangeTools-DpfPIJdS.js",
 "./assets/AssistantPanel-DN_V-ALY.js",
 "./assets/BackupPlace-Dwj6b_j9.js",
 "./assets/BallparkDialog-DYhzMkF5.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DE03juhW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CPyjC6jQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CWbKHvgx.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-_9uetZpE.js",
 "./assets/CabinetDrawing-CotLtz48.js",
 "./assets/CabinetParts-Bxo2HsOB.js",
 "./assets/CadImport-DdHoFDUz.js",
 "./assets/CarveDialog-DIdoboEb.js",
 "./assets/CheatSheet-KLekhoOe.js",
 "./assets/CncPanel-CwNZmsfo.js",
 "./assets/CncQuoteDialog-B6766SG0.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Doz7lpgW.js",
 "./assets/CommandBox-7hVlgoam.js",
 "./assets/CommunityPanel-Dsp78AMC.js",
 "./assets/CutListView-JvEWb06z.js",
 "./assets/CutViewer-DVgHl3CY.js",
 "./assets/DrawerBoxPage-CRQjHB2c.js",
 "./assets/DrawingSet-BZOauOXq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C648Tf9c.js",
 "./assets/FeatureMenu-BSAwMpW5.js",
 "./assets/FitDialog-Dp0_pjv8.js",
 "./assets/FixtureCard-lyJk2jnf.js",
 "./assets/FridgePanelDialog-D4kT9-V9.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CAvDGlka.js",
 "./assets/HoodPage-Cx3NVe-q.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BQV_3BRp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DlZqjL1j.js",
 "./assets/IslandBack-CG1FhUEe.js",
 "./assets/JobDetailsBox-B2EXkyt2.js",
 "./assets/LabelSheets-B3WSnJNv.js",
 "./assets/MachineSetup-BU9tlh6c.js",
 "./assets/MatchOverlay-vaaf7JRo.js",
 "./assets/MaterialSwap-DLHBKC7M.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-tp4adaZV.js",
 "./assets/Model3D-CtIvWLOr.js",
 "./assets/MoneyViews-CapAYEaF.js",
 "./assets/NotComplete-BzWG6rWN.js",
 "./assets/OrdersView-eI75DSXB.js",
 "./assets/PartPicture-Df7Lql0a.js",
 "./assets/PatternDialog-Bg7dnMd5.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dfqf0cZH.js",
 "./assets/PurchasePanel-D9uAyAI4.js",
 "./assets/QuoteDialog-DzpmobL0.js",
 "./assets/ReportDialog-C9KWPfqT.js",
 "./assets/RevisionsPanel-GDluvtwh.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-ByL87qeg.js",
 "./assets/RoomPanel-CHIjMQfF.js",
 "./assets/RoomPlan-0OYp0FB6.js",
 "./assets/RunSheets-CrH2lXyK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C3bztko5.js",
 "./assets/SetUpCnc-CYHEu5kV.js",
 "./assets/ShapeCard-DGPISe_5.js",
 "./assets/ShapeMark-DFDAHa-r.js",
 "./assets/ShopDrawingsDialog-BndG55-X.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-sLNa6HzK.js",
 "./assets/ShortcutSheet-DQjYQiMO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D4N8QAmp.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D2YsgJ3v.js",
 "./assets/TallDoorsDialog-BLMSopRY.js",
 "./assets/WallEditor-BpaNeAkH.js",
 "./assets/WallElevation-CszX9cRN.js",
 "./assets/WeekView-B6YOklc9.js",
 "./assets/WhatYouMake-BKSWKK0H.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cr6FRash.js",
 "./assets/back-side-_VCrxssm.js",
 "./assets/backupRun-Bf31ztPe.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DN2X8GPv.js",
 "./assets/change-order-BMETMCpE.js",
 "./assets/changelog-BPc80ufn.js",
 "./assets/cnc-DrZD9-cd.js",
 "./assets/commands-D2Zkgegp.js",
 "./assets/commands-DdONDArt.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Due0WwHv.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-fIMCc5-s.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-LO89QBjC.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D7NosdWQ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BIivk1un.js",
 "./assets/index-CrqAsHvf.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-K7_yaQuf.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CMcAw_iX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-tpeDp4x5.js",
 "./assets/model-CIeWSJop.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DYTm1SXa.js",
 "./assets/outlinesOut-CAOtHjLr.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-9b_jCP4Y.js",
 "./assets/photos-dtz06JbE.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BGHUE8mL.js",
 "./assets/plugins-BD61EDdQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-3GqHx01l.js",
 "./assets/price-book-B98K3qyS.js",
 "./assets/priceBookStore-Bkr-HRqO.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CHKScuKx.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BYGxwStA.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Br6LWtt7.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bt5IRbZI.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BUhCu4Fl.js",
 "./assets/sketchExport-CjT1sY3F.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-dDTpL4JR.js",
 "./assets/syncRun-CVJyWF0T.js",
 "./assets/syncStatus-D6BNhpOY.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DlvRZ1Rn.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B79iSB8J.js",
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
