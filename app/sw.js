// CabinetCAD 0.7.229: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.229-53684ed0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DVa-f4Sz.js",
 "./assets/AccessoryPicker-BhpnG8QP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-lUb8hwCK.js",
 "./assets/ArrangeTools-Cx_r1ZwA.js",
 "./assets/AssistantPanel-C0DhI7fG.js",
 "./assets/BackupPlace-z1K49rGE.js",
 "./assets/BallparkDialog-B9y_CzOm.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BVTSdHOi.js",
 "./assets/BuildSheets-5sonCNqA.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CEvPURiG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DOPvMCcU.js",
 "./assets/CabinetDrawing-DtD6bQQe.js",
 "./assets/CabinetParts-35oMRR7I.js",
 "./assets/CadImport-BbBREqe0.js",
 "./assets/CarveDialog-BDPSI4x_.js",
 "./assets/CheatSheet-DnGpRJtb.js",
 "./assets/CncPanel-CEg3-MZw.js",
 "./assets/CncQuoteDialog-QZ1FfSrg.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DO9t2kw4.js",
 "./assets/CommandBox-CUIzdMRo.js",
 "./assets/CommunityPanel-C1kT2B9q.js",
 "./assets/CutListView-3uZmSH0T.js",
 "./assets/CutViewer-CDfT8rVs.js",
 "./assets/DrawerBoxPage-CM3muoOs.js",
 "./assets/DrawingSet-NMEB3LjP.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D6MfHF99.js",
 "./assets/FeatureMenu-fWUMxLox.js",
 "./assets/FitDialog-Cs2GGrK-.js",
 "./assets/FixtureCard-CeooWEAz.js",
 "./assets/FridgePanelDialog-B1Yd_Dj8.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CUJ7QSip.js",
 "./assets/HoodPage-CbPVTWsF.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CKHCiWOZ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DS-y86l0.js",
 "./assets/JobDetailsBox-D5daVuG3.js",
 "./assets/LabelSheets-CzGz_Kg0.js",
 "./assets/MachineSetup-DuBryYNU.js",
 "./assets/MatchOverlay-CCH2cdVX.js",
 "./assets/MaterialSwap-Dy3-iKjs.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-_jpMmrWT.js",
 "./assets/Model3D-BSxlH5fD.js",
 "./assets/MoneyViews-ByLQrju3.js",
 "./assets/NotComplete-By7JHKFQ.js",
 "./assets/OrdersView-D_i3AVnX.js",
 "./assets/PartPicture-DKRFn989.js",
 "./assets/PatternDialog-BKjCUD07.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D2hAroV3.js",
 "./assets/PurchasePanel-D1LJ13_-.js",
 "./assets/QuoteDialog-BduqRd_x.js",
 "./assets/ReportDialog-dQy4jid8.js",
 "./assets/RevisionsPanel-C6bRBXw2.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-wM47SsFA.js",
 "./assets/RoomPanel-OzO_NOPb.js",
 "./assets/RoomPlan-CJ5g4rHE.js",
 "./assets/RunSheets-Dv_amPso.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DuXUnCQC.js",
 "./assets/SetUpCnc-3McUnygn.js",
 "./assets/ShapeCard-BuEQO90c.js",
 "./assets/ShapeMark-Bw6hfIye.js",
 "./assets/ShopDrawingsDialog-DQmw-0J3.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BABFxWJ-.js",
 "./assets/ShortcutSheet-DRK8M7UA.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-XLAN9Hib.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B6G6v6IE.js",
 "./assets/TallDoorsDialog-CImWmOx1.js",
 "./assets/WallEditor-kIeKUV3z.js",
 "./assets/WallElevation-CNSwF2mh.js",
 "./assets/WeekView-BPh_XQsN.js",
 "./assets/WhatYouMake-SVRF1BMD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-M-QHlfrN.js",
 "./assets/backupRun-B3GZKWOu.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-v8JvWKWj.js",
 "./assets/change-order-DcrZoaI8.js",
 "./assets/changelog-CYwKHBX-.js",
 "./assets/cnc-CSIvdKIH.js",
 "./assets/commands-BtoqMctw.js",
 "./assets/commands-DzWhn7v9.js",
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
 "./assets/drawnStockNow-CwIUL8NL.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-QjKSBlJS.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BG2RSje6.js",
 "./assets/index-CvMMOKgd.css",
 "./assets/index-DuVfdoBA.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRInnu4k.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CqCf36ds.js",
 "./assets/outlinesOut-CupbNo9o.js",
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
 "./assets/plugins-B9-cHKqH.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BAWqLS07.js",
 "./assets/price-book-CIQA--mp.js",
 "./assets/priceBookStore-CE_RNQuc.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cpu4lCtn.js",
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
 "./assets/sketchExport-DPBwygA0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CnsdfU50.js",
 "./assets/syncRun-B64Yi3tu.js",
 "./assets/syncStatus-D-MpavYf.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BAKoirBP.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-c7g_fmow.js",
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
