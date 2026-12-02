// CabinetCAD 0.7.9: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.9-a1480f33";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-3xAS6oZV.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-lJW0FMin.js",
 "./assets/AccountPlace-bZOlJZ-p.js",
 "./assets/ArrangeTools-Cc2zQYv7.js",
 "./assets/AssistantPanel-C6sE_0Fm.js",
 "./assets/BackupPlace-DPLfENHZ.js",
 "./assets/BallparkDialog-DrX6PCSs.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CxDkaeYQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DdRStDsZ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-NvSxZVZL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DSFj-HX9.js",
 "./assets/CabinetDrawing-Ba3szJnu.js",
 "./assets/CabinetParts-CShqYANA.js",
 "./assets/CadImport-8ti6UAfl.js",
 "./assets/CarveDialog-C9NDOAsQ.js",
 "./assets/CheatSheet-rKbv2rM_.js",
 "./assets/CncPanel-CCqxM9xj.js",
 "./assets/CncQuoteDialog-KNIG30x-.js",
 "./assets/CommandBox-BBBMY6n8.js",
 "./assets/CommunityPanel-DaOcGN0K.js",
 "./assets/CutListView-Ds1dFt23.js",
 "./assets/CutViewer-B1x0-oNP.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DMTwbTnk.js",
 "./assets/DrawingSet-YII0lg_2.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-XVBEB-9W.js",
 "./assets/FeatureMenu-DTqHA_sB.js",
 "./assets/FitDialog-CYdekQms.js",
 "./assets/FixtureCard-bI3YCraH.js",
 "./assets/FridgePanelDialog-oIEPU5Wl.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-FiKODpQX.js",
 "./assets/HoodPage-CfEzJYK1.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-C7FHwHf0.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BU1jFx1F.js",
 "./assets/JobDetailsBox-CDL0GZFH.js",
 "./assets/LabelSheets-357pOPya.js",
 "./assets/MachineSetup-BQ32oXmo.js",
 "./assets/MatchOverlay-D_opUJAF.js",
 "./assets/MaterialSwap-Cyk413GC.js",
 "./assets/MeasureRoom-CiLv51fU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Bg2RmMcx.js",
 "./assets/MoneyViews-D2jNq-Ip.js",
 "./assets/NotComplete-BoFGWsHZ.js",
 "./assets/OrdersView-DBkUEn0c.js",
 "./assets/PartPicture-CwFhP0XG.js",
 "./assets/PatternDialog-5KCHQQ-L.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BUmeRq58.js",
 "./assets/PurchasePanel-CIT3sk24.js",
 "./assets/QuoteDialog-DeyjLQbD.js",
 "./assets/ReportDialog-9gRkb3uv.js",
 "./assets/RevisionsPanel-CaX5o-5P.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D-ksQ4Wx.js",
 "./assets/RoomPanel-kORFgWeq.js",
 "./assets/RoomPlan-DomuxzeS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-fuMZNnjE.js",
 "./assets/SawPlanView-DsnQbHIY.js",
 "./assets/SetUpCnc-k896qO4I.js",
 "./assets/ShapeCard-DkLanm-P.js",
 "./assets/ShapeMark-VAYjQJKc.js",
 "./assets/ShopDrawingsDialog-B7amrqM3.js",
 "./assets/ShopFloor-Ae__8RGb.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BeQiAo7i.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DSRArtCp.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B3NZweaR.js",
 "./assets/TallDoorsDialog-CE6aK8SV.js",
 "./assets/WallEditor-BYhJ5m7c.js",
 "./assets/WallElevation-vW4wyaBZ.js",
 "./assets/WeekView-DRIdZAzu.js",
 "./assets/WhatYouMake-HU7pKR-q.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CPe3VPNV.js",
 "./assets/backupRun-DUfCW5Ka.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CuN8IPMp.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-g559B96v.js",
 "./assets/change-order-C8SqEp6o.js",
 "./assets/changelog-BXJkW-lL.js",
 "./assets/cnc-DwIhRLKT.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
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
 "./assets/drawnStockNow-h8hdq9Ay.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CTidEYfi.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-BVuw_JA4.js",
 "./assets/index-Bh1J289b.js",
 "./assets/index-X5td6dFL.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DYOnR0LX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-By7owPZN.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-B2ehlI0-.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-EmxfsBgC.js",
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
 "./assets/plugins-zQ3eODPZ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DO6bIKzF.js",
 "./assets/price-book-C8MsKX9p.js",
 "./assets/priceBookStore-DQGUT33D.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CVZlnyKL.js",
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
 "./assets/shopViews-B5Y5IeGL.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-D0V1b-nt.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BTOa8qvR.js",
 "./assets/syncRun-ZbehIZBg.js",
 "./assets/syncStatus-CaMsKtpq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-jQP9bdgg.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Dlj8eoib.js",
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
