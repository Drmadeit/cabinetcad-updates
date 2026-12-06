// CabinetCAD 0.7.50: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.50-c68dbe7d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BBnj9_DQ.js",
 "./assets/AccessoryPicker-CLdufPBk.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BX3wHr_X.js",
 "./assets/ArrangeTools-C7BLIcUw.js",
 "./assets/AssistantPanel-Jdo6X9nP.js",
 "./assets/BackupPlace-BvfEHEdk.js",
 "./assets/BallparkDialog-BdsY2OCS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B6BPuu0S.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DD46JKen.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BF5a3VgL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-FbO41Wjo.js",
 "./assets/CabinetDrawing-BhigGusW.js",
 "./assets/CabinetParts-CmicPEaX.js",
 "./assets/CadImport-AbycAV6m.js",
 "./assets/CarveDialog-C_tkLkVh.js",
 "./assets/CheatSheet-DtX_No5D.js",
 "./assets/CncPanel-C8bo6Dj2.js",
 "./assets/CncQuoteDialog-BbD9m0Ov.js",
 "./assets/CommandBox-DJ-dRpzO.js",
 "./assets/CommunityPanel-BgKdh7Vq.js",
 "./assets/CutListView--kOjFyab.js",
 "./assets/CutViewer-DEPPAGPS.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DplXCsS1.js",
 "./assets/DrawingSet-CSbgE2XJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CuLx1Wjm.js",
 "./assets/FeatureMenu-pf9AZY9K.js",
 "./assets/FitDialog-DT08Fk7U.js",
 "./assets/FixtureCard-DuVS5315.js",
 "./assets/FridgePanelDialog-CUMOFPIg.js",
 "./assets/HardwarePicker-0qgSGXdU.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DEtEh5At.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-CFVGZJgL.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-1lI3rz3Z.js",
 "./assets/JobDetailsBox-Dh0uhXO6.js",
 "./assets/LabelSheets-CkUfk73v.js",
 "./assets/MachineSetup-bHWValBz.js",
 "./assets/MatchOverlay-CZGXgizx.js",
 "./assets/MaterialSwap-DzbPbDp3.js",
 "./assets/MeasureRoom-CQlNQR34.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DxeE_3dL.js",
 "./assets/MoneyViews-jQrUvCLJ.js",
 "./assets/NotComplete-DkuzisiG.js",
 "./assets/OrdersView-gLrAkdk9.js",
 "./assets/PartPicture-Cq4tp0YD.js",
 "./assets/PatternDialog-D2ZUlfSH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-IkUO1kfJ.js",
 "./assets/PurchasePanel-DSpvEZ_4.js",
 "./assets/QuoteDialog-Cd9MfNln.js",
 "./assets/ReportDialog-CdzL9mk_.js",
 "./assets/RevisionsPanel-BVuozDTs.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DPuzvxlA.js",
 "./assets/RoomPanel-DhDFq6OA.js",
 "./assets/RoomPlan-DD69GqI_.js",
 "./assets/RunSheets-C-GVmZ_q.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-qRLA5y7s.js",
 "./assets/SetUpCnc-CWQqNHvz.js",
 "./assets/ShapeCard-CeWc-Nkb.js",
 "./assets/ShapeMark-C4esCB-m.js",
 "./assets/ShopDrawingsDialog-C3uY3U6Q.js",
 "./assets/ShopFloor-Bk3HuQ_Q.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DIDDdR0m.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cw1tQc_8.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-4LlDpNUZ.js",
 "./assets/TallDoorsDialog-Gev7gzLv.js",
 "./assets/WallEditor-qx9kwJCP.js",
 "./assets/WallElevation-TrxfDuke.js",
 "./assets/WeekView-B6OR-pQY.js",
 "./assets/WhatYouMake-DOKSSBwk.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-B0l1xS8u.js",
 "./assets/backupRun-BmQb6Aj4.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-D7oeSQuE.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Dh7QGsbL.js",
 "./assets/change-order-CZh40DiT.js",
 "./assets/changelog-ZZ9qLg15.js",
 "./assets/cnc-CSUo0-6M.js",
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
 "./assets/drawnStockNow-Ce3BXfJ2.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DLJxhI7O.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DHx0sH3T.js",
 "./assets/index-BUREH-RK.css",
 "./assets/index-qGyOm0pZ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DlXX7LHq.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-rP7C2pjV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DjXHwiH1.js",
 "./assets/outlinesOut-B-0_5gXE.js",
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
 "./assets/plugins-D45ZwJ8p.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-5ewAZizy.js",
 "./assets/price-vtzjXVNj.js",
 "./assets/priceBookStore-B_11rRjv.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dcb5S0ZZ.js",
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
 "./assets/shopViews-D7OGmFug.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-dsLbM-vO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DLc10nsE.js",
 "./assets/syncRun-CDSUd1gc.js",
 "./assets/syncStatus-H5hlHf-j.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-UuKT6iUc.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-AUjvgcCh.js",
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
