// CabinetCAD 0.7.360: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.360-a28a091b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DD3bsqmi.js",
 "./assets/AccessoryPicker-BjjMe_Lc.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DqCHXAC_.js",
 "./assets/ArrangeTools-DjcZyjcC.js",
 "./assets/AssistantPanel-4P-g2-fV.js",
 "./assets/BackupPlace-BBzv_PvQ.js",
 "./assets/BallparkDialog-j2FsihRH.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DYskxayn.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ChZR9G8k.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D_Ed5rz3.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CDFtOyMG.js",
 "./assets/CabinetDrawing-BHakt9Lf.js",
 "./assets/CabinetParts-DT1IKz-V.js",
 "./assets/CadImport-7XC8i-y1.js",
 "./assets/CarveDialog-wU_4wr55.js",
 "./assets/CheatSheet-DJyJYzZI.js",
 "./assets/CncPanel-EWKHugqS.js",
 "./assets/CncQuoteDialog-D6nXaJlT.js",
 "./assets/CncZonePage-BC0kZUaX.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-D8PaiNCn.js",
 "./assets/CommunityPanel-Dltq-zWD.js",
 "./assets/CutListView-RfyIaSop.js",
 "./assets/CutViewer-CJVNAXtP.js",
 "./assets/DrawerBoxPage-QarfjTh_.js",
 "./assets/DrawingSet-Bi2hf6mJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BjGaHt9k.js",
 "./assets/FeatureMenu-CsvT5ujs.js",
 "./assets/FitDialog-Cn5nSqF0.js",
 "./assets/FixtureCard-BV5iXPpR.js",
 "./assets/FridgePanelDialog-wwlJF4U_.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DoTq6-Z7.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-yjsSb8XC.js",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-nhIqFfjZ.js",
 "./assets/InteriorEditor-TZv8NsvL.js",
 "./assets/IslandBack-DO5YYolz.js",
 "./assets/JobDetailsBox-u-5RcYDu.js",
 "./assets/LabelSheets-CC8wetrR.js",
 "./assets/MachineSetup-Ddh0xMcC.js",
 "./assets/MatchOverlay-BRtLoCkt.js",
 "./assets/MaterialSwap-fpKV48Ok.js",
 "./assets/MeasureRoom-GpsvQP79.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C5IqzNNK.js",
 "./assets/MoneyViews-Cvw3iAjz.js",
 "./assets/NotComplete-DcMA_fFP.js",
 "./assets/OrdersView-CyCIF7lD.js",
 "./assets/PartPicture-DhkFTmDR.js",
 "./assets/PatternDialog-Dx3cqimk.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CGXJDu-B.js",
 "./assets/PurchasePanel-DPh2lCki.js",
 "./assets/QuoteDialog-BppnugGa.js",
 "./assets/ReportDialog-BtG5Bt82.js",
 "./assets/RevisionsPanel-DhlDHWdC.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DUvYDZbJ.js",
 "./assets/RoomPanel-CRcpUWsx.js",
 "./assets/RoomPlan-Cd3aerXW.js",
 "./assets/RunSheets-CheYRsvv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-HR7968Yl.js",
 "./assets/SetUpCnc-D1DsnTAG.js",
 "./assets/ShapeCard-ndvliX2q.js",
 "./assets/ShapeMark-D4b0JrYR.js",
 "./assets/ShopDrawingsDialog-BRAXEbgP.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C81sSQr6.js",
 "./assets/ShortcutSheet-mkEdzWqg.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DurPtYyd.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-4mu6Tmly.js",
 "./assets/TallDoorsDialog-CqtmA3_g.js",
 "./assets/WallEditor-fDQC-DCm.js",
 "./assets/WallElevation-DhYom7H2.js",
 "./assets/WeekView-KJ3_Cd3C.js",
 "./assets/WhatYouMake-CjZieL5G.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BDUetZR8.js",
 "./assets/assistant-Vszjt1W_.js",
 "./assets/backupRun-BRkLLjIy.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-D-9a-02c.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BL2KT5Db.js",
 "./assets/change-order-EYT7JgQt.js",
 "./assets/changelog-hnnEd9sr.js",
 "./assets/cnc-B1X68LXT.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-CDXLuxro.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-rTRxStAQ.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-B6KIrq9i.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cq-fgb4X.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-BeW-HVBs.js",
 "./assets/host-D00iqo79.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BgUmRo2w.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CrFioAB3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Dr86qEfO.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CmR1RRr_.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-4edmt21-.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-zl1cavF3.js",
 "./assets/plugins-CymFyK3J.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BQOqbnlS.js",
 "./assets/price-book-UFAKpul6.js",
 "./assets/priceBookStore-B9cX1w8r.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-8sg7H5Cp.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DbMZhZur.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DsimSRWC.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-DHMFk_ZL.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BU4uFZpX.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CV6MrDnR.js",
 "./assets/syncRun-CKGhTBXi.js",
 "./assets/syncStatus-ClofxqKt.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-579Kf6a-.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DIhMK9QC.js",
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
