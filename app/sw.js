// CabinetCAD 0.6.87: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.87-5395d0f5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-CRt56C7X.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-DLvDCdDB.js",
 "./assets/ArrangeTools-Bpav5OSL.js",
 "./assets/AssistantPanel-CNCyzmBm.js",
 "./assets/BackupPlace-CZDM73Ge.js",
 "./assets/BallparkDialog-Bh2rcM2B.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-juvtI9V_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cctb0y3S.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-CC6Izcg3.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B3c4NyD9.js",
 "./assets/CabinetDrawing-BLPSARyg.js",
 "./assets/CabinetParts-B5cmOw-A.js",
 "./assets/CadImport-C8i7f8sY.js",
 "./assets/CarveDialog-C6Ad3jMb.js",
 "./assets/CheatSheet-gs0ASSgE.js",
 "./assets/CncPanel-C7sVZm8t.js",
 "./assets/CommandBox-D-9NcKzp.js",
 "./assets/CommunityPanel-M9KlcOQU.js",
 "./assets/CutListView-CqBlPsVy.js",
 "./assets/CutViewer-COSB9yNE.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-RMnlcEgc.js",
 "./assets/DrawingSet-CU2jcxSQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DIkQlZMC.js",
 "./assets/FeatureMenu-C8R8EUqJ.js",
 "./assets/FitDialog-dO4f9AUl.js",
 "./assets/FixtureCard-B4XcEUEX.js",
 "./assets/FridgePanelDialog-DTuVQee1.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-hPNY6_UQ.js",
 "./assets/HoodPage-DSDlv485.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-CGfHemUJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CBHkjRTT.js",
 "./assets/JobDetailsBox-CSzivfXT.js",
 "./assets/LabelSheets-DvCMsEX2.js",
 "./assets/MachineSetup-CqhEt0WU.js",
 "./assets/MatchOverlay-BbxoY79Q.js",
 "./assets/MaterialSwap-Bt-ZCw8T.js",
 "./assets/MeasureRoom-CVD2-Lsi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CKD3-KdW.js",
 "./assets/NotComplete-nxo8qcyg.js",
 "./assets/OrdersView-KyJca0xu.js",
 "./assets/PartPicture-CTf6wHoL.js",
 "./assets/PatternDialog-B5yI2h3i.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-YDWC8Mig.js",
 "./assets/PurchasePanel-CGLwoClf.js",
 "./assets/QuoteDialog-Cls2MAvm.js",
 "./assets/ReportDialog-DsZ4Bgrs.js",
 "./assets/RevisionsPanel-BKzCnQsd.js",
 "./assets/Room3D-B2qEViHy.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BOg7svzv.js",
 "./assets/RoomPlan-BceD9E5m.js",
 "./assets/RunSheets-D0H2Dym3.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BfxJTVuJ.js",
 "./assets/SetUpCnc-CjEkYRxF.js",
 "./assets/ShapeCard-Ct4rcueO.js",
 "./assets/ShapeMark-Dzqsj7gC.js",
 "./assets/ShopDrawingsDialog-HhfX5Z9i.js",
 "./assets/ShopFloor-C_G75e4e.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-9VBkjvNa.js",
 "./assets/SignOffDialog-Bdruxd-5.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-7krdljmz.js",
 "./assets/TallDoorsDialog-NjDofybT.js",
 "./assets/WallEditor-xtdpOPqy.js",
 "./assets/WallElevation-BAzxmNHu.js",
 "./assets/WeekView-BkbUevyq.js",
 "./assets/WhatYouMake-DW1izpb9.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-KVThFdDj.js",
 "./assets/backupRun-DnyXoO3H.js",
 "./assets/bad-spots-C9fFe6Jt.js",
 "./assets/brep-DThZ2t3x.js",
 "./assets/build-sheet-BShb5e43.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Dr8vo67v.js",
 "./assets/change-order-DR7g7eGB.js",
 "./assets/changelog-JCG6CUor.js",
 "./assets/cnc-Cj0EWNnM.js",
 "./assets/commands-D2fWLYKe.js",
 "./assets/commands-kJ2Ymf_5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-Cnkwb8gA.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CKZQcQLX.js",
 "./assets/engine-BYZBh50D.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bak0ACmr.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-Bgfg8kdg.js",
 "./assets/index-DFI0JJTE.css",
 "./assets/index-zBA6Ldl-.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DRUwd_1L.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Cd9KTqCd.js",
 "./assets/model-DorRyYdh.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CBQ2vIxF.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-C3c6rtSK.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-B9K3yXjV.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BzMNXF7J.js",
 "./assets/plugins-DkUvHTZQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CY9VYYhE.js",
 "./assets/price-book-DD8eTg0S.js",
 "./assets/priceBookStore-ESIxk3qi.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BGevkYN8.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BqlXB1y2.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CYzWjHHW.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bnta55TT.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C9dEf3cu.js",
 "./assets/sketchExport-Do2WFHfT.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-zEe57Oet.js",
 "./assets/syncRun-DsyglpdU.js",
 "./assets/syncStatus-CbLS8CTs.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B0_dXjkt.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-1ibj0Znf.js",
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
