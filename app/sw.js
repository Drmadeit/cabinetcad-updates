// CabinetCAD 0.7.233: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.233-356ae9c6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BkAC5AV7.js",
 "./assets/AccessoryPicker-B5_sbNGV.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DgJZlxI4.js",
 "./assets/ArrangeTools-ByxTvVg_.js",
 "./assets/AssistantPanel-EcSmrRn8.js",
 "./assets/BackupPlace-rBv_Ra0Q.js",
 "./assets/BallparkDialog-JrpbpRLk.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BNBzDZRe.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BUAZl84z.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-fRIi8x3u.js",
 "./assets/BuiltInDialog-BnrquyJF.js",
 "./assets/CabinetDrawing-C0NRWC1A.js",
 "./assets/CabinetParts-vs7A5sp_.js",
 "./assets/CadImport-DeG8WAdY.js",
 "./assets/CarveDialog-DVutZkcG.js",
 "./assets/CheatSheet-CAoO_CIz.js",
 "./assets/CncPanel-BkvEqmRg.js",
 "./assets/CncQuoteDialog-DO000EL2.js",
 "./assets/CncZonePage-8yWAxybf.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-COyze9o6.js",
 "./assets/CommunityPanel-BtD78rSc.js",
 "./assets/CutListView-DnGJtNE_.js",
 "./assets/CutViewer-CJyu2lbr.js",
 "./assets/DrawerBoxPage-B12Nh64y.js",
 "./assets/DrawingSet-0DzLGgGh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-invgrRn_.js",
 "./assets/FeatureMenu-DpOLvNwj.js",
 "./assets/FitDialog-BFr6AsKm.js",
 "./assets/FixtureCard-C_3lrGWo.js",
 "./assets/FridgePanelDialog-LckMoGtJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-wBPSgHau.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DxqU2yZc.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket--vOM7njX.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-B0shU01n.js",
 "./assets/JobDetailsBox-DLiptKNQ.js",
 "./assets/LabelSheets-BXA_kvr2.js",
 "./assets/MachineSetup-CrRX_xKt.js",
 "./assets/MatchOverlay-BiaojjCc.js",
 "./assets/MaterialSwap-Cwl_t9Lk.js",
 "./assets/MeasureRoom-MyOzJhz7.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CWGn4cYa.js",
 "./assets/MoneyViews-Bub_4dot.js",
 "./assets/NotComplete-Bk7TP5J-.js",
 "./assets/OrdersView-BMZExewt.js",
 "./assets/PartPicture-B-QwQSqN.js",
 "./assets/PatternDialog-zwK7l1bR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DNkIHLpF.js",
 "./assets/PurchasePanel-DcEzibCR.js",
 "./assets/QuoteDialog-W-xXFQbF.js",
 "./assets/ReportDialog-B0TE3GMV.js",
 "./assets/RevisionsPanel-C7aVsGM1.js",
 "./assets/Room3D-B55021p_.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Dy4gvZq3.js",
 "./assets/RoomPlan-CDXlOoQJ.js",
 "./assets/RunSheets-BCKGMeZJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ylKdfT2m.js",
 "./assets/SetUpCnc-_rneBEf0.js",
 "./assets/ShapeCard-BRYKSvY-.js",
 "./assets/ShapeMark-jIuF5T4G.js",
 "./assets/ShopDrawingsDialog-gUw8nrYY.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-fAniEaqg.js",
 "./assets/ShortcutSheet-B1u2TI2U.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-HBHVCrml.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-PRof6KmM.js",
 "./assets/TallDoorsDialog-BUfm_oMg.js",
 "./assets/WallEditor-7hjpqaJ3.js",
 "./assets/WallElevation-Dq4Xd9KG.js",
 "./assets/WeekView-C0j0NG29.js",
 "./assets/WhatYouMake-fGtWeeKR.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BDnXO-G_.js",
 "./assets/backupRun-CnU86aVE.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DgK0ZZFb.js",
 "./assets/change-order-CPOseE68.js",
 "./assets/changelog-D4r0dTTq.js",
 "./assets/cnc-G2Epu_zP.js",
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
 "./assets/drawnStockNow-F2XmM-SM.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-5e3ewSxr.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CavNoX10.js",
 "./assets/index-D5EZeMVd.css",
 "./assets/index-DC8RCkjr.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-jX6qSxcJ.js",
 "./assets/outlinesOut-CZo_GZ59.js",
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
 "./assets/plugins-BylW5_nd.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BmXQY87f.js",
 "./assets/price-book-BPj4UjSr.js",
 "./assets/priceBookStore-B_F_ubA-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DlFbWCIZ.js",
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
 "./assets/sketchExport-4k41GZcY.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DhfTOh3N.js",
 "./assets/syncRun-B251u3zw.js",
 "./assets/syncStatus-D42UF9Fz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BQNKWcXs.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B7vbTjJp.js",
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
