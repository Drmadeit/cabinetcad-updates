// CabinetCAD 0.7.213: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.213-5bdd089c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CM4qeTPw.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-q3P_dEAO.js",
 "./assets/AccountPlace-B8Dz4UQQ.js",
 "./assets/ArrangeTools-GS6s1WA-.js",
 "./assets/AssistantPanel-FSEgWgc9.js",
 "./assets/BackupPlace-BVHa0_NM.js",
 "./assets/BallparkDialog-C5k8GSTW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CXYAbv_f.js",
 "./assets/BuildSheets--fyadB-f.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-a9zbC9Xn.js",
 "./assets/BuiltInDialog-D5zZj1i0.js",
 "./assets/CabinetDrawing-CYJH_5yf.js",
 "./assets/CabinetParts-Don_I-D9.js",
 "./assets/CadImport-GI6Z81HS.js",
 "./assets/CarveDialog-CUzwOe6n.js",
 "./assets/CheatSheet-7NWjDNKW.js",
 "./assets/CncPanel-EB5rwBaF.js",
 "./assets/CncQuoteDialog-DZ71acmx.js",
 "./assets/CncZonePage-4nDrruhj.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-C7SBvNZv.js",
 "./assets/CommunityPanel-DLKIfH66.js",
 "./assets/CutListView-I7ABO-24.js",
 "./assets/CutViewer-DiON62wy.js",
 "./assets/DrawerBoxPage-DbqN56BY.js",
 "./assets/DrawingSet-DGrdNeDL.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BYA0j__v.js",
 "./assets/FeatureMenu-rihgbDab.js",
 "./assets/FitDialog-D8tnNAc7.js",
 "./assets/FixtureCard-C2t6MM0u.js",
 "./assets/FridgePanelDialog-lZvgMb5w.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_IUe75e.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DGnPh4t5.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Ab2mTp3i.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CGObS6Er.js",
 "./assets/JobDetailsBox-D_h2UKCQ.js",
 "./assets/LabelSheets-DfMM5Y9d.js",
 "./assets/MachineSetup-B7ItGZFH.js",
 "./assets/MatchOverlay-BX8pY1Rj.js",
 "./assets/MaterialSwap-BeGZC_yi.js",
 "./assets/MeasureRoom-1Yui5FtU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DXPf3SZ6.js",
 "./assets/MoneyViews-CLDI45cy.js",
 "./assets/NotComplete-Co5ztLlp.js",
 "./assets/OrdersView-pvmHC_2I.js",
 "./assets/PartPicture-CIMD-e_O.js",
 "./assets/PatternDialog-B86vowAM.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CYzapFZN.js",
 "./assets/PurchasePanel-DAoZRiex.js",
 "./assets/QuoteDialog-Bbv7Y4ug.js",
 "./assets/ReportDialog-CT4ms01f.js",
 "./assets/RevisionsPanel-B9PNtJaW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CM-53qzC.js",
 "./assets/RoomPanel-CJN3mI7T.js",
 "./assets/RoomPlan-B_IO-IIv.js",
 "./assets/RunSheets-PGvMd5aV.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DHkETdyZ.js",
 "./assets/SetUpCnc-BCCiNKW3.js",
 "./assets/ShapeCard-DHCGYFeD.js",
 "./assets/ShapeMark-CCXYdFY2.js",
 "./assets/ShopDrawingsDialog-B-KHh8wP.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DWTmdMqT.js",
 "./assets/ShortcutSheet-D8cva1x9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DW406IEm.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-_qMIM1J9.js",
 "./assets/TallDoorsDialog-Bbspgnmo.js",
 "./assets/WallEditor-C5luOgTG.js",
 "./assets/WallElevation-Dbdx-VhA.js",
 "./assets/WeekView-o0f4C1sn.js",
 "./assets/WhatYouMake-Dww4Qlm-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CbXk1EhJ.js",
 "./assets/backupRun-BsowHNos.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D9Weh-XL.js",
 "./assets/change-order-Kt7n_F5d.js",
 "./assets/changelog-DvdYk0rX.js",
 "./assets/cnc-DkDjpNqs.js",
 "./assets/commands-C1TN3B3R.js",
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
 "./assets/drawnStockNow-D3pgrK-D.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dekht_hB.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Dt8YJ-Da.js",
 "./assets/index-3eX7E20u.js",
 "./assets/index-DVf13G84.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CoX58f9y.js",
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
 "./assets/node.browser-BBWU8ntG.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DfClcXtA.js",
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
 "./assets/plugins-B2p9bg-O.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-6wmkEgdI.js",
 "./assets/price-book-4comZuD_.js",
 "./assets/priceBookStore-Bk1qDI6H.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-WA0uyC2i.js",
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
 "./assets/sketchExport-B73GDOUI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bpnl6B72.js",
 "./assets/syncRun-CHzjBFWV.js",
 "./assets/syncStatus-D5E0VK32.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BbUEeu5_.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-KEqkkQlH.js",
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
