// CabinetCAD 0.7.292: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.292-1fcb8b37";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DpTmE87P.js",
 "./assets/AccessoryPicker-B5H18m_p.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BRx5jMGU.js",
 "./assets/ArrangeTools-Dqrqq-y7.js",
 "./assets/AssistantPanel-Bx3gByqG.js",
 "./assets/BackupPlace-Bl-iqjlk.js",
 "./assets/BallparkDialog--Vsk-VHM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-qhjhGdky.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BBj5eWg6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BZsmjtqM.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B5Ez0y67.js",
 "./assets/CabinetDrawing-DJ7S730j.js",
 "./assets/CabinetParts-DOivD8So.js",
 "./assets/CadImport-BK-awTVN.js",
 "./assets/CarveDialog-CgCs4pUO.js",
 "./assets/CheatSheet-DWm3tWoS.js",
 "./assets/CncPanel-C76dT3QB.js",
 "./assets/CncQuoteDialog-BjZw8nDd.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BcdO4y_S.js",
 "./assets/CommandBox-F8Ee7vh2.js",
 "./assets/CommunityPanel-oCnp2oeQ.js",
 "./assets/CutListView-BSnES_Zb.js",
 "./assets/CutViewer-4Vd7Zbyu.js",
 "./assets/DrawerBoxPage-C6JXEC_Q.js",
 "./assets/DrawingSet-BBHosvI_.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DIqtoC3-.js",
 "./assets/FeatureMenu-DZX0ceBB.js",
 "./assets/FitDialog-CR9YH4KI.js",
 "./assets/FixtureCard-CfLTUEVP.js",
 "./assets/FridgePanelDialog--TVj-pUP.js",
 "./assets/HardwarePicker-BPh31bva.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-DjH5UsKq.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CAe-1z4G.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-pDZOQk_N.js",
 "./assets/JobDetailsBox-BtCZNK70.js",
 "./assets/LabelSheets-DPPTC5ce.js",
 "./assets/MachineSetup-CSCmQOu7.js",
 "./assets/MatchOverlay-D1Ccc5ry.js",
 "./assets/MaterialSwap-DH0pYUFW.js",
 "./assets/MeasureRoom-DohkjWtR.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DTRRSYjg.js",
 "./assets/MoneyViews-BiLBYiIe.js",
 "./assets/NotComplete-BpkffwzE.js",
 "./assets/OrdersView-AQugp_K6.js",
 "./assets/PartPicture-BPj00Wk6.js",
 "./assets/PatternDialog-cwd4Fl0o.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BeaEeUsg.js",
 "./assets/PurchasePanel-BwoT2JhI.js",
 "./assets/QuoteDialog-C1Zk2_wt.js",
 "./assets/ReportDialog-CI0g64v5.js",
 "./assets/RevisionsPanel-D6bXOOQn.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-POTqqR6H.js",
 "./assets/RoomPanel-CPz-AODJ.js",
 "./assets/RoomPlan-wgK76qkb.js",
 "./assets/RunSheets-Du9SM7_G.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-pWvmWUP2.js",
 "./assets/SetUpCnc-9D767NNX.js",
 "./assets/ShapeCard-Ysq8CG2U.js",
 "./assets/ShapeMark-D8BIP1i-.js",
 "./assets/ShopDrawingsDialog-2hOLtZhI.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DeGkkU43.js",
 "./assets/ShortcutSheet-aFJBmifn.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CKaoKh9B.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DXBtz--R.js",
 "./assets/TallDoorsDialog-TtSgjMhi.js",
 "./assets/WallEditor-DrYuP3-E.js",
 "./assets/WallElevation-z6L_zGuU.js",
 "./assets/WeekView-CcM_FXsw.js",
 "./assets/WhatYouMake-CPjGDdEr.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BWX2Tdgp.js",
 "./assets/backupRun-Cb69L-1O.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-u9cEbscM.js",
 "./assets/change-order-DXSyWtad.js",
 "./assets/changelog-D65H03_4.js",
 "./assets/cnc-B10nTKMb.js",
 "./assets/commands-BI3P2G4y.js",
 "./assets/commands-D2Zkgegp.js",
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
 "./assets/drawnStockNow-1CTNOngp.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-o2E2LCrk.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DfCcOwcS.js",
 "./assets/index-93v-MqwZ.js",
 "./assets/index-Cu8N3Lv2.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Co_84x_Z.js",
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
 "./assets/node.browser-rz0HtXjV.js",
 "./assets/outlinesOut-w5NlvDJk.js",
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
 "./assets/plugins-DBMB4HaA.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CoX9slde.js",
 "./assets/price-book-dwdl7rur.js",
 "./assets/priceBookStore-e4MXTvUC.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DAD7SsFv.js",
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
 "./assets/sketchExport-DNZI1tux.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive--rx_XzNu.js",
 "./assets/syncRun-Cjb7-l_t.js",
 "./assets/syncStatus-B-c3TxRc.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dhu-0bGE.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DJHS8j8e.js",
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
