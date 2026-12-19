// CabinetCAD 0.7.271: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.271-a8dfde6c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D5xmSbss.js",
 "./assets/AccessoryPicker-DnqOtdKu.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BSgTN3dG.js",
 "./assets/ArrangeTools-CbOr71v7.js",
 "./assets/AssistantPanel-Cqb_XyyF.js",
 "./assets/BackupPlace-BPbnfgvC.js",
 "./assets/BallparkDialog-CgfbyYno.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-1xGH3Na5.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C42qSJNe.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CuMt6jK4.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Kx9uMOQS.js",
 "./assets/CabinetDrawing-CeGcUED5.js",
 "./assets/CabinetParts-BAQB0Ryu.js",
 "./assets/CadImport-B8NlAwK_.js",
 "./assets/CarveDialog-6mRCu9ji.js",
 "./assets/CheatSheet-CXuKvece.js",
 "./assets/CncPanel-0s-jeS_o.js",
 "./assets/CncQuoteDialog-BOBf8Sqw.js",
 "./assets/CncZonePage-BFJcw_hF.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-BrfcCeuc.js",
 "./assets/CommunityPanel-DSyzCWKc.js",
 "./assets/CutListView-pBcnbA6Q.js",
 "./assets/CutViewer-BUZo0nUL.js",
 "./assets/DrawerBoxPage-BtdsLEUb.js",
 "./assets/DrawingSet-xgR2fAe0.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BfQHIdIC.js",
 "./assets/FeatureMenu-DdJGeh56.js",
 "./assets/FitDialog-BoLtpXMP.js",
 "./assets/FixtureCard-BU6xXOTd.js",
 "./assets/FridgePanelDialog-1luCJ6M-.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CLSTaI02.js",
 "./assets/HoodPage-DDUNmnUq.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-jdc1zydK.js",
 "./assets/InteriorEditor-0GwJ6p3w.js",
 "./assets/JobDetailsBox-B4otPLSY.js",
 "./assets/LabelSheets-BbqY_RMj.js",
 "./assets/MachineSetup-ByBDEwac.js",
 "./assets/MatchOverlay-Ca5m7vbv.js",
 "./assets/MaterialSwap-D7ijVxPb.js",
 "./assets/MeasureRoom-CgoWvUgR.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dut6eB35.js",
 "./assets/MoneyViews-BiYq_DWz.js",
 "./assets/NotComplete-g6IufBZL.js",
 "./assets/OrdersView-K84dVCgs.js",
 "./assets/PartPicture-DAOUXdGX.js",
 "./assets/PatternDialog-C9NNQfn8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bgx1TnmC.js",
 "./assets/PurchasePanel-upbr2Hi5.js",
 "./assets/QuoteDialog-CeI4BYhN.js",
 "./assets/ReportDialog-9f3DHQaX.js",
 "./assets/RevisionsPanel-BzNmkgWO.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DIIFfH7l.js",
 "./assets/RoomPanel-DeTobyWd.js",
 "./assets/RoomPlan-C1g8E3zU.js",
 "./assets/RunSheets-BjjveMLx.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CEUnvfLT.js",
 "./assets/SetUpCnc-CAje5yVa.js",
 "./assets/ShapeCard-JriTBTUk.js",
 "./assets/ShapeMark-DlCRYNJG.js",
 "./assets/ShopDrawingsDialog-B0jypFHc.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CvzaT9sY.js",
 "./assets/ShortcutSheet-6nu1qZxV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-f5C_LHwO.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Bi7YHdLy.js",
 "./assets/TallDoorsDialog-JEgvEAs1.js",
 "./assets/WallEditor-Qhv-poo1.js",
 "./assets/WallElevation-DgHj0p3z.js",
 "./assets/WeekView-C-ol_aVd.js",
 "./assets/WhatYouMake-7KDiiMsL.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DfpY7Psr.js",
 "./assets/backupRun-Dx2kArt2.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D4O1YVfc.js",
 "./assets/change-order-BT8o2fla.js",
 "./assets/changelog-BVap4xtI.js",
 "./assets/cnc-Cd0xsmzU.js",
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
 "./assets/drawnStockNow-Tf8nT9oC.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CdDo5aLA.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-9iYPdoMA.js",
 "./assets/index-DTN6GXV9.css",
 "./assets/index-U2ohpjXp.js",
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
 "./assets/node.browser-BQ-EAyqP.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D2qJ5mep.js",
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
 "./assets/plugins-BeuenR2l.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BNfgI2zy.js",
 "./assets/price-book-DOIdt11s.js",
 "./assets/priceBookStore-BKUJGEHA.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-q9YDsxZj.js",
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
 "./assets/sketchExport-CipHukB3.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-y6gjHrXQ.js",
 "./assets/syncRun-Cy2mNze8.js",
 "./assets/syncStatus-Wu9gqisn.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D2S0T_16.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-De6iZExd.js",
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
