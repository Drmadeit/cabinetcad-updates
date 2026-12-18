// CabinetCAD 0.7.259: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.259-c87e70a1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CS7bK2XU.js",
 "./assets/AccessoryPicker-DGjGdkGP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bhqu9126.js",
 "./assets/ArrangeTools-BZpozAlB.js",
 "./assets/AssistantPanel-IM4FKDkc.js",
 "./assets/BackupPlace-CuvRNfnA.js",
 "./assets/BallparkDialog-Dugfa286.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D9qixypl.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CB6_tugD.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BTqSL96c.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C0Ojew9H.js",
 "./assets/CabinetDrawing-D8C6dDze.js",
 "./assets/CabinetParts-C7yGy2Z4.js",
 "./assets/CadImport-CXYlzd4P.js",
 "./assets/CarveDialog-Dy7Al2XJ.js",
 "./assets/CheatSheet-Cwf5fyzM.js",
 "./assets/CncPanel-BPCjHZal.js",
 "./assets/CncQuoteDialog-BK3PIpK8.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cogh1Gos.js",
 "./assets/CommandBox-Ct8h8G8G.js",
 "./assets/CommunityPanel-DyQC8i6m.js",
 "./assets/CutListView-C_xfVkWM.js",
 "./assets/CutViewer-DLWL_lcg.js",
 "./assets/DrawerBoxPage-Rgq6H_6e.js",
 "./assets/DrawingSet-Dj0QmEt5.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C2CKoFG5.js",
 "./assets/FeatureMenu-BsSUhU5A.js",
 "./assets/FitDialog-BZ5r5MlE.js",
 "./assets/FixtureCard-BUni8H5u.js",
 "./assets/FridgePanelDialog-z2qvOtXU.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cs_Y6C5I.js",
 "./assets/HoodPage-BcvvvUUu.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C4JqcU03.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-B4kwkBgo.js",
 "./assets/JobDetailsBox-DIcnvkTa.js",
 "./assets/LabelSheets-CiEK49im.js",
 "./assets/MachineSetup-yu9pqvCx.js",
 "./assets/MatchOverlay-DhgRgm2C.js",
 "./assets/MaterialSwap-C4-5JiTI.js",
 "./assets/MeasureRoom-BNbOWDLj.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-yK0k6C3t.js",
 "./assets/MoneyViews-fZXnGQnc.js",
 "./assets/NotComplete-DzM9Qz1R.js",
 "./assets/OrdersView-DuQC0jU4.js",
 "./assets/PartPicture-B-7s818J.js",
 "./assets/PatternDialog-BoqPEfdN.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CUNm0C7C.js",
 "./assets/PurchasePanel-CWWwKFNy.js",
 "./assets/QuoteDialog-Cer0hnnO.js",
 "./assets/ReportDialog-ChNnfuCq.js",
 "./assets/RevisionsPanel-BJ6ctoqd.js",
 "./assets/Room3D-B1sr0wQO.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-D26J3ge1.js",
 "./assets/RoomPlan-B8goTRFy.js",
 "./assets/RunSheets-DMyA9-f8.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C5RlRciv.js",
 "./assets/SetUpCnc-Df4VrVzL.js",
 "./assets/ShapeCard-CSLOhx8K.js",
 "./assets/ShapeMark-KH2MN03H.js",
 "./assets/ShopDrawingsDialog-BUOzcies.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BqZdUEMm.js",
 "./assets/ShortcutSheet-nHXEWg85.js",
 "./assets/SignOffDialog-B7hrnBpy.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DUrjtXnf.js",
 "./assets/TallDoorsDialog-CHd15wA4.js",
 "./assets/WallEditor-uWNaErVO.js",
 "./assets/WallElevation-BBOGJOUV.js",
 "./assets/WeekView-nAnluyAt.js",
 "./assets/WhatYouMake-PUKV9K92.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BJSOoOKb.js",
 "./assets/backupRun-BjW7RgRn.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DKma_zmy.js",
 "./assets/change-order-W9DibX3Q.js",
 "./assets/changelog-tbCa05eo.js",
 "./assets/cnc-DbNtiGfy.js",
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
 "./assets/drawnStockNow-D1Uoaq1Q.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CsTlhiFc.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DPJ0uDjY.js",
 "./assets/index-B4wOe_IF.js",
 "./assets/index-CP_h3-xh.css",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-vUw2PRok.js",
 "./assets/outlinesOut-BBGaLRTX.js",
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
 "./assets/plugins-DflWG_E2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-Bak1PJRB.js",
 "./assets/price-pjjP7C1K.js",
 "./assets/priceBookStore-C_nLrpjP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-_bi9WvrA.js",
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
 "./assets/sketchExport-CCyai6_i.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B-Ndcpnm.js",
 "./assets/syncRun-Dl197TNl.js",
 "./assets/syncStatus-CikR5ZGu.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Ckaa9QYb.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CLPPeDZt.js",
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
