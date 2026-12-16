// CabinetCAD 0.7.222: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.222-6adeb0f7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-NISj-Zmj.js",
 "./assets/AccessoryPicker-BjbPkQ1l.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DJtUft8M.js",
 "./assets/ArrangeTools-COUd_uix.js",
 "./assets/AssistantPanel-CmR4QbTu.js",
 "./assets/BackupPlace-iwekqpnl.js",
 "./assets/BallparkDialog-BYZu-hE1.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B51KDkMz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CTlNU_Hv.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-do2GpHQl.js",
 "./assets/BuiltInDialog-BrTlM-OA.js",
 "./assets/CabinetDrawing-J5JrLLSA.js",
 "./assets/CabinetParts-DvtZdQ8d.js",
 "./assets/CadImport-BRm4jeHA.js",
 "./assets/CarveDialog-ccPYq5rO.js",
 "./assets/CheatSheet-B9HMA33H.js",
 "./assets/CncPanel-CYrZImQw.js",
 "./assets/CncQuoteDialog-8KoL3z9_.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-kXlvkN5E.js",
 "./assets/CommandBox-CZtpqsqV.js",
 "./assets/CommunityPanel-B2oNkphf.js",
 "./assets/CutListView-Bs3p0fbc.js",
 "./assets/CutViewer-B0mRVrEi.js",
 "./assets/DrawerBoxPage-QtZRbX79.js",
 "./assets/DrawingSet-CdwA-dyt.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CVkiwj83.js",
 "./assets/FeatureMenu-CLDzv5jq.js",
 "./assets/FitDialog-Dax7N83m.js",
 "./assets/FixtureCard-DqROlJMu.js",
 "./assets/FridgePanelDialog-Da731lTc.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DCAozMRx.js",
 "./assets/HoodPage-CVYjBeba.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DW8ybCvL.js",
 "./assets/InteriorEditor-ByPEOGIt.js",
 "./assets/JobDetailsBox-C4g8TV28.js",
 "./assets/LabelSheets-D0y63X-9.js",
 "./assets/MachineSetup-1ddEd8PT.js",
 "./assets/MatchOverlay-DHtPAgV5.js",
 "./assets/MaterialSwap-3edVOZeB.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-pAQ60l_e.js",
 "./assets/Model3D-M1DS1_Fz.js",
 "./assets/MoneyViews-DSJ321T-.js",
 "./assets/NotComplete-C-mXsl9R.js",
 "./assets/OrdersView-BJvDdAXC.js",
 "./assets/PartPicture-BaFpv8Vu.js",
 "./assets/PatternDialog-k78xEVC4.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DYjp5Sux.js",
 "./assets/PurchasePanel-D6Jr85Fo.js",
 "./assets/QuoteDialog-hrncuS1h.js",
 "./assets/ReportDialog-DI7ZaQep.js",
 "./assets/RevisionsPanel-BCKhSNk0.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C38ShKDu.js",
 "./assets/RoomPanel-Cn5qK3pJ.js",
 "./assets/RoomPlan-BfeaNby2.js",
 "./assets/RunSheets-BVbAijMT.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CL4oHDUa.js",
 "./assets/SetUpCnc-B-TRDhE7.js",
 "./assets/ShapeCard-DBaPEp6Q.js",
 "./assets/ShapeMark-aIYXkbvt.js",
 "./assets/ShopDrawingsDialog-DpNn_R_A.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BJuL08ED.js",
 "./assets/ShortcutSheet-CiEUjZIZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DsnSaPg7.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BTJYEQ5A.js",
 "./assets/TallDoorsDialog-BboQvqI6.js",
 "./assets/WallEditor-DqduVlLh.js",
 "./assets/WallElevation-Bue4ozD_.js",
 "./assets/WeekView-CC2X3qyw.js",
 "./assets/WhatYouMake-Dl9nddEF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Bae2CJ7B.js",
 "./assets/backupRun-DphoLiwO.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-NtZJTxns.js",
 "./assets/change-order-B8cmBBPl.js",
 "./assets/changelog-DHksuHnX.js",
 "./assets/cnc-COZz2Yp9.js",
 "./assets/commands-5NSG_oQL.js",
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
 "./assets/drawnStockNow-MTptUBy7.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-BlucY5ag.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dz1VhKaS.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CK2j7imU.js",
 "./assets/index-DbYjqk2n.js",
 "./assets/index-DqWB2rRb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DPAg1TRd.js",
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
 "./assets/node.browser-CSbAjsSo.js",
 "./assets/outlinesOut-DB0RmnuW.js",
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
 "./assets/plugins-BR-QLcJR.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DwEFx_nB.js",
 "./assets/price-book-EVc-SwlQ.js",
 "./assets/priceBookStore-D_Dae01D.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D6ldcDro.js",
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
 "./assets/sketchExport-Cf4MQ5DQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DjEqwXd-.js",
 "./assets/syncRun-XjhrOZPl.js",
 "./assets/syncStatus-C-Sgqtaf.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dx_jHorm.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CkplGP3k.js",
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
