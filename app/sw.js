// CabinetCAD 0.6.68: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.68-896f7c99";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-Bw-dYPUH.js",
 "./assets/AssistantPanel-BkmsCG_J.js",
 "./assets/BackupPlace-Bgv-0jpf.js",
 "./assets/BallparkDialog-B6r3kRKO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ek9jJqJf.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-QrEKHtu2.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-BgfGgovR.js",
 "./assets/BuiltInDialog-CseHiC7_.js",
 "./assets/CabinetDrawing-BPFtybZy.js",
 "./assets/CabinetParts-DrXkdGNM.js",
 "./assets/CadImport-87b67zd3.js",
 "./assets/CarveDialog-WggN01n-.js",
 "./assets/CheatSheet-DTwqsHau.js",
 "./assets/CncPanel-DsPQrjb6.js",
 "./assets/CommandBox-BuEMZVcn.js",
 "./assets/CommunityPanel-CDoPGCQQ.js",
 "./assets/CutListView-DJR0Ru4Y.js",
 "./assets/CutViewer-BDt7stmF.js",
 "./assets/DrawerBoxPage-C-hHlSDE.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-Bm7aTnh7.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C_ZQsxLO.js",
 "./assets/FeatureMenu-B4sa6l6H.js",
 "./assets/FitDialog-DbMynn0N.js",
 "./assets/FixtureCard-BCHX0q7x.js",
 "./assets/FridgePanelDialog-CaGzuaML.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-CgXykh1d.js",
 "./assets/HoodPage-EB1Qdib1.js",
 "./assets/InstallPacket-CKqC57sO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-pSSY8xkf.js",
 "./assets/JobDetailsBox-Cvz2CDDw.js",
 "./assets/LabelSheets-SkLNcDR6.js",
 "./assets/MachineSetup-CXZ5iaBo.js",
 "./assets/MatchOverlay-CDtrOSxL.js",
 "./assets/MaterialSwap-CU-om_zs.js",
 "./assets/MeasureRoom-D7jaCNhe.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-BQsFtbYo.js",
 "./assets/NotComplete-Dfv-Tax4.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-Do7onlJK.js",
 "./assets/PartPicture-CRfA4nj3.js",
 "./assets/PatternDialog-cgFFwcJm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DCnCgk88.js",
 "./assets/PurchasePanel-CK1v_L3j.js",
 "./assets/QuoteDialog-BEHLxulM.js",
 "./assets/ReportDialog-CYj9I2VN.js",
 "./assets/RevisionsPanel-CvCTVXVd.js",
 "./assets/Room3D-B1YCgmW6.js",
 "./assets/RoomPanel-DKYk6Lix.js",
 "./assets/RoomPlan-DMDEV1th.js",
 "./assets/RunSheets-BzqKfEZA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bfwt5P9u.js",
 "./assets/SetUpCnc-Cb3JC_eF.js",
 "./assets/ShapeCard-B7RXHt2E.js",
 "./assets/ShapeMark-BlG17Tb1.js",
 "./assets/ShopDrawingsDialog-DjF4l9zu.js",
 "./assets/ShopFloor-Dco21q7F.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DODv3X7r.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DSNqXRim.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-DKy46QV-.js",
 "./assets/TallDoorsDialog-CEDCck2O.js",
 "./assets/WallEditor-C86tvlJv.js",
 "./assets/WallElevation-Cm3jZG7Z.js",
 "./assets/WeekView-GfdWcQt_.js",
 "./assets/WhatYouMake-D3vIWroM.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-pKQmalRR.js",
 "./assets/backupRun-C1jMVuzP.js",
 "./assets/bad-spots-B419nlkn.js",
 "./assets/brep-CNpSKqxP.js",
 "./assets/build-sheet-6oq3ayuM.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DV4H2DaY.js",
 "./assets/change-order-VmakKKkF.js",
 "./assets/changelog-qLIbBENS.js",
 "./assets/cnc-B4nElmNA.js",
 "./assets/commands-BakO55iS.js",
 "./assets/commands-Bi3HOgwd.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-CpXX-KKI.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-B_Vj5XWL.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-q24ANW4Z.js",
 "./assets/engine-CR4MKaWK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-35pdXO22.js",
 "./assets/gaps-DVSffM6B.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-BzHGoJHm.js",
 "./assets/hoodParts-BJOQIwFC.js",
 "./assets/index-C1cdv-NB.css",
 "./assets/index-DuAVnBTm.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CaQgVLbx.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-CXF2of70.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BS7RiM0A.js",
 "./assets/model-jgsjjzon.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-BeSwSVDr.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-Bs0HMVtS.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-GRzZUXoA.js",
 "./assets/plan-marks-J5Ze13-8.js",
 "./assets/plugins-Dyn44WIg.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CCTEmjzT.js",
 "./assets/price-book-Cnj--iaB.js",
 "./assets/priceBookStore-BZVxXp6W.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BbIgSzqn.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DN2kMk1b.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CsOyn2TL.js",
 "./assets/shopViews-BJhKvq8f.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DbVO51Gm.js",
 "./assets/sketchExport-6HcOW2sF.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dwb0sN0g.js",
 "./assets/syncRun-BB_m1kLT.js",
 "./assets/syncStatus-66QPH726.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-V-bvV9uw.js",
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
