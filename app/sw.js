// CabinetCAD 0.7.372: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.372-091549b9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B-CvZ3BT.js",
 "./assets/AccessoryPicker-C_7ufGCR.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DchTeb0e.js",
 "./assets/ArrangeTools-DeAg8rIt.js",
 "./assets/AssistantPanel-BmoKUUfR.js",
 "./assets/BackupPlace-BSOI11vS.js",
 "./assets/BallparkDialog-BCcZMtfc.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DpfJw72d.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-_9wqUgj-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DLQfNXr_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B9C70jxb.js",
 "./assets/CabinetDrawing-JiS5wPLH.js",
 "./assets/CabinetParts-BBg03WK2.js",
 "./assets/CadImport-Bj-Ad--L.js",
 "./assets/CarveDialog-BFqROfhR.js",
 "./assets/CheatSheet-4_mqCWrk.js",
 "./assets/CncPanel-CN1e_L4T.js",
 "./assets/CncQuoteDialog-Di99UsQa.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D8l4nnj-.js",
 "./assets/CommandBox-DpPBq9cH.js",
 "./assets/CommunityPanel-DGpmk_2P.js",
 "./assets/CutListView-Dv8kOxJY.js",
 "./assets/CutViewer-DlJJzFLs.js",
 "./assets/DrawerBoxPage-CMrsVSZT.js",
 "./assets/DrawingSet-CeeHAzaW.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dwec7tNq.js",
 "./assets/FeatureMenu-XGa2ZzpD.js",
 "./assets/FitDialog-SYF7bZlP.js",
 "./assets/FixtureCard-Dy6sSELC.js",
 "./assets/FridgePanelDialog-Dj7OdtWP.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DYu3Ap1l.js",
 "./assets/HoodPage-CWdb4jRC.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-CW2puOEU.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BjDSPVKh.js",
 "./assets/IslandBack-Cr7MTPmj.js",
 "./assets/JobDetailsBox-DZEV6X7p.js",
 "./assets/LabelSheets-DpHLQrOX.js",
 "./assets/MachineSetup-CMkqpKLH.js",
 "./assets/MatchOverlay-CRgUGkt-.js",
 "./assets/MaterialSwap-DDqYkcgY.js",
 "./assets/MeasureRoom-B0fh25ej.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Rq0a5bh6.js",
 "./assets/MoneyViews-D8PV226t.js",
 "./assets/NotComplete-FigKYwsn.js",
 "./assets/OrdersView-BP245IC6.js",
 "./assets/PartPicture-BVdTjUp5.js",
 "./assets/PatternDialog-DBFg6N-T.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cq0m9GgF.js",
 "./assets/PurchasePanel-DZVxyVXw.js",
 "./assets/QuoteDialog-BRvPJPRD.js",
 "./assets/ReportDialog-CfeAIdZJ.js",
 "./assets/RevisionsPanel-Ct260hXS.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CHJOTYpf.js",
 "./assets/RoomPanel-DAdZwk1F.js",
 "./assets/RoomPlan-BZnnIn-g.js",
 "./assets/RunSheets-BcAt3mEN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DiiGZSZJ.js",
 "./assets/SetUpCnc-NUDeB6HC.js",
 "./assets/ShapeCard-CQ5MfSLb.js",
 "./assets/ShapeMark-DMXzcbnS.js",
 "./assets/ShopDrawingsDialog-C0xckCy0.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D2oa-rYQ.js",
 "./assets/ShortcutSheet-C468I8rD.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DAJFXiYU.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BytyZeJu.js",
 "./assets/TallDoorsDialog-BNlN6CMj.js",
 "./assets/WallEditor-DMjW7dZl.js",
 "./assets/WallElevation-9ZnDg4vh.js",
 "./assets/WeekView-D5XNlG0A.js",
 "./assets/WhatYouMake-DIq7DbNS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DyWK5Alg.js",
 "./assets/assistant-DABVqNol.js",
 "./assets/backupRun-BcUzzjDf.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Bd1XmgRW.js",
 "./assets/bought-cabinets-D5LnQ-KT.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CLaShgxP.js",
 "./assets/change-order-uuzefeZS.js",
 "./assets/changelog-Ctye08cX.js",
 "./assets/cnc-BUBGAvVV.js",
 "./assets/commands-BuibRC2o.js",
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
 "./assets/drawnStockNow-8pO44Na1.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BUM2q1yA.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D5PRNgl2.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DeAfODPB.js",
 "./assets/host-Nialrk11.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BwYu1hT-.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-DiAQIdOn.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BekR0WZh.js",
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
 "./assets/node.browser-CJEBDmLD.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-CYXhrOSs.js",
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
 "./assets/plugin-vIsE1JUX.js",
 "./assets/plugins-BWg9Bp_F.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DJBBsKoQ.js",
 "./assets/price-book-KVLTsDRa.js",
 "./assets/priceBookStore-Q4T7bn1J.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BWOwRZ6u.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B-ga-rTi.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-B26nH8fm.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets--uB7MSlc.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-8KPY6_c0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-5sSDZzNs.js",
 "./assets/syncRun-BQxy5-qE.js",
 "./assets/syncStatus-Cwu-Ogji.js",
 "./assets/template-Ch7pZ09I.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CoD4M7yG.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CBqu7KgY.js",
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
