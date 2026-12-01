// CabinetCAD 0.6.93: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.93-91815912";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CLcLEf-J.js",
 "./assets/AccessoryPicker--6TJzTV8.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-ycToORuv.js",
 "./assets/ArrangeTools-kURWR3L-.js",
 "./assets/AssistantPanel-lcHGP64T.js",
 "./assets/BackupPlace-B3Cv9Qjc.js",
 "./assets/BallparkDialog-BbQ5nSqd.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BG92jjLc.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dt7kTlJA.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-CrN0aLam.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BOs7wGPb.js",
 "./assets/CabinetDrawing-3Udv9sTV.js",
 "./assets/CabinetParts-uOF7bCS8.js",
 "./assets/CadImport-BAFiuSWq.js",
 "./assets/CarveDialog-owm5zZ_p.js",
 "./assets/CheatSheet-HG-whTWH.js",
 "./assets/CncPanel-CwcoFAyx.js",
 "./assets/CommandBox-95giwnFt.js",
 "./assets/CommunityPanel-BhLtnXaa.js",
 "./assets/CutListView-C4T2sSgG.js",
 "./assets/CutViewer-BBNFGF9m.js",
 "./assets/DrawerBoxPage-CMIVEcC8.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-C_qcg2jf.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-dE5M1kb_.js",
 "./assets/FeatureMenu-Cg1msezP.js",
 "./assets/FitDialog-DO6cLF6i.js",
 "./assets/FixtureCard-DdlzHzJn.js",
 "./assets/FridgePanelDialog-CzCsTVqs.js",
 "./assets/HardwarePicker-7TWDSiWH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CTfyliq9.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-3PhDRaIu.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CEkZl3gj.js",
 "./assets/JobDetailsBox-CPJo_WCZ.js",
 "./assets/LabelSheets-6VIe7Elt.js",
 "./assets/MachineSetup-Prm2NyE2.js",
 "./assets/MatchOverlay-Dwkn1t8w.js",
 "./assets/MaterialSwap-DSgisQUw.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-wbF_eeTa.js",
 "./assets/MoneyViews-D7vp9C5u.js",
 "./assets/NotComplete-Cn0ThR8L.js",
 "./assets/OrdersView-UxQ9XdSe.js",
 "./assets/PartPicture-BTgCTZoA.js",
 "./assets/PatternDialog-CWxR6vpG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CqhogCzo.js",
 "./assets/PurchasePanel-Bgmao1Xc.js",
 "./assets/QuoteDialog-B0JcWqEM.js",
 "./assets/ReportDialog-CsjIaije.js",
 "./assets/RevisionsPanel-DbQh_cMV.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DkJ8N6Md.js",
 "./assets/RoomPanel-CGT3az2z.js",
 "./assets/RoomPlan-l8kGn6Q9.js",
 "./assets/RunSheets-ChZHl5Hc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bdap-fV1.js",
 "./assets/SetUpCnc-BAjqq0WZ.js",
 "./assets/ShapeCard-Bhp0AFpl.js",
 "./assets/ShapeMark-D9siu6rG.js",
 "./assets/ShopDrawingsDialog-AWM8Dan_.js",
 "./assets/ShopFloor-N4wVAjY6.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CeDxOMMx.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DbbPWsb0.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BPWFpirV.js",
 "./assets/TallDoorsDialog-BE3hh-pT.js",
 "./assets/WallEditor-DvV4tXTG.js",
 "./assets/WallElevation-DNuclOMC.js",
 "./assets/WeekView-C0mm34u2.js",
 "./assets/WhatYouMake-B6GSnMl-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-ChKNxNpy.js",
 "./assets/backupRun-D-8-uKLo.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-pwOgRVrN.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BGws-Q4V.js",
 "./assets/change-order-CUhCX8XW.js",
 "./assets/changelog-BtQr1UnO.js",
 "./assets/cnc-DrYJZ4u5.js",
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
 "./assets/drawnStockNow-BG_A8we_.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-DgNQNxu2.js",
 "./assets/index-WZvce2C0.css",
 "./assets/index-m0KhRIum.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-WdLmgEwB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-JTiJMib8.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-B2pjoczj.js",
 "./assets/node.browser-CGfFuoKj.js",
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
 "./assets/plugins-CywEtWxW.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C0-DyLgB.js",
 "./assets/price-book-cgHviP7Y.js",
 "./assets/priceBookStore-D9X9icXc.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-vPVG3IL6.js",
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
 "./assets/shopViews-CRL_5gGF.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BHtlm-im.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CU5orxhi.js",
 "./assets/syncRun-DP5feJQX.js",
 "./assets/syncStatus-jo-IP1tx.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C4z3GnkF.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CpJAddq0.js",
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
