// CabinetCAD 0.7.263: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.263-5f16a50f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BMzs55Ys.js",
 "./assets/AccessoryPicker-DRT0Z5j5.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C2zw1fpm.js",
 "./assets/ArrangeTools-B01pybX0.js",
 "./assets/AssistantPanel-pbnTHeve.js",
 "./assets/BackupPlace-Cq3e24ca.js",
 "./assets/BallparkDialog-BjiNFS6m.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DPkYjXoR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cbvt-TR6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CruDk8W5.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-2t9eRcEL.js",
 "./assets/CabinetDrawing-Cmf96lyJ.js",
 "./assets/CabinetParts-NqbVfqeJ.js",
 "./assets/CadImport-C13VsMCd.js",
 "./assets/CarveDialog-DgHpCxuS.js",
 "./assets/CheatSheet-D6xOoHvN.js",
 "./assets/CncPanel-rooTvuMG.js",
 "./assets/CncQuoteDialog-CyBSv-sH.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CyyguLne.js",
 "./assets/CommandBox-C5EPdrY6.js",
 "./assets/CommunityPanel-Cdd0fGjh.js",
 "./assets/CutListView-Bso6SGeh.js",
 "./assets/CutViewer-C92oxnb4.js",
 "./assets/DrawerBoxPage-CjHOBiaL.js",
 "./assets/DrawingSet-BYm48rDi.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-dQbKmWBq.js",
 "./assets/FeatureMenu-Cs8JsUB5.js",
 "./assets/FitDialog-DnC_6Vq-.js",
 "./assets/FixtureCard-BH32sUCN.js",
 "./assets/FridgePanelDialog-Clf4dsNa.js",
 "./assets/HardwarePicker-BPemSvpJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-C5i6dvIY.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DItb7oD7.js",
 "./assets/InteriorEditor-6AvP1zjx.js",
 "./assets/JobDetailsBox-Bghn1YDO.js",
 "./assets/LabelSheets-CIxebClR.js",
 "./assets/MachineSetup-xdrDgNmG.js",
 "./assets/MatchOverlay-CWDoHgQ5.js",
 "./assets/MaterialSwap-D-Go0MJq.js",
 "./assets/MeasureRoom-CZ_sO3lt.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CNwMmDNo.js",
 "./assets/MoneyViews-CtAzH5-l.js",
 "./assets/NotComplete-XN0Ufc4f.js",
 "./assets/OrdersView-CnjFmx0z.js",
 "./assets/PartPicture-BTkcu1lo.js",
 "./assets/PatternDialog-C9LPlg0F.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-E2Ogtw4I.js",
 "./assets/PurchasePanel-IBy9I7zH.js",
 "./assets/QuoteDialog-ItlEMh0S.js",
 "./assets/ReportDialog-TGKY9tbC.js",
 "./assets/RevisionsPanel-CDMIIFIK.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CxSLGjgD.js",
 "./assets/RoomPanel-BDjdJJmq.js",
 "./assets/RoomPlan-ssvPUIn8.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-yMny8IhK.js",
 "./assets/SawPlanView-BCI5r0US.js",
 "./assets/SetUpCnc-nzX2UUBP.js",
 "./assets/ShapeCard-BdRvcYVe.js",
 "./assets/ShapeMark-BS0zN5-B.js",
 "./assets/ShopDrawingsDialog-ShxK_F3d.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CRWKbF4l.js",
 "./assets/ShortcutSheet-vyddgXh4.js",
 "./assets/SignOffDialog-9pIVPzQT.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DdS4F9uy.js",
 "./assets/TallDoorsDialog-CMicoCfi.js",
 "./assets/WallEditor-BgPLHa_M.js",
 "./assets/WallElevation-BCCH0pgh.js",
 "./assets/WeekView-Ti2s_o4w.js",
 "./assets/WhatYouMake-BcPp06zy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-xPIRp169.js",
 "./assets/backupRun-BrjrXpuC.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Cogy9E5V.js",
 "./assets/change-order-Cbk9qwGy.js",
 "./assets/changelog-BYBQ8hWM.js",
 "./assets/cnc-Dd_AsLVv.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BcpASBIc.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C9eRmZuM.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BAx8Xpl7.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-CY4J68RL.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-C9oGKVvh.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DaCmFpuP.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CzTVLHmv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CrO5BGGz.js",
 "./assets/price-book-C91qR3sD.js",
 "./assets/priceBookStore-DhNBt9MG.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BX_PJUkD.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-DL1Zke-2.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CTJreEl9.js",
 "./assets/syncRun-BtXnotPx.js",
 "./assets/syncStatus-DDRGmR3q.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DGr6GdpL.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CSzCqRHt.js",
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
