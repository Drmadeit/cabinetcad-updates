// CabinetCAD 0.7.392: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.392-b5945012";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CYXYPJtE.js",
 "./assets/AccessoryPicker-C9GA9QEm.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DYqygl2f.js",
 "./assets/ArrangeTools-D818SpQy.js",
 "./assets/AssistantPanel-Ou1Q_2kB.js",
 "./assets/BackupPlace-BGM9g1hP.js",
 "./assets/BallparkDialog-DEHk3Q4C.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CmNDpAii.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Ce08dzY6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BFrEmXZv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BJ9MJkNp.js",
 "./assets/CabinetDrawing-9OJYRktS.js",
 "./assets/CabinetParts-CLXMLSat.js",
 "./assets/CadImport-CVvpCOJP.js",
 "./assets/CarveDialog-BHXYbcDS.js",
 "./assets/CheatSheet-B7iqzj2l.js",
 "./assets/CncPanel-0A86m4kb.js",
 "./assets/CncQuoteDialog-C5ozlUTY.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DLrCb21l.js",
 "./assets/CommandBox-b7TzqUl3.js",
 "./assets/CommunityPanel-CWPifvNp.js",
 "./assets/CutListView-Cw9ns2zH.js",
 "./assets/CutViewer-CnytVel7.js",
 "./assets/DrawerBoxPage-Bd_BrWHw.js",
 "./assets/DrawingSet-BYG_Pc33.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-ThqY-ITS.js",
 "./assets/FeatureMenu-BWw-hUAO.js",
 "./assets/FitDialog-C1LFee-R.js",
 "./assets/FixtureCard-zU6uVeVH.js",
 "./assets/FridgePanelDialog-B9GaCy9q.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DmsSmbkK.js",
 "./assets/HoodPage-BA9TuKaS.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-BsNQYqvf.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D66cLi2T.js",
 "./assets/IslandBack-DlwljMf_.js",
 "./assets/JobDetailsBox-CchPpTbr.js",
 "./assets/LabelSheets-CNJk_c-W.js",
 "./assets/MachineSetup-C1yVSCtu.js",
 "./assets/MatchOverlay-BNdAqfAe.js",
 "./assets/MaterialSwap-B7RPNy-a.js",
 "./assets/MeasureRoom-BUpQSsuk.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Bbl-7Auo.js",
 "./assets/MoneyViews-DmyBHOur.js",
 "./assets/NotComplete-BKiQzQR6.js",
 "./assets/OrdersView-AaszBUY-.js",
 "./assets/PartPicture-D5wxM5Xm.js",
 "./assets/PatternDialog-CPM7LAyH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C1fhwLkV.js",
 "./assets/PurchasePanel-CGsS0kcj.js",
 "./assets/QuoteDialog-DY5PprpA.js",
 "./assets/ReportDialog-D-E9xY5K.js",
 "./assets/RevisionsPanel-BWAmL_-I.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BdfsqhyD.js",
 "./assets/RoomPanel-C2XcSiJf.js",
 "./assets/RoomPlan-dfrc1Zbe.js",
 "./assets/RunSheets-CP4y8_T2.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B--d7YOq.js",
 "./assets/SetUpCnc-Ceb2Y_y5.js",
 "./assets/ShapeCard-B_qWYV_Y.js",
 "./assets/ShapeMark-Dk-0tJaA.js",
 "./assets/ShopDrawingsDialog-D7DMBI7V.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BgAXnVdX.js",
 "./assets/ShortcutSheet-APhANUvX.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DEoLZj-Y.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-mepRKSUp.js",
 "./assets/TallDoorsDialog-BcW1njZM.js",
 "./assets/WallEditor-CjoUUVSM.js",
 "./assets/WallElevation-Yyn1aFZl.js",
 "./assets/WeekView-CFeYjV_5.js",
 "./assets/WhatYouMake-QkoQ8mEJ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CUEDGHND.js",
 "./assets/assistant-BVKVu2Up.js",
 "./assets/backupRun-COIND-YO.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-B3T9Xbj5.js",
 "./assets/bought-cabinets-DEKcbGxj.js",
 "./assets/brep-DvXG8SGw.js",
 "./assets/build-sheet-CmPQx3LW.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CAp57sqL.js",
 "./assets/change-order-DsxM41nd.js",
 "./assets/changelog-DIyjIlq_.js",
 "./assets/cnc-DBLY7Gxe.js",
 "./assets/commands-B05RcRaF.js",
 "./assets/commands-q2dd3qEM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-D65XNlzf.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-ET1HNwok.js",
 "./assets/engine-DxDBqGmv.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-UpMY3w2P.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BqVSF9Es.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-k1OVB_ml.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-C_-3imwB.js",
 "./assets/host-BcOe2T0c.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BbaWTD9B.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-DWi8GYVh.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D7cbbPqg.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C3d_78mp.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DTwUoB70.js",
 "./assets/model-C_xjJl66.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DTia_XCH.js",
 "./assets/on-cnc-B3hFeegx.js",
 "./assets/outlinesOut-QTDV4NKI.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DFQaY26h.js",
 "./assets/photos-OoKTIQPO.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BKng8Ypb.js",
 "./assets/plugin-Bq2bhLNg.js",
 "./assets/plugins-YHT2lXrv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CVp-TW_L.js",
 "./assets/price-book-1jfa2td6.js",
 "./assets/priceBookStore-BixET987.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-2KgK_PL3.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CvIRoqz2.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-Ctcnw6X2.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-D0luJW2a.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-BnxkVXCb.js",
 "./assets/sheets-D8QMrKbY.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-ijxdTrvA.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch--wYS09Ko.js",
 "./assets/sketchExport-DdOWKWrT.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-s7sV1ff3.js",
 "./assets/syncRun-C_gV8FEf.js",
 "./assets/syncStatus-BBU_pydA.js",
 "./assets/template-C11zTMTC.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C5TK-unp.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C3hXiQys.js",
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
