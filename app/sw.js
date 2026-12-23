// CabinetCAD 0.7.359: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.359-8ff1c93c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CSuDbrEz.js",
 "./assets/AccessoryPicker-Mpmi65jm.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DHz_g_Z5.js",
 "./assets/ArrangeTools-CvmiRnIV.js",
 "./assets/AssistantPanel-BPuuSfbC.js",
 "./assets/BackupPlace-BW3K2261.js",
 "./assets/BallparkDialog-CZ23Ry03.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DU04suAH.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D9OfuauF.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C6JEf8q-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-rYCRhcYu.js",
 "./assets/CabinetDrawing-BHOyWDTb.js",
 "./assets/CabinetParts-B3WREF6j.js",
 "./assets/CadImport-BM13bc-f.js",
 "./assets/CarveDialog--Rcq0JFz.js",
 "./assets/CheatSheet-CimyzaYR.js",
 "./assets/CncPanel-w1n6WHSl.js",
 "./assets/CncQuoteDialog-BzjddlmG.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DluAsebK.js",
 "./assets/CommandBox-D67p6mxC.js",
 "./assets/CommunityPanel-CJhkmjWQ.js",
 "./assets/CutListView-BlRBTsTi.js",
 "./assets/CutViewer-Cl041VBt.js",
 "./assets/DrawerBoxPage-Q0zApZ0N.js",
 "./assets/DrawingSet-BA5-B7k7.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BUUGIAht.js",
 "./assets/FeatureMenu-DkOhGrso.js",
 "./assets/FitDialog-COuuchVQ.js",
 "./assets/FixtureCard-BFFf4_Rv.js",
 "./assets/FridgePanelDialog-DF7jDfuH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DMjT1O_5.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-hwrKY72P.js",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D5WOOkp4.js",
 "./assets/InteriorEditor-CNPvpdYy.js",
 "./assets/IslandBack-BjgDP6nM.js",
 "./assets/JobDetailsBox-hsJJdla2.js",
 "./assets/LabelSheets-CrjFgU5q.js",
 "./assets/MachineSetup-CF4Gnwwy.js",
 "./assets/MatchOverlay-DrtCIrqF.js",
 "./assets/MaterialSwap-DCGhKBwt.js",
 "./assets/MeasureRoom-DSz3Bs8Y.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BghytfWr.js",
 "./assets/MoneyViews-ISy7mnAn.js",
 "./assets/NotComplete-Df4PScly.js",
 "./assets/OrdersView-TFcAWQwT.js",
 "./assets/PartPicture-Dc05oCLl.js",
 "./assets/PatternDialog-Xo_-Ijc7.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-eRq2WhUe.js",
 "./assets/PurchasePanel-BQndDJ9e.js",
 "./assets/QuoteDialog-rSbMOn_A.js",
 "./assets/ReportDialog-CXw_N-1d.js",
 "./assets/RevisionsPanel-IMCBbzXC.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-I4Ny3_LP.js",
 "./assets/RoomPanel-Dezh7NYa.js",
 "./assets/RoomPlan-By3D03uU.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-kjNJnfu4.js",
 "./assets/SawPlanView-CfuBQVf6.js",
 "./assets/SetUpCnc-C9O58jG3.js",
 "./assets/ShapeCard-D3rdR-id.js",
 "./assets/ShapeMark-DbHbLE8h.js",
 "./assets/ShopDrawingsDialog-C96HOrx6.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DF-m5GPW.js",
 "./assets/ShortcutSheet-BhT9ia0-.js",
 "./assets/SignOffDialog-2U34nd8Z.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BStkIokG.js",
 "./assets/TallDoorsDialog-Coo_QB6N.js",
 "./assets/WallEditor-DhTsPBFX.js",
 "./assets/WallElevation-BktR1Pax.js",
 "./assets/WeekView-BWrSWxFD.js",
 "./assets/WhatYouMake-BUa9v9xu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-C9dQBcLa.js",
 "./assets/assistant-DHfdzP2v.js",
 "./assets/backupRun-Ct6mEMUb.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CedZ9tN7.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CGmPZ3eL.js",
 "./assets/change-order-CMeoQf7k.js",
 "./assets/changelog-9d_exY3u.js",
 "./assets/cnc-C2LllqgP.js",
 "./assets/commands-Bp6upmsv.js",
 "./assets/commands-CBXeKrJ5.js",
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
 "./assets/drawnStockNow-CWijWPEh.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BoVYKYNR.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-m2OCloHA.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-CjD9w6b-.js",
 "./assets/host-1jcnybRq.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BrnLtD3R.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-BwJqzElM.js",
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
 "./assets/node.browser-D9OZ4YbW.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-CqJfwYGs.js",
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
 "./assets/plugin-SChDpBUc.js",
 "./assets/plugins-D7z_lcv_.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DSr6HIyu.js",
 "./assets/price-book-D7ququQw.js",
 "./assets/priceBookStore-BujJTIND.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-nDsIWoZT.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BsKC1aI4.js",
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
 "./assets/sheets-rjzDTNiA.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-B5_mVfPa.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CRWpjJrv.js",
 "./assets/syncRun-DWVAodG6.js",
 "./assets/syncStatus-Cp-uAWyk.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CcoLl8dB.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-HBx9F8aE.js",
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
