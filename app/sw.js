// CabinetCAD 0.6.62: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.62-5c8212d7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-BVg3u4bb.js",
 "./assets/AssistantPanel-BuMXZ8b6.js",
 "./assets/BackupPlace-DMkRn7q_.js",
 "./assets/BallparkDialog-BT3EGg-s.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BBzpQFVW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CuAYTVDd.js",
 "./assets/BuiltInDialog-DJKIkx5m.js",
 "./assets/CabinetDrawing-B4BdGJRT.js",
 "./assets/CabinetParts-D5cJFn2g.js",
 "./assets/CadImport-Bl1mCt-N.js",
 "./assets/CarveDialog-DXUOB2Mr.js",
 "./assets/CheatSheet-DdqcyYSA.js",
 "./assets/CncPanel-Cxnjolm2.js",
 "./assets/CommandBox-Z6GXzSal.js",
 "./assets/CommunityPanel-amv-KgEx.js",
 "./assets/CutListView-BdsnCsKH.js",
 "./assets/CutViewer-BKtQKiRt.js",
 "./assets/DrawingSet-UqgDq6gg.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CanuGlKb.js",
 "./assets/FeatureMenu-CU55Lc-g.js",
 "./assets/FitDialog-BmUl95iS.js",
 "./assets/FixtureCard-DRVJOB96.js",
 "./assets/FridgePanelDialog-CLfcJgsA.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-DSs2zPur.js",
 "./assets/HoodPage-D5G8DDEw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dje453nU.js",
 "./assets/InteriorEditor-Dyh9PTQ_.js",
 "./assets/JobDetailsBox-B1cF9Iw2.js",
 "./assets/LabelSheets-CFnl5FFo.js",
 "./assets/MachineSetup-CmquZ53b.js",
 "./assets/MatchOverlay-CrNdrS-r.js",
 "./assets/MaterialSwap-CpJyIJ8U.js",
 "./assets/MeasureRoom-3QvFg_ko.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-XbRwAEWe.js",
 "./assets/NotComplete-CtwlwK6G.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-C-oOFmjE.js",
 "./assets/PartPicture-3UsQRJm-.js",
 "./assets/PatternDialog-vilpxlAU.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-COCOgSVp.js",
 "./assets/PurchasePanel-qJNq7Jcj.js",
 "./assets/QuoteDialog-CXtflQHe.js",
 "./assets/ReportDialog-DbM2tS_j.js",
 "./assets/RevisionsPanel-qtI-QpJl.js",
 "./assets/Room3D-BgxHwcwS.js",
 "./assets/RoomPanel-CZMf9089.js",
 "./assets/RoomPlan-PbDmUpC6.js",
 "./assets/RunSheets-CIWGN6ka.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BIiX1WpL.js",
 "./assets/SetUpCnc-y8rkk6pc.js",
 "./assets/ShapeCard-Cpj9PZA0.js",
 "./assets/ShapeMark-Ddu_M4fn.js",
 "./assets/ShopDrawingsDialog-BmpdL2Xn.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-aJ7NUfHM.js",
 "./assets/ShortcutSheet-BiApdPF7.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-QUdAcxzX.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-DlMzei_Y.js",
 "./assets/TallDoorsDialog-QvW-LnwK.js",
 "./assets/WallEditor-t3zaz40v.js",
 "./assets/WallElevation-DT0z9_ES.js",
 "./assets/WeekView-hvw87zFv.js",
 "./assets/WhatYouMake-CaqazebE.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CVVIj4cT.js",
 "./assets/backupRun-9USf5vEU.js",
 "./assets/bad-spots-CkWaqbXs.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-Bbskzc7C.js",
 "./assets/build-sheet-BXkS9N2t.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D5Yrz0xj.js",
 "./assets/change-order-bvoJriVL.js",
 "./assets/changelog-DSEkcouV.js",
 "./assets/commands-2vksJEIJ.js",
 "./assets/commands-eLmhCRyd.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-BDr37UY1.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CbNbpBsX.js",
 "./assets/engine-DeThtHDv.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-BEYg6ez4.js",
 "./assets/gaps-D4fXeE58.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-DvFhjXoH.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/index-Cr-i_jpU.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dlm7MJcd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-DizDiiom.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bm8Qp0yD.js",
 "./assets/model-ClMXQfTU.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Du1O9mNa.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-HMU7e7Yn.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-DXTHQ-Fh.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-CYNgH92y.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-DFTc7mfn.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Ca38Tfgp.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-MVLdk0AN.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Bu-Un2vP.js",
 "./assets/shopViews-DhCiFETZ.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CmNzy9pJ.js",
 "./assets/sketchExport-BymMI9hZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BVtbrPxD.js",
 "./assets/syncRun-BcNKd6UN.js",
 "./assets/syncStatus-DMJgnlBu.js",
 "./assets/takeoff-BruGF1sD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CB-x6hoM.js",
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
