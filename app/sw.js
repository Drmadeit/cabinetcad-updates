// CabinetCAD 0.7.207: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.207-db517447";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-OG-Dmsw6.js",
 "./assets/AccessoryPicker-9xh6D8r1.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-2I07RF2n.js",
 "./assets/ArrangeTools-D_3GSVhQ.js",
 "./assets/AssistantPanel-HQsUAM8X.js",
 "./assets/BackupPlace-B_iKDZjs.js",
 "./assets/BallparkDialog-TzG8F6cY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Da7LNkYo.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D4VYC64p.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C8mpd_WU.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ZK6yfZKA.js",
 "./assets/CabinetDrawing-LCtYcEYJ.js",
 "./assets/CabinetParts-4j6NT4gr.js",
 "./assets/CadImport-7hmmpXfi.js",
 "./assets/CarveDialog-BQfeJ5iQ.js",
 "./assets/CheatSheet-DCOfYKxo.js",
 "./assets/CncPanel-CJx2PPNv.js",
 "./assets/CncQuoteDialog-BdU4YyXZ.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DeCRV2Xw.js",
 "./assets/CommandBox-RjIe7nva.js",
 "./assets/CommunityPanel-BLwgz-sZ.js",
 "./assets/CutListView-DSVIBlzE.js",
 "./assets/CutViewer-CejrUeFk.js",
 "./assets/DrawerBoxPage-DWlqQlbx.js",
 "./assets/DrawingSet-CC0KChZn.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B3rHJZZR.js",
 "./assets/FeatureMenu-DN4jqtdW.js",
 "./assets/FitDialog-DXeFqq-w.js",
 "./assets/FixtureCard-Dlp1_xzT.js",
 "./assets/FridgePanelDialog-DVDqdZAQ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CVydsTSq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Tjo9RyWC.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DdpLL-ff.js",
 "./assets/InteriorEditor-PoBVEyod.js",
 "./assets/JobDetailsBox-BefkAK0-.js",
 "./assets/LabelSheets-B5QKZQiC.js",
 "./assets/MachineSetup-CDfXRzZH.js",
 "./assets/MatchOverlay-BoqgsEAa.js",
 "./assets/MaterialSwap-sIo4V588.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-obScINKE.js",
 "./assets/Model3D-oT5hpurW.js",
 "./assets/MoneyViews-CCrhDYU_.js",
 "./assets/NotComplete-5P6TuNTY.js",
 "./assets/OrdersView-CJ_7usGD.js",
 "./assets/PartPicture-C5yZT_XW.js",
 "./assets/PatternDialog-C7gCfZoD.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DIDgj7Cg.js",
 "./assets/PurchasePanel-D0IS2zj7.js",
 "./assets/QuoteDialog-DlimqIri.js",
 "./assets/ReportDialog-DeX8c0NN.js",
 "./assets/RevisionsPanel-Bsq51No6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C6O6pbRS.js",
 "./assets/RoomPanel-BGKUYXhB.js",
 "./assets/RoomPlan-Dwdrb30X.js",
 "./assets/RunSheets-D_nxNBKa.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-FbHdjwa5.js",
 "./assets/SetUpCnc-58VKytsi.js",
 "./assets/ShapeCard-BeEegt_o.js",
 "./assets/ShapeMark-D1oVH8Jy.js",
 "./assets/ShopDrawingsDialog-DycGLG4u.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Jb5frL2w.js",
 "./assets/ShortcutSheet-B1_VsEJl.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DSgFU84h.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-aXTnHrAz.js",
 "./assets/TallDoorsDialog-CUNPvovD.js",
 "./assets/WallEditor-iDru3gPF.js",
 "./assets/WallElevation-Kmm2symI.js",
 "./assets/WeekView-CPtsK3RR.js",
 "./assets/WhatYouMake-CSmlFZ06.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cazof1t_.js",
 "./assets/backupRun-CeAWx0gZ.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BdN-Yv22.js",
 "./assets/change-order-BQMwNec5.js",
 "./assets/changelog-CG98FZuk.js",
 "./assets/cnc-D8QivIp2.js",
 "./assets/commands-DGsZHBOR.js",
 "./assets/commands-DgOJsQOG.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-fStHml3J.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-D1ibVlub.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DuLGbp3M.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-B3ciqz4O.js",
 "./assets/index-BB0nt2Bg.js",
 "./assets/index-BiMMifYP.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-dpOFLKKV.js",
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
 "./assets/node.browser-BdaOcJHb.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-ARCu0K9J.js",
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
 "./assets/plugins-BQ7VbW4P.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CQlno2FJ.js",
 "./assets/price-book-CElCk78W.js",
 "./assets/priceBookStore-O9nya0Ur.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BfBAiFtA.js",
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
 "./assets/sketchExport-CAGoqwUg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CozqwhnT.js",
 "./assets/syncRun-CWsQ_Dwf.js",
 "./assets/syncStatus-fzofNYR1.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D-ILtGLV.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DXz5ZJpJ.js",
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
