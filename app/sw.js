// CabinetCAD 0.7.49: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.49-dbdb7dc1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CqAumyHo.js",
 "./assets/AccessoryPicker-BBZP2cM_.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CAVo359D.js",
 "./assets/ArrangeTools-2zLHvdks.js",
 "./assets/AssistantPanel-BEr5zJoh.js",
 "./assets/BackupPlace-BWZoBGlR.js",
 "./assets/BallparkDialog-C-SK4KlU.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Da-m02Dv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-UkwVqaxt.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CCwM0TZ4.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DN6Bty1G.js",
 "./assets/CabinetDrawing-LWCu6jy4.js",
 "./assets/CabinetParts-BbC0ckeo.js",
 "./assets/CadImport-Cpr27s-9.js",
 "./assets/CarveDialog-DG6RL5Eb.js",
 "./assets/CheatSheet-8PErS4KJ.js",
 "./assets/CncPanel-Br16dm_l.js",
 "./assets/CncQuoteDialog-Djbvs4XB.js",
 "./assets/CommandBox-BKoSz0ww.js",
 "./assets/CommunityPanel-C-fyXVH9.js",
 "./assets/CutListView-DNF-JAiU.js",
 "./assets/CutViewer-B-9Okr6W.js",
 "./assets/DrawerBoxPage-BFLpbG97.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-Dq7TGjzL.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bx5Nluvs.js",
 "./assets/FeatureMenu-DisviGJd.js",
 "./assets/FitDialog-DWYG8Kom.js",
 "./assets/FixtureCard-DKpltaQj.js",
 "./assets/FridgePanelDialog-DfbWLuEH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-B_HnV9cF.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-O2RR14MH.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-IYfhKeNu.js",
 "./assets/InteriorEditor-COa6n9YT.js",
 "./assets/JobDetailsBox-CAUk8deq.js",
 "./assets/LabelSheets-D7zKdTa_.js",
 "./assets/MachineSetup-Coti0bSX.js",
 "./assets/MatchOverlay-ekHHmtcf.js",
 "./assets/MaterialSwap-DUWWH1vd.js",
 "./assets/MeasureRoom-DdZ_udDm.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B9AGvCbA.js",
 "./assets/MoneyViews-gVsK4xv7.js",
 "./assets/NotComplete-vqQWxvrq.js",
 "./assets/OrdersView-D0tIS_SU.js",
 "./assets/PartPicture-CnfX-PjO.js",
 "./assets/PatternDialog-Ck2QBwky.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DIEb_vrd.js",
 "./assets/PurchasePanel-BQ6QyW3l.js",
 "./assets/QuoteDialog-BQzq4uST.js",
 "./assets/ReportDialog-iSj9I3bS.js",
 "./assets/RevisionsPanel--H5BFGGa.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DOq-t_Kb.js",
 "./assets/RoomPanel-CJ_JxXia.js",
 "./assets/RoomPlan-DUccAT76.js",
 "./assets/RunSheets-BVujF2bg.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-bOMGm8s4.js",
 "./assets/SetUpCnc-DthUL1Hh.js",
 "./assets/ShapeCard-Cu9rW-81.js",
 "./assets/ShapeMark-Borp5Uh8.js",
 "./assets/ShopDrawingsDialog-B9ozt0mC.js",
 "./assets/ShopFloor-CDEX84Dx.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BB-wvMsj.js",
 "./assets/SignOffDialog-BKRMofr-.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CRyJkCD6.js",
 "./assets/TallDoorsDialog-Cg4VDjWj.js",
 "./assets/WallEditor-C7aLmgKP.js",
 "./assets/WallElevation-CWNUlWB5.js",
 "./assets/WeekView-DNsbbHWB.js",
 "./assets/WhatYouMake-BPhZLNsy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DQTLVGxi.js",
 "./assets/backupRun-B2GO1SF6.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-IUcr41Li.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CIcPLfAB.js",
 "./assets/change-order-gG3Me2nh.js",
 "./assets/changelog-BnQi9DdT.js",
 "./assets/cnc-CkWF7lpW.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Bvx9PnEY.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BlWOxDMi.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-B3lOd2LR.js",
 "./assets/index-BrQjSSSH.css",
 "./assets/index-DgVW2AFQ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CCvLKhUP.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Coa4aLwU.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CVfcGEz8.js",
 "./assets/outlinesOut-BUKZmkn2.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-Co37ZtPu.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B07hSNUM.js",
 "./assets/price-book-CvXKFT65.js",
 "./assets/priceBookStore-qXeyHgP9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bsi2cQUd.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DUX4d7_0.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DYQueJnz.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DGIFDr9m.js",
 "./assets/syncRun-BvPMvtbm.js",
 "./assets/syncStatus-mC2Q-BqK.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B8x0FHlx.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-tPgY68yR.js",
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
