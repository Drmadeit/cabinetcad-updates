// CabinetCAD 0.7.36: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.36-fe5c209d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BhdPc5dI.js",
 "./assets/AccessoryPicker-COo3HaFa.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-u8Mz-xIA.js",
 "./assets/ArrangeTools-DjJaKlvJ.js",
 "./assets/AssistantPanel-o-vQYUit.js",
 "./assets/BackupPlace-DrNsO4Hm.js",
 "./assets/BallparkDialog-BDsLSxuT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BJ55Csrb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C4z7rhZl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CPUck_sv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BVh0AaOz.js",
 "./assets/CabinetDrawing-GjViZ3fm.js",
 "./assets/CabinetParts-BZb0g4uA.js",
 "./assets/CadImport-fLsOd97T.js",
 "./assets/CarveDialog-DJJrd3Dy.js",
 "./assets/CheatSheet-CF_tIl6i.js",
 "./assets/CncPanel-DsRV-95u.js",
 "./assets/CncQuoteDialog-CsBPgE7e.js",
 "./assets/CommandBox-QvWwhLqd.js",
 "./assets/CommunityPanel-D398tmhU.js",
 "./assets/CutListView-eCbUc6ml.js",
 "./assets/CutViewer-DDyok4gm.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-LXRId7rq.js",
 "./assets/DrawingSet-Zg0G2Qag.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BQxPtyCB.js",
 "./assets/FeatureMenu-BzTCfCgn.js",
 "./assets/FitDialog-F3sj1DuF.js",
 "./assets/FixtureCard-Bmepd-Tf.js",
 "./assets/FridgePanelDialog-CatNWCmC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cj-tNvoO.js",
 "./assets/HoodPage-BwL42fMj.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-B-auGMQI.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-3lLCR8X1.js",
 "./assets/JobDetailsBox-BJ6PkCh8.js",
 "./assets/LabelSheets-CCY_07DF.js",
 "./assets/MachineSetup-J8ZyPtZe.js",
 "./assets/MatchOverlay-io924hA_.js",
 "./assets/MaterialSwap-uB__MgHG.js",
 "./assets/MeasureRoom-CK6wDtUP.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C1ggNvN0.js",
 "./assets/MoneyViews-DjdcOB4V.js",
 "./assets/NotComplete-hSocmwhk.js",
 "./assets/OrdersView-DBj9ni2h.js",
 "./assets/PartPicture-LXPGJOJH.js",
 "./assets/PatternDialog-B3WzlGz2.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DJOwoRvL.js",
 "./assets/PurchasePanel-DEwSUM6o.js",
 "./assets/QuoteDialog-B8IttWhe.js",
 "./assets/ReportDialog-DBar4jPv.js",
 "./assets/RevisionsPanel-7QBPNkM9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BdPGt6Mx.js",
 "./assets/RoomPanel-FbivguuP.js",
 "./assets/RoomPlan-DsuJNMNA.js",
 "./assets/RunSheets-BFHBVOEB.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BRu7iYhg.js",
 "./assets/SetUpCnc-h2ykz5yH.js",
 "./assets/ShapeCard-5UCiCvgz.js",
 "./assets/ShapeMark-CPUHl0hH.js",
 "./assets/ShopDrawingsDialog-HObATJkk.js",
 "./assets/ShopFloor-M6qPpznM.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Vw5Hw6Fy.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Da66GNzh.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D-FHLAW2.js",
 "./assets/TallDoorsDialog-Mh3H9mjW.js",
 "./assets/WallEditor-7hopWO6N.js",
 "./assets/WallElevation-I0Xbb0X1.js",
 "./assets/WeekView-BJvwjL2N.js",
 "./assets/WhatYouMake-Bn-jmLMp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BqzzZYrv.js",
 "./assets/backupRun-BLVH5RZn.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BLeXgeE9.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B7orrFoj.js",
 "./assets/change-order-DoSnM9sU.js",
 "./assets/changelog-DAYK2rDK.js",
 "./assets/cnc-D-dhxOX1.js",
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
 "./assets/drawnStockNow-Aj8NOpHq.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-RmIvwEHp.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-S57RouNR.js",
 "./assets/index-BNRLGmUx.js",
 "./assets/index-CnsU26oS.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdzBpoXk.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BBY7ZFFT.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BVBtoSVj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B-ynvycq.js",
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
 "./assets/plugins-BFLqcxVX.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D3ueG16Q.js",
 "./assets/price-book-B_5-lUMf.js",
 "./assets/priceBookStore-CGi-1a2E.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BXugVWYJ.js",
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
 "./assets/shopViews-B72MObM0.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-Dp6G0fjA.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BwkQuBTo.js",
 "./assets/syncRun-BSpvb9eX.js",
 "./assets/syncStatus-CcTInQL2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-yGDIpUGV.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-S4e_eGhu.js",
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
