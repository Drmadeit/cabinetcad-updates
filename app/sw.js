// CabinetCAD 0.7.59: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.59-284109f4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BCW2sxwN.js",
 "./assets/AccessoryPicker-BeZtgQ6f.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-TvfSFc6P.js",
 "./assets/ArrangeTools-DSlng7nq.js",
 "./assets/AssistantPanel-B0wcQyfV.js",
 "./assets/BackupPlace-CQbZnLF5.js",
 "./assets/BallparkDialog-PN1-M7BA.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-IGruI6WK.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DofLfXwl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BTct40hv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DChyZ4yB.js",
 "./assets/CabinetDrawing-BEDZ0Ydh.js",
 "./assets/CabinetParts-B14dCIon.js",
 "./assets/CadImport-1r1CGGVN.js",
 "./assets/CarveDialog-D09hS6tB.js",
 "./assets/CheatSheet-DF3weKTl.js",
 "./assets/CncPanel-D4h9rXYe.js",
 "./assets/CncQuoteDialog-DPXSwizy.js",
 "./assets/CommandBox-BtwSn23q.js",
 "./assets/CommunityPanel-DXPjyxOl.js",
 "./assets/CutListView-CewIcpQX.js",
 "./assets/CutViewer-BETfDYOU.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-VcASzKh2.js",
 "./assets/DrawingSet-CjslA1na.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BrlOtj0r.js",
 "./assets/FeatureMenu-dLzatnxK.js",
 "./assets/FitDialog-Cm50ccZl.js",
 "./assets/FixtureCard-BC2XDQWe.js",
 "./assets/FridgePanelDialog-BlOd_5Uw.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DrB1-N8z.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Cn7lPdQP.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DZlFWaYT.js",
 "./assets/InteriorEditor-CeuoM2aQ.js",
 "./assets/JobDetailsBox-MRwYKrNw.js",
 "./assets/LabelSheets-BwCy_r61.js",
 "./assets/MachineSetup-Cmahyf1e.js",
 "./assets/MatchOverlay-BK3kNfq7.js",
 "./assets/MaterialSwap-C2PXNe3d.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-ftaCYlaQ.js",
 "./assets/Model3D-Drjbu00f.js",
 "./assets/MoneyViews-BN1wKkOx.js",
 "./assets/NotComplete-XrvbOHRK.js",
 "./assets/OrdersView-t7EKsiLc.js",
 "./assets/PartPicture-OjmbQB8P.js",
 "./assets/PatternDialog-BGSx8FsT.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BRI2nBG1.js",
 "./assets/PurchasePanel-BuFLQ9N2.js",
 "./assets/QuoteDialog-CDAKO4em.js",
 "./assets/ReportDialog-Ciey6CvS.js",
 "./assets/RevisionsPanel-B6JF0X5S.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DIR9XJqE.js",
 "./assets/RoomPanel-j7Kmp0o_.js",
 "./assets/RoomPlan-XfmI57Yp.js",
 "./assets/RunSheets-BqKfrbuQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C7WdDPjr.js",
 "./assets/SetUpCnc-esnryOmr.js",
 "./assets/ShapeCard-D_aZQqBl.js",
 "./assets/ShapeMark-C2XCoV8J.js",
 "./assets/ShopDrawingsDialog-CXh1uP6i.js",
 "./assets/ShopFloor-CQq6gE1O.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-3HZnmOll.js",
 "./assets/SignOffDialog-BdSBngmv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BusAFcIz.js",
 "./assets/TallDoorsDialog-B9FHswNf.js",
 "./assets/WallEditor-BPICtFvm.js",
 "./assets/WallElevation-DiEKAj0W.js",
 "./assets/WeekView-BbLJY5Le.js",
 "./assets/WhatYouMake-DpW2zVW9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Q-reCFmH.js",
 "./assets/backupRun-PLNp4Snw.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-DVxfVWrP.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-SzelH9Vk.js",
 "./assets/change-order-Bl-FNnwD.js",
 "./assets/changelog-E_K5aPNR.js",
 "./assets/cnc-DIsMCxWP.js",
 "./assets/commands-BVNrTWDi.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C8q9nnOM.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DJSZokyC.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BKok5ptm.js",
 "./assets/index-Bu52GrY5.js",
 "./assets/index-CjG7uwkW.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-IDcNar3A.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-jiluZCga.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-UMZoY1Ev.js",
 "./assets/outlinesOut-NJ-cqPn_.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-BdqtNgpb.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Be8I5bE8.js",
 "./assets/price-book-DEDNnz5E.js",
 "./assets/priceBookStore-D9CTdl_3.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CEx25hQM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-B56Ou7v7.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DBQiUOJH.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CzsMQtTO.js",
 "./assets/syncRun-CuuqbT_a.js",
 "./assets/syncStatus-BWDUDlq1.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DNuhrEkd.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BN_SwwEQ.js",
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
