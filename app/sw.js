// CabinetCAD 0.6.89: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.89-7a3f18ce";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-q5_ZQAFm.js",
 "./assets/AccessoryPicker-DAG7H1t3.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-IeOaxQtG.js",
 "./assets/ArrangeTools-B8n5U85c.js",
 "./assets/AssistantPanel-B9mDs3Qy.js",
 "./assets/BackupPlace-BnrcbTnB.js",
 "./assets/BallparkDialog-DLnLrAT-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DnDlu_mW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CmlX_sui.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-BppcccIE.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dm2436eD.js",
 "./assets/CabinetDrawing-BJgdAgTb.js",
 "./assets/CabinetParts-C385n-zV.js",
 "./assets/CadImport-DGsuGZDD.js",
 "./assets/CarveDialog-Dbyxqfv0.js",
 "./assets/CheatSheet-d90-SLTi.js",
 "./assets/CncPanel-U4xwKXqM.js",
 "./assets/CommandBox-CLPSfFRZ.js",
 "./assets/CommunityPanel-C1f1uBgo.js",
 "./assets/CutListView-DaQTJjRR.js",
 "./assets/CutViewer-CEt-GVu2.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DFSurc-E.js",
 "./assets/DrawingSet-CGhbWJw8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-ZljMAGQR.js",
 "./assets/FeatureMenu-B5w7v0XR.js",
 "./assets/FitDialog-_asAIami.js",
 "./assets/FixtureCard-CcFh_Pek.js",
 "./assets/FridgePanelDialog-KZP-PFhx.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DDRbdCMW.js",
 "./assets/HoodPage-CjzH5Bfe.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cqj2agHP.js",
 "./assets/InteriorEditor-DTli7Hm-.js",
 "./assets/JobDetailsBox-CBY87bTa.js",
 "./assets/LabelSheets-6AGsVcA3.js",
 "./assets/MachineSetup-BrX5XluX.js",
 "./assets/MatchOverlay-BY2IYZWj.js",
 "./assets/MaterialSwap-BqoZts80.js",
 "./assets/MeasureRoom-BNgD5_zU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-D87uEnLQ.js",
 "./assets/NotComplete-B2kcszxI.js",
 "./assets/OrdersView-neP-rFxk.js",
 "./assets/PartPicture-BFyz9PXj.js",
 "./assets/PatternDialog-BZOZD-6i.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-B_WgycKE.js",
 "./assets/PurchasePanel-DP48k3GU.js",
 "./assets/QuoteDialog-BqHvJw1A.js",
 "./assets/ReportDialog-B_pU92m7.js",
 "./assets/RevisionsPanel-BUWhzrnb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DSwwzDUZ.js",
 "./assets/RoomPanel-CsDKDoMq.js",
 "./assets/RoomPlan-CxpnUsOD.js",
 "./assets/RunSheets-BQYAMwOZ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-rLz4ESSz.js",
 "./assets/SetUpCnc-BTz8romm.js",
 "./assets/ShapeCard-CROrPtPi.js",
 "./assets/ShapeMark-B4tIh6H0.js",
 "./assets/ShopDrawingsDialog-DZBfQIcE.js",
 "./assets/ShopFloor-DiO5HU8z.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BTlXmXUt.js",
 "./assets/SignOffDialog-0t3g8iLK.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DaRZirUP.js",
 "./assets/TallDoorsDialog-DusoCTRc.js",
 "./assets/WallEditor-CLqMdQKm.js",
 "./assets/WallElevation-CaijAawe.js",
 "./assets/WeekView-SfuJU8hD.js",
 "./assets/WhatYouMake-7Sxx9EIA.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-Ctllvzgq.js",
 "./assets/backupRun-BGeCgUkc.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BXa4YcVq.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C0aNYOo_.js",
 "./assets/change-order-BcszLJwu.js",
 "./assets/changelog-BPrFe8Xw.js",
 "./assets/cnc-LzKe4bgd.js",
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
 "./assets/drawnStockNow-C4_N-ya9.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-C4ofFoib.js",
 "./assets/index-DoWGRMpy.css",
 "./assets/index-jljueHvJ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DEUaTR9d.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-oilbo0wv.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-elGr6e7l.js",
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
 "./assets/plugins-tgVsM4Kw.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B1DLPNwM.js",
 "./assets/price-book-Dl1U2Xj8.js",
 "./assets/priceBookStore-CWJbyroj.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-uSV6oukW.js",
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
 "./assets/shopViews-BusRNKAb.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-HR3FLzW2.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BnWsz54-.js",
 "./assets/syncRun-DI_TBH_e.js",
 "./assets/syncStatus-DIk8P2Ac.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-sg8bWMhc.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CkX0CfLi.js",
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
