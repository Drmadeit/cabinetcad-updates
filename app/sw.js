// CabinetCAD 0.7.232: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.232-7e395c88";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-17BJXDzs.js",
 "./assets/AccessoryPicker-DhNOORKj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Z3qgPz0s.js",
 "./assets/ArrangeTools-zpBb3pMa.js",
 "./assets/AssistantPanel-CcAOANWN.js",
 "./assets/BackupPlace-B3IvmajI.js",
 "./assets/BallparkDialog-DFYkmxok.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CO6UnygX.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DcBKj6Jm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CHP12Fi5.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-mbGwHCET.js",
 "./assets/CabinetDrawing-CwVw-Lkp.js",
 "./assets/CabinetParts-BgTrhAgZ.js",
 "./assets/CadImport-DPNQXJx_.js",
 "./assets/CarveDialog-D1i5ley6.js",
 "./assets/CheatSheet-Cln6iMwL.js",
 "./assets/CncPanel-DrxUvuFF.js",
 "./assets/CncQuoteDialog-Bor2wgha.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-LuP4y1O5.js",
 "./assets/CommandBox-Bm_AMUPy.js",
 "./assets/CommunityPanel-CpB1hMGO.js",
 "./assets/CutListView-Bki-NPxA.js",
 "./assets/CutViewer-Cr1v4k0M.js",
 "./assets/DrawerBoxPage-r3tLvM6W.js",
 "./assets/DrawingSet-BhaOuZ0h.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CflhMBSk.js",
 "./assets/FeatureMenu-DwFnb0Ef.js",
 "./assets/FitDialog-BRRqYCEh.js",
 "./assets/FixtureCard-BmuT990a.js",
 "./assets/FridgePanelDialog-XsZNxSys.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DhPEUnl7.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Dt1bPUJO.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BB046PGg.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BrnAUm9d.js",
 "./assets/JobDetailsBox-Dwc44jPg.js",
 "./assets/LabelSheets-BLQ2fhuY.js",
 "./assets/MachineSetup-B_WntfM8.js",
 "./assets/MatchOverlay-C2AOmi8z.js",
 "./assets/MaterialSwap-mex-WpDM.js",
 "./assets/MeasureRoom-CnRE4OxA.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B44IfT8-.js",
 "./assets/MoneyViews-BcfTR0VH.js",
 "./assets/NotComplete-BDVMLVHk.js",
 "./assets/OrdersView-Bkoh7bF7.js",
 "./assets/PartPicture-DHYIAUXq.js",
 "./assets/PatternDialog-D0Iuyo-z.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dw8PEz9d.js",
 "./assets/PurchasePanel-PPVT2SBv.js",
 "./assets/QuoteDialog-Cj6d5WrE.js",
 "./assets/ReportDialog-DYBqUcjj.js",
 "./assets/RevisionsPanel-BkiJLq6U.js",
 "./assets/Room3D-B46iM-a6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BMmhyMFr.js",
 "./assets/RoomPlan-H-ai4b3Y.js",
 "./assets/RunSheets-C8LhMBVp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-NX0pA6EE.js",
 "./assets/SetUpCnc-GTjvjO4i.js",
 "./assets/ShapeCard-Bhh9inBY.js",
 "./assets/ShapeMark-D7sE7C1J.js",
 "./assets/ShopDrawingsDialog-CdkSdW2U.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Tc4qpz1-.js",
 "./assets/ShortcutSheet-aBHwjS5U.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DiEdy49J.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-ClBW6zSt.js",
 "./assets/TallDoorsDialog-Cs1Qe5A8.js",
 "./assets/WallEditor-vna16Jvy.js",
 "./assets/WallElevation-Hz0sO5wZ.js",
 "./assets/WeekView-C6l8SqaO.js",
 "./assets/WhatYouMake-Cz2EN0Bg.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BHgDhw83.js",
 "./assets/backupRun-DYPOFsld.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D3NLpleH.js",
 "./assets/change-order-ExdE5caE.js",
 "./assets/changelog-DbCeb3mx.js",
 "./assets/cnc-BKDEth1y.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/commands-zdg2yGOY.js",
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
 "./assets/drawnStockNow-O_sxpr9D.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-EFcg0xEC.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-D5hQjHMj.js",
 "./assets/index-D5EZeMVd.css",
 "./assets/index-b-Zj34OY.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-8h5-VHly.js",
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
 "./assets/node.browser-4SxPdy5T.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Bxpmjuw3.js",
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
 "./assets/plugins-CGS2uPdF.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DzWttHs3.js",
 "./assets/price-book-RgEd_83p.js",
 "./assets/priceBookStore-BMdcnXVi.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bn_5w2jL.js",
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
 "./assets/sketchExport-CP9IEk3J.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-3EhOgd-0.js",
 "./assets/syncRun-BT9YvWTG.js",
 "./assets/syncStatus-Bp53u4t3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-aXz1nGqH.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BOQl-lsj.js",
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
