// CabinetCAD 0.7.238: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.238-cdb641e7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-rrt5E5Il.js",
 "./assets/AccessoryPicker-BPOJJOf2.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C196fzkL.js",
 "./assets/ArrangeTools-CSX8GFLI.js",
 "./assets/AssistantPanel-kb4C8uan.js",
 "./assets/BackupPlace-BBNoM5dW.js",
 "./assets/BallparkDialog-CK6Mko3g.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CawQsG3u.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CmZBZEOW.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B93QtcX3.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-HNNkSnyL.js",
 "./assets/CabinetDrawing-BHbzMWiY.js",
 "./assets/CabinetParts-D8N0DXl1.js",
 "./assets/CadImport-DpGHpXK1.js",
 "./assets/CarveDialog-BXCeuxGD.js",
 "./assets/CheatSheet-DYyWN5T7.js",
 "./assets/CncPanel-DmpkLRTp.js",
 "./assets/CncQuoteDialog-TMcamaZV.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-qIXkx7E_.js",
 "./assets/CommandBox-C3a4jHk9.js",
 "./assets/CommunityPanel-rkjIKFVb.js",
 "./assets/CutListView-CAK61zsX.js",
 "./assets/CutViewer-D5qDRxlk.js",
 "./assets/DrawerBoxPage-DUCsQX0I.js",
 "./assets/DrawingSet-BsEDwSSj.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B2v29VGC.js",
 "./assets/FeatureMenu-CBzpaEsN.js",
 "./assets/FitDialog-DQulrkHQ.js",
 "./assets/FixtureCard-CnKtPGWC.js",
 "./assets/FridgePanelDialog-HTeYUfM6.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CHzhyDoG.js",
 "./assets/HoodPage-CH-Su7hF.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-3_kIDysa.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BKw5Zvvg.js",
 "./assets/JobDetailsBox-JrkiIJVD.js",
 "./assets/LabelSheets-DdrNQSnv.js",
 "./assets/MachineSetup-C0YqACJo.js",
 "./assets/MatchOverlay-CXKtiHTX.js",
 "./assets/MaterialSwap-DngXYBSN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-biNaj4aH.js",
 "./assets/Model3D-DKHU59yc.js",
 "./assets/MoneyViews-Bm_pPf3Z.js",
 "./assets/NotComplete-CtSMpMA2.js",
 "./assets/OrdersView-DmjAX1gq.js",
 "./assets/PartPicture-BzdYC_Yo.js",
 "./assets/PatternDialog-BT3sRWfy.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CH4TmZZ4.js",
 "./assets/PurchasePanel-DVmrldcf.js",
 "./assets/QuoteDialog-pca2q-op.js",
 "./assets/ReportDialog-S_1V4SZW.js",
 "./assets/RevisionsPanel-BJlJNd0q.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BqJhyXTG.js",
 "./assets/RoomPanel-X-EV1Tl8.js",
 "./assets/RoomPlan-Df9G4P50.js",
 "./assets/RunSheets-CQOa_p6y.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C_M-IxnR.js",
 "./assets/SetUpCnc-I-wcb3yy.js",
 "./assets/ShapeCard-CxgSQDd3.js",
 "./assets/ShapeMark-DvtDjknH.js",
 "./assets/ShopDrawingsDialog-CBRky1XL.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Db6-uSZi.js",
 "./assets/ShortcutSheet-BSpGbS2U.js",
 "./assets/SignOffDialog-BhyiTv-m.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BReyxIyI.js",
 "./assets/TallDoorsDialog-Dfprg-ta.js",
 "./assets/WallEditor-zP8Mr0sd.js",
 "./assets/WallElevation-CgSJ133v.js",
 "./assets/WeekView-DmRespAj.js",
 "./assets/WhatYouMake-DoM2LThK.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-B1P4vLVZ.js",
 "./assets/backupRun-CAuPlrGs.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BSLimZXY.js",
 "./assets/change-order-eqE8mNja.js",
 "./assets/changelog-C4sPHDQM.js",
 "./assets/cnc-C3_fdkIH.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/commands-vUwzoJrL.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CO_w1kGG.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Cgi4q_J6.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-e6lcroM4.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Bh--RjV5.js",
 "./assets/index-CScQF5PE.js",
 "./assets/index-D5EZeMVd.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Dc-ejNr5.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CE3_GNh3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bponan0N.js",
 "./assets/model-HkkueOjt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-9-VWO3cV.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BXg1qp0a.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-B5qh3RPk.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DeT1TO_f.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DzFT8F6S.js",
 "./assets/plugins-DQawu40U.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BG67EP90.js",
 "./assets/price-book-AFAPNNg6.js",
 "./assets/priceBookStore-DzfQ_uR9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-IdPJli-x.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CstF-ub8.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Dn2WYSux.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-5kDHV0gY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C6keTSeM.js",
 "./assets/sketchExport--JiIMWu0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BwwcySqB.js",
 "./assets/syncRun-BVQK0o9k.js",
 "./assets/syncStatus-BcG1t3Cq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CrolM07T.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-FWOPK0m_.js",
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
