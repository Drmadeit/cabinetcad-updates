// CabinetCAD 0.7.348: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.348-29f3544b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BR-TqGZW.js",
 "./assets/AccessoryPicker-Da3J9RhS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bz9Z6vMm.js",
 "./assets/ArrangeTools-C3TFLZxx.js",
 "./assets/AssistantPanel-CIzqDMV2.js",
 "./assets/BackupPlace-CStfmn6q.js",
 "./assets/BallparkDialog-CAeDpuIL.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-es_WV1Bt.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-yv4dST0k.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D3Msqhv8.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BNhVeOpd.js",
 "./assets/CabinetDrawing-CfePTkJD.js",
 "./assets/CabinetParts-B2QK8RUF.js",
 "./assets/CadImport-CrnWEBjQ.js",
 "./assets/CarveDialog-w86FzrDP.js",
 "./assets/CheatSheet-BSF6yMJx.js",
 "./assets/CncPanel-B8wLC_5c.js",
 "./assets/CncQuoteDialog-90bWNGoJ.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-KEuWmN_w.js",
 "./assets/CommandBox-BQVOD8Yn.js",
 "./assets/CommunityPanel-DlwKy1SQ.js",
 "./assets/CutListView-CV2WbMkG.js",
 "./assets/CutViewer-C49wq5QA.js",
 "./assets/DrawerBoxPage-DXWqaDqi.js",
 "./assets/DrawingSet-BuEYB4t4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BRpngCvv.js",
 "./assets/FeatureMenu-pqYWZzVn.js",
 "./assets/FitDialog-BsNIAyVs.js",
 "./assets/FixtureCard-DuAag2jj.js",
 "./assets/FridgePanelDialog-DRgDYaaM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CsE4eqkt.js",
 "./assets/HoodPage-CXaQ3Bvs.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DZGcchPp.js",
 "./assets/InteriorEditor-DZeVGc3F.js",
 "./assets/IslandBack-BeIyuW3O.js",
 "./assets/JobDetailsBox-DfIQbvIS.js",
 "./assets/LabelSheets-BerZ3YMQ.js",
 "./assets/MachineSetup-Cb9ewLbH.js",
 "./assets/MatchOverlay-BEJzs4F5.js",
 "./assets/MaterialSwap-LQDsgoEp.js",
 "./assets/MeasureRoom-DKh8pd-0.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-caH7QoNS.js",
 "./assets/MoneyViews-DSMceBI-.js",
 "./assets/NotComplete-Dy5GOdbg.js",
 "./assets/OrdersView-C3bzpnB2.js",
 "./assets/PartPicture-swn54-5i.js",
 "./assets/PatternDialog-O5XWeCjr.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dt3uxOlG.js",
 "./assets/PurchasePanel-B1xESKFy.js",
 "./assets/QuoteDialog-DVFXGgD2.js",
 "./assets/ReportDialog-DFba_cot.js",
 "./assets/RevisionsPanel-D7HGH-XR.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DsDkll_g.js",
 "./assets/RoomPanel-Bmv_GVaz.js",
 "./assets/RoomPlan-BJYzg9Pv.js",
 "./assets/RunSheets-BxXUCTwq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B7hL2pi4.js",
 "./assets/SetUpCnc-ijLlUxO6.js",
 "./assets/ShapeCard-CdqrEyc7.js",
 "./assets/ShapeMark-B78fWjkf.js",
 "./assets/ShopDrawingsDialog-DPXdjnLm.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cp_CUm1x.js",
 "./assets/ShortcutSheet-DzNGOHyq.js",
 "./assets/SignOffDialog-BsTilRRI.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B3kaquNA.js",
 "./assets/TallDoorsDialog-DYzVaUNO.js",
 "./assets/WallEditor-KqoTVq8I.js",
 "./assets/WallElevation-BoOUOb7l.js",
 "./assets/WeekView-BQIpph3p.js",
 "./assets/WhatYouMake-B7mpIamy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BTZVMlom.js",
 "./assets/assistant-C9BcBKQS.js",
 "./assets/backupRun-Ddd09rw0.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CZYK7729.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DzeCiNL-.js",
 "./assets/change-order-YEHX6tjb.js",
 "./assets/changelog-BZovhARx.js",
 "./assets/cnc-CBpJLR9G.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-DfSSXqio.js",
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
 "./assets/drawnStockNow-CWbJSBzg.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CqUNk8wI.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BSrJx8Iz.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-Du3SdRfQ.js",
 "./assets/host-CbiTas3H.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BoZzCHG6.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-AXvMf7By.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ce1f-l7r.js",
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
 "./assets/node.browser-ClzX52Oo.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-D_IfKlpd.js",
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
 "./assets/plugin-Nu_LTPdt.js",
 "./assets/plugins-l4JmA15b.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CHe9wGkH.js",
 "./assets/price-book-DjR42K4p.js",
 "./assets/priceBookStore-Dbslv-Rz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-0aSkYVYJ.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BKY6hl-R.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-F8Yc5aOP.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-CFnndFC6.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-Dvyd7_65.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B4HDfNKk.js",
 "./assets/syncRun-DmmjWS3M.js",
 "./assets/syncStatus-ChZZ510T.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-uZNL3Hzf.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CxRhFEAc.js",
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
