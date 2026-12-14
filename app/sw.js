// CabinetCAD 0.7.202: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.202-ef9610e2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BwVXsgSu.js",
 "./assets/AccessoryPicker-CovfomVx.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-ygpb_CD2.js",
 "./assets/ArrangeTools-DGB3uonv.js",
 "./assets/AssistantPanel-NbEt4xCr.js",
 "./assets/BackupPlace-B8_N_DaG.js",
 "./assets/BallparkDialog-D2KEvcw7.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-46_qd28j.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DZ2EaEE1.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DUWls1g-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-AnpOJ-wa.js",
 "./assets/CabinetDrawing-ClO7j6Kb.js",
 "./assets/CabinetParts-CbyZc6dz.js",
 "./assets/CadImport-PfxNH170.js",
 "./assets/CarveDialog-BLT1bNUo.js",
 "./assets/CheatSheet-CSUQ1Abf.js",
 "./assets/CncPanel-BVuRx4aa.js",
 "./assets/CncQuoteDialog-DJsLHqXM.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BtIjEC73.js",
 "./assets/CommandBox-CUcwogRm.js",
 "./assets/CommunityPanel-CIG2RHQI.js",
 "./assets/CutListView-uJ5r7UZ9.js",
 "./assets/CutViewer-BROG10Ij.js",
 "./assets/DrawerBoxPage-CAfm0G7g.js",
 "./assets/DrawingSet-D1PsvVZd.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cf6sxYRi.js",
 "./assets/FeatureMenu-zcSLovbA.js",
 "./assets/FitDialog-uozeWsQT.js",
 "./assets/FixtureCard-DTM9JKeJ.js",
 "./assets/FridgePanelDialog-CrM7s_SF.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DhJt22VZ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DEPMdaDh.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BgRO0Nri.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BdamGuT1.js",
 "./assets/JobDetailsBox-BnTCaepc.js",
 "./assets/LabelSheets-fjajSvNw.js",
 "./assets/MachineSetup-zc7ZvONz.js",
 "./assets/MatchOverlay-pTZS-OCB.js",
 "./assets/MaterialSwap-DgickfqH.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-ZqqA_mNm.js",
 "./assets/Model3D-CId3yKpU.js",
 "./assets/MoneyViews-BpeEK-kb.js",
 "./assets/NotComplete-wRHExXin.js",
 "./assets/OrdersView-CPeObNh7.js",
 "./assets/PartPicture-BZi6B6aW.js",
 "./assets/PatternDialog-MITcT-qm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CdTq3WHB.js",
 "./assets/PurchasePanel-hbS22fFO.js",
 "./assets/QuoteDialog-BlbtvuSx.js",
 "./assets/ReportDialog-COI_TTbr.js",
 "./assets/RevisionsPanel-BQOaE63J.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-RnKCRuyb.js",
 "./assets/RoomPanel-C0mTnq0H.js",
 "./assets/RoomPlan-DaXpZwv1.js",
 "./assets/RunSheets-C_YLURLJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CIu9Z_Yq.js",
 "./assets/SetUpCnc-L4SporZs.js",
 "./assets/ShapeCard-DUJQiZqo.js",
 "./assets/ShapeMark-bOYMIyxI.js",
 "./assets/ShopDrawingsDialog-ClJolXbq.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DYnyhRKt.js",
 "./assets/ShortcutSheet-Br-amAr0.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-TCQWKf_k.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C3AuzEJt.js",
 "./assets/TallDoorsDialog-DP57vuYW.js",
 "./assets/WallEditor-DDuuSP9T.js",
 "./assets/WallElevation-obCCM82R.js",
 "./assets/WeekView-Bw3B-D31.js",
 "./assets/WhatYouMake-TDXVJi3M.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Dy3vFbvp.js",
 "./assets/backupRun-Brxucj5_.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DqRlqA8c.js",
 "./assets/change-order-n9vis6cc.js",
 "./assets/changelog-zbOebhjO.js",
 "./assets/cnc-LJsPmMPq.js",
 "./assets/commands-Bv-Yb5vp.js",
 "./assets/commands-DGsZHBOR.js",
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
 "./assets/drawnStockNow-XVb379qM.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C9QEjdtb.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CZFhQhjk.js",
 "./assets/index-DKRSz5bs.css",
 "./assets/index-hNcU_AhL.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-b7EKk-3q.js",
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
 "./assets/node.browser-BPPX-kHY.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DLsmZJvL.js",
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
 "./assets/plugins-DQCiaAqA.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dt05Wp3H.js",
 "./assets/price-book-CtH0b9Om.js",
 "./assets/priceBookStore-Dptp33OP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DpBHTlDi.js",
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
 "./assets/sketchExport-BxozZKwo.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DihOXqrV.js",
 "./assets/syncRun-DHrxGi4R.js",
 "./assets/syncStatus-D0xHK6AY.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-SzCK_bCd.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DkM-IiN5.js",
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
