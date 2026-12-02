// CabinetCAD 0.7.3: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.3-0408c809";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BpW47Rhf.js",
 "./assets/AccessoryPicker-CVDsU08k.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D77hDvhg.js",
 "./assets/ArrangeTools-CYH4GHPl.js",
 "./assets/AssistantPanel-BcB6k-nr.js",
 "./assets/BackupPlace-BRh3CLNg.js",
 "./assets/BallparkDialog-B5hnres6.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-iZ-An60A.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B9cAViZJ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DWOei92f.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CFG5FSWV.js",
 "./assets/CabinetDrawing-eV7OFba2.js",
 "./assets/CabinetParts-Dpq2vdr5.js",
 "./assets/CadImport-6kbplSl5.js",
 "./assets/CarveDialog-2D67KDn4.js",
 "./assets/CheatSheet-OhUBmPlc.js",
 "./assets/CncPanel-ZdoOn0eA.js",
 "./assets/CncQuoteDialog-CTwyvXem.js",
 "./assets/CommandBox-CzyEVr23.js",
 "./assets/CommunityPanel-Cx3ukIQt.js",
 "./assets/CutListView-8Em2GFh8.js",
 "./assets/CutViewer-DOMyx996.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-D0blsp9h.js",
 "./assets/DrawingSet-CMmMkFDF.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CqSI5xxA.js",
 "./assets/FeatureMenu-9aH2rjEc.js",
 "./assets/FitDialog-C6zYgfJx.js",
 "./assets/FixtureCard-CwrwPuww.js",
 "./assets/FridgePanelDialog-D9pm0eC2.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C40W_Tfl.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-NaoMbJkw.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DQ4s5FmG.js",
 "./assets/InteriorEditor-BP0_hUMa.js",
 "./assets/JobDetailsBox-D8aXRXEi.js",
 "./assets/LabelSheets-Bhca6uuV.js",
 "./assets/MachineSetup-SneH-6c_.js",
 "./assets/MatchOverlay-Dz8qbhHE.js",
 "./assets/MaterialSwap-pvHenWtZ.js",
 "./assets/MeasureRoom-DtOjvImG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DmAjf5aD.js",
 "./assets/MoneyViews-DtrZF7Tv.js",
 "./assets/NotComplete-tBu4pLkp.js",
 "./assets/OrdersView-ppnPLXpC.js",
 "./assets/PartPicture-B0EpWoux.js",
 "./assets/PatternDialog-C8Uq0wxe.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BS19L9pP.js",
 "./assets/PurchasePanel-BLFWlaNJ.js",
 "./assets/QuoteDialog-BWSMaGb_.js",
 "./assets/ReportDialog-EORfnAoI.js",
 "./assets/RevisionsPanel-D1b8mo1o.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DG-WSl-A.js",
 "./assets/RoomPanel-CN9jYNMA.js",
 "./assets/RoomPlan-9yuQc9KT.js",
 "./assets/RunSheets-Cwvbgwmc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dw1_t6FG.js",
 "./assets/SetUpCnc-bDVG-hfA.js",
 "./assets/ShapeCard-X-PrBG4g.js",
 "./assets/ShapeMark-C4Zb6e58.js",
 "./assets/ShopDrawingsDialog-Dy3YDjEe.js",
 "./assets/ShopFloor-CEky_5xu.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Bo9mwsFB.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DExtPiVJ.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BSxnKG12.js",
 "./assets/TallDoorsDialog-CP05gioH.js",
 "./assets/WallEditor-BOf2zDUM.js",
 "./assets/WallElevation-DU0eHh7R.js",
 "./assets/WeekView-D8uzFS_a.js",
 "./assets/WhatYouMake-Dzz9FYNR.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DlacuAYa.js",
 "./assets/backupRun-ncEmHW8J.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BS2cvi_x.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D0gTrFIy.js",
 "./assets/change-order-DXEuyIxe.js",
 "./assets/changelog-BzvwTX_N.js",
 "./assets/cnc-DH8jQ9Mc.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-H3R7TFXJ.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-D_fyAVTZ.js",
 "./assets/index-CDijKDvJ.js",
 "./assets/index-m0Ioipbq.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout--nMZ7Oud.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-D4MobqQK.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-C2bqGqN6.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B6GWrdNV.js",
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
 "./assets/plugins-UfSjCWt8.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B-VCwUB5.js",
 "./assets/price-book-_GUX_ZyW.js",
 "./assets/priceBookStore-BdokYYoN.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-7BjwSHe7.js",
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
 "./assets/shopViews-D_wYxCpq.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DGkaegwA.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BVsjWoxn.js",
 "./assets/syncRun-DzCNG64N.js",
 "./assets/syncStatus-CVDpJHO6.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CzUPmlfQ.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BXQ4JgXP.js",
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
