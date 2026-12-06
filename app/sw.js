// CabinetCAD 0.7.32: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.32-1aff6925";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bb6mLQEw.js",
 "./assets/AccessoryPicker-CxpwUwSJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DGZPXRjo.js",
 "./assets/ArrangeTools-BBXBfi-X.js",
 "./assets/AssistantPanel-DbQdnDYP.js",
 "./assets/BackupPlace-BeNk9-hC.js",
 "./assets/BallparkDialog-DXYCKvTM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CmodVL7c.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CF_DlsjN.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-AV80gY-D.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DlA5zMX5.js",
 "./assets/CabinetDrawing-Cuh8xRl2.js",
 "./assets/CabinetParts-DgUqKTg5.js",
 "./assets/CadImport-BWcWkAuv.js",
 "./assets/CarveDialog-sdxmJozJ.js",
 "./assets/CheatSheet-DmR2LS-l.js",
 "./assets/CncPanel-C9NKRyaH.js",
 "./assets/CncQuoteDialog-C1KddKhT.js",
 "./assets/CommandBox-Bye8jiyp.js",
 "./assets/CommunityPanel-0pG1pdkz.js",
 "./assets/CutListView-Dx3Cnt9_.js",
 "./assets/CutViewer-TH_nj-62.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-aag-ckEc.js",
 "./assets/DrawingSet-C7cLk4bw.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D2xHbccV.js",
 "./assets/FeatureMenu-CwDwXcmG.js",
 "./assets/FitDialog-fOILbvkM.js",
 "./assets/FixtureCard-uVeXtuO_.js",
 "./assets/FridgePanelDialog-7WgUn92j.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-wLWZaIUY.js",
 "./assets/HoodPage-B4ogw5W7.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-3gnvMWX0.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-_Udv-1S0.js",
 "./assets/JobDetailsBox-B2a0Q_9Q.js",
 "./assets/LabelSheets-BBq_ViVM.js",
 "./assets/MachineSetup-C_LE3r1G.js",
 "./assets/MatchOverlay-jobThPnW.js",
 "./assets/MaterialSwap-CcVG5AzU.js",
 "./assets/MeasureRoom-CGq1961Z.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D1sYMRzU.js",
 "./assets/MoneyViews-BAw00As4.js",
 "./assets/NotComplete-DZ-GbpYm.js",
 "./assets/OrdersView-Dx5dsq-4.js",
 "./assets/PartPicture-CEygBt6w.js",
 "./assets/PatternDialog-ByXG-t5R.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cipy0Wog.js",
 "./assets/PurchasePanel-D9XqDHMN.js",
 "./assets/QuoteDialog-BE3tvX-0.js",
 "./assets/ReportDialog-DaSkw1aN.js",
 "./assets/RevisionsPanel-WKFuRmJq.js",
 "./assets/Room3D-B7y9Nxsq.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CfnuzHYI.js",
 "./assets/RoomPlan-CyftcUpx.js",
 "./assets/RunSheets-DBSjo9dt.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dqoitp1g.js",
 "./assets/SetUpCnc-DIkSjX1h.js",
 "./assets/ShapeCard-CnQ3XFTJ.js",
 "./assets/ShapeMark-DATgG6oC.js",
 "./assets/ShopDrawingsDialog-Cj9xodB3.js",
 "./assets/ShopFloor-DgJrZlx4.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CSVZCNH1.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-_uEM3GR7.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DitxxpwM.js",
 "./assets/TallDoorsDialog-DaQh6ylR.js",
 "./assets/WallEditor-Bp21bF7h.js",
 "./assets/WallElevation-CzWD3Zkg.js",
 "./assets/WeekView-54HE0gag.js",
 "./assets/WhatYouMake-BwH6kRV1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cf1MpTTB.js",
 "./assets/backupRun-42jDLkCn.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-lyymhhS4.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-FCoMzpMq.js",
 "./assets/change-order-DdlRAISx.js",
 "./assets/changelog-CFvHRPQY.js",
 "./assets/cnc-DSxHo9LF.js",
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
 "./assets/drawnStockNow-C9APAI8n.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-dh-NK4L8.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BCpjDNrz.js",
 "./assets/index-BiTWHSk6.js",
 "./assets/index-D1eBLHbh.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DmAxVERv.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-s8kTeZ7e.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DZsWJOUo.js",
 "./assets/outlinesOut-CQ_E1DKh.js",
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
 "./assets/plugins-Be6enP9-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BSDz0cIB.js",
 "./assets/price-book-DT78gN9D.js",
 "./assets/priceBookStore-DBzsnuth.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CKPnw1OV.js",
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
 "./assets/shopViews-CaNJ7Jcz.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-EH6waJuC.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CsN1QfFI.js",
 "./assets/syncRun-CU07M-SV.js",
 "./assets/syncStatus-BM8ozscE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DfViNm_Y.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C8b-l6hS.js",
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
