// CabinetCAD 0.7.234: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.234-16f65075";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BNcQq2eV.js",
 "./assets/AccessoryPicker-Coxw9WFS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C0GKhYrZ.js",
 "./assets/ArrangeTools-Ca-nQfyY.js",
 "./assets/AssistantPanel-B6B5ApMU.js",
 "./assets/BackupPlace-adyKeDfY.js",
 "./assets/BallparkDialog-wJGOwXt9.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BuA-Vzpj.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DPX3SxgJ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C4IsJl3l.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DuSJW-Co.js",
 "./assets/CabinetDrawing-BSfRO-7-.js",
 "./assets/CabinetParts-QIJCnPuO.js",
 "./assets/CadImport-wB7gnW5v.js",
 "./assets/CarveDialog-eFkdu04a.js",
 "./assets/CheatSheet-DvY0JnGj.js",
 "./assets/CncPanel-BZCAWwIa.js",
 "./assets/CncQuoteDialog-fQBKVRsM.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BY09FRHz.js",
 "./assets/CommandBox-CdzVbp1R.js",
 "./assets/CommunityPanel-D8-nnegy.js",
 "./assets/CutListView-L8Gp_hxd.js",
 "./assets/CutViewer-BnReZANW.js",
 "./assets/DrawerBoxPage-CXZpMeAt.js",
 "./assets/DrawingSet-kBA4jr6S.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DK4rp0xr.js",
 "./assets/FeatureMenu-Cp2914-G.js",
 "./assets/FitDialog-BB4OZPDk.js",
 "./assets/FixtureCard-C7RpZS2O.js",
 "./assets/FridgePanelDialog-YJXlNPHb.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CoF3UyV2.js",
 "./assets/HoodPage-CFYG2ACp.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CGr8krVy.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-S1wGTHNI.js",
 "./assets/JobDetailsBox-3nm4ExR-.js",
 "./assets/LabelSheets-D4950FAk.js",
 "./assets/MachineSetup-B0LU-jvO.js",
 "./assets/MatchOverlay-BpUDgZVY.js",
 "./assets/MaterialSwap-CQcTFDeS.js",
 "./assets/MeasureRoom-HWJ38ST7.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C3z06E7n.js",
 "./assets/MoneyViews-DzvTGtyn.js",
 "./assets/NotComplete-BH_ASgWB.js",
 "./assets/OrdersView-DMuv7zqe.js",
 "./assets/PartPicture-D3s8tUrh.js",
 "./assets/PatternDialog-QJHAR1Kk.js",
 "./assets/Photos-B1281HaV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DjrRUh1L.js",
 "./assets/QuoteDialog-PCMZw74f.js",
 "./assets/ReportDialog-BvMyGfO6.js",
 "./assets/RevisionsPanel-BkwlCyMb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CKy8Scmi.js",
 "./assets/RoomPanel-CK-I_9iH.js",
 "./assets/RoomPlan-CdvAmALZ.js",
 "./assets/RunSheets-DlqNYThe.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-6LdsXh13.js",
 "./assets/SetUpCnc-Kiig-KHK.js",
 "./assets/ShapeCard-DWbeq_aK.js",
 "./assets/ShapeMark-DFoGj9vc.js",
 "./assets/ShopDrawingsDialog-DsbaBJXO.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cokd37gf.js",
 "./assets/ShortcutSheet-BUPFAyE2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cf4Vep9k.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DehsJBm-.js",
 "./assets/TallDoorsDialog-DJnPHPVa.js",
 "./assets/WallEditor-U_cb9vk8.js",
 "./assets/WallElevation-CIgPYnhJ.js",
 "./assets/WeekView-YXp8AFyH.js",
 "./assets/WhatYouMake-CZUZflvT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DzRzZbLu.js",
 "./assets/backupRun-X9xekAmP.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BC7zfNLr.js",
 "./assets/change-order-vnV5SL44.js",
 "./assets/changelog-h7f3Mhny.js",
 "./assets/cnc-Cw6Q9Th9.js",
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
 "./assets/drawnStockNow-D3a0IkV1.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B6LNmPOA.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-X9wmYprf.js",
 "./assets/index-CH2nANeW.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-oipu7jr-.js",
 "./assets/outlinesOut-BwZsnadZ.js",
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
 "./assets/plugins-Bd-BUUM1.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-K-RiuaMb.js",
 "./assets/price-book-DoPcYhdv.js",
 "./assets/priceBookStore-Ch-l96lF.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DZHiKuuA.js",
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
 "./assets/sketchExport-Bq8ZrK0P.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cfy9IeLS.js",
 "./assets/syncRun-D_ojNHuQ.js",
 "./assets/syncStatus-CA62Y2l-.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CLTy9FpH.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DW6Kl2DO.js",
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
