// CabinetCAD 0.7.14: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.14-4cb79a11";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DrwBD1tp.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-xe1xXJi6.js",
 "./assets/AccountPlace-Bs1UYhxw.js",
 "./assets/ArrangeTools-B9rHFe-x.js",
 "./assets/AssistantPanel-2lFKo1oL.js",
 "./assets/BackupPlace-bC44T59f.js",
 "./assets/BallparkDialog-CiE6P_sS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Cz34J4xf.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C-3JcVFD.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-99nbcqQc.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BrlMMFjr.js",
 "./assets/CabinetDrawing-CykwQFsQ.js",
 "./assets/CabinetParts-DiA7pGEh.js",
 "./assets/CadImport-CqzM4Hm-.js",
 "./assets/CarveDialog-lm89g5sX.js",
 "./assets/CheatSheet-CGID8AGd.js",
 "./assets/CncPanel-C_c12GBc.js",
 "./assets/CncQuoteDialog-lKPF5q4v.js",
 "./assets/CommandBox-BCqiV_sN.js",
 "./assets/CommunityPanel-BLEN6QmN.js",
 "./assets/CutListView-Cx1qukhW.js",
 "./assets/CutViewer-Cr5tiTC_.js",
 "./assets/DrawerBoxPage-Bkdgh9Tg.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-Ct6XZGrC.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B5cmAsLT.js",
 "./assets/FeatureMenu-CR5toqP2.js",
 "./assets/FitDialog-BC3S7vAG.js",
 "./assets/FixtureCard-CJ5WS_c6.js",
 "./assets/FridgePanelDialog-Lntj6PIh.js",
 "./assets/HardwarePicker-BS-7gvV8.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CpZEstFP.js",
 "./assets/HoodShapes-BFHregpX.js",
 "./assets/InstallPacket-CAu3Tuf5.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CT6nhTxt.js",
 "./assets/JobDetailsBox-p8QGjRkQ.js",
 "./assets/LabelSheets-lji4iuGP.js",
 "./assets/MachineSetup-DZzZkilR.js",
 "./assets/MatchOverlay-B6ozeLWI.js",
 "./assets/MaterialSwap-30NQ81k9.js",
 "./assets/MeasureRoom-CHGljMaO.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BU2eZjRM.js",
 "./assets/MoneyViews-99_WsfAz.js",
 "./assets/NotComplete-D02kNEXc.js",
 "./assets/OrdersView-Dcq6ChOm.js",
 "./assets/PartPicture-B8wweqKC.js",
 "./assets/PatternDialog-BbEp7oGJ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BtuHX-s2.js",
 "./assets/PurchasePanel-Cu6l21k7.js",
 "./assets/QuoteDialog-BMn7c9jE.js",
 "./assets/ReportDialog-DB51yT1a.js",
 "./assets/RevisionsPanel-hKqDIH8L.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CIMFzf-y.js",
 "./assets/RoomPanel-DNYgces5.js",
 "./assets/RoomPlan-uaYgF_Rx.js",
 "./assets/RunSheets-CuCdDzOD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Ch-8v5CV.js",
 "./assets/SetUpCnc-Bc3dwvXy.js",
 "./assets/ShapeCard-CMIN21cG.js",
 "./assets/ShapeMark-Cdrcr_7t.js",
 "./assets/ShopDrawingsDialog-D78gcA6A.js",
 "./assets/ShopFloor-BJBrarzO.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DPxkV1d_.js",
 "./assets/SignOffDialog-BjLVsnpt.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-LnKb-WLt.js",
 "./assets/TallDoorsDialog-Dry2NZS4.js",
 "./assets/WallEditor-CXo20r8l.js",
 "./assets/WallElevation-W29mO0pg.js",
 "./assets/WeekView-D4JaCa2Q.js",
 "./assets/WhatYouMake-CgNrSIHx.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-C5SuoXh0.js",
 "./assets/backupRun-CCD4B2f5.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BQjuPCKX.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BjvERu7K.js",
 "./assets/change-order-QUbjo-ox.js",
 "./assets/changelog-DgGuDDwF.js",
 "./assets/cnc-BDeU2RXK.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-Bp5b3WxN.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-3NqFoJj8.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BioHLqBu.js",
 "./assets/hood-builder-iUY3MgYC.js",
 "./assets/hoodParts-1AJ87gcy.js",
 "./assets/index-1oKfftKR.css",
 "./assets/index-BKcPil1M.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BCys-J_A.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Do0Yb6ac.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-Bd5VPy9-.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Cj89HZlP.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-8u5eTfpb.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-LBFoKPw_.js",
 "./assets/price-book-Drb2Wtqf.js",
 "./assets/priceBookStore-BKiDpD61.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-HFA81mqD.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Cy_THeA5.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-otTmeX3K.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B8-fESRy.js",
 "./assets/syncRun-DIhZZEKv.js",
 "./assets/syncStatus-BjwjH8rW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CJkMRu-t.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-SRb3uHvK.js",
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
