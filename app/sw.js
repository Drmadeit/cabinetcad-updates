// CabinetCAD 0.7.8: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.8-447b2d1c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BQoaaEnz.js",
 "./assets/AccessoryPicker-D6EiHZzv.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-pbM_fQe_.js",
 "./assets/ArrangeTools-BZYNZX-D.js",
 "./assets/AssistantPanel-R4mg3z3g.js",
 "./assets/BackupPlace-Bjqb-EG-.js",
 "./assets/BallparkDialog-DzFO10ec.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D76t6EzY.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CzkR_BFQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C5xluoYM.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-O4LMzskl.js",
 "./assets/CabinetDrawing-Dy2Y7UFp.js",
 "./assets/CabinetParts-DgiO9jOn.js",
 "./assets/CadImport-WnKlJOgm.js",
 "./assets/CarveDialog-_amrvI27.js",
 "./assets/CheatSheet-CoMvabCq.js",
 "./assets/CncPanel-BiWUtmxI.js",
 "./assets/CncQuoteDialog-Bu_qKQSb.js",
 "./assets/CommandBox-CRnlCYh3.js",
 "./assets/CommunityPanel-DRABtU35.js",
 "./assets/CutListView-DXLtRFAa.js",
 "./assets/CutViewer-BtfE0-3l.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Dogjqo3F.js",
 "./assets/DrawingSet-DbmQwcR-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BdyZO2Br.js",
 "./assets/FeatureMenu-BConmcK7.js",
 "./assets/FitDialog-Bf3Ir5GB.js",
 "./assets/FixtureCard-KC2X5XPQ.js",
 "./assets/FridgePanelDialog-C46g8G4l.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CEUmXy35.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CzntnJ86.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-BjlLUEzT.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DtHnq4dC.js",
 "./assets/JobDetailsBox-D83wj4XN.js",
 "./assets/LabelSheets-BqfDwDoE.js",
 "./assets/MachineSetup-DqumGwec.js",
 "./assets/MatchOverlay-BXNWdjdM.js",
 "./assets/MaterialSwap-DtEarC0F.js",
 "./assets/MeasureRoom-DIip04nn.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DkHnRxZU.js",
 "./assets/MoneyViews--ZaPZ5ee.js",
 "./assets/NotComplete-DBRoFkG7.js",
 "./assets/OrdersView-BtUROnj5.js",
 "./assets/PartPicture-uAfefRga.js",
 "./assets/PatternDialog-DrTmE1xo.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-c3nCsXf0.js",
 "./assets/PurchasePanel-Dzg8iiGw.js",
 "./assets/QuoteDialog-C6GsKjGl.js",
 "./assets/ReportDialog-BntFfxsR.js",
 "./assets/RevisionsPanel-0DR-JxRU.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BhW1aCsB.js",
 "./assets/RoomPanel-BtQQEgLC.js",
 "./assets/RoomPlan-w2k8pXWL.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-lZGgQN8E.js",
 "./assets/SawPlanView-C2UBUZpy.js",
 "./assets/SetUpCnc-CioidcbE.js",
 "./assets/ShapeCard-HEY65xz4.js",
 "./assets/ShapeMark-Cd-cXO2D.js",
 "./assets/ShopDrawingsDialog-DLJZEewl.js",
 "./assets/ShopFloor-DYF0zzT6.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-3tp_8q76.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dhi1M1li.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BOXUL2VF.js",
 "./assets/TallDoorsDialog-ByfIRA5b.js",
 "./assets/WallEditor-CY90-i8A.js",
 "./assets/WallElevation-DuRG8427.js",
 "./assets/WeekView-a8bT21V_.js",
 "./assets/WhatYouMake-CUqMXuyT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DBgAsCLR.js",
 "./assets/backupRun-FHjv4fFe.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BmGZ-urr.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CjMX7ANK.js",
 "./assets/change-order-BUEe7tgl.js",
 "./assets/changelog-DIPD8R9R.js",
 "./assets/cnc-DcIh3Ygf.js",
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
 "./assets/drawnStockNow-BvHjWQDx.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BoAFVEMG.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-CBZrIvlc.js",
 "./assets/index-DqAEVYnH.css",
 "./assets/index-Mzh4J6_g.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BFXmNTFZ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DlcsW4bm.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DZCd9f-l.js",
 "./assets/outlinesOut-B5Kn5Hj8.js",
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
 "./assets/plugins-DKkYZ9mj.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-AKtHMbJm.js",
 "./assets/price-book-DVt4hvlS.js",
 "./assets/priceBookStore-D-7_k4r2.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DM4z9DY-.js",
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
 "./assets/shopViews-C2BVhQbO.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-C1IFgQea.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BSnEO5GQ.js",
 "./assets/syncRun-BtHXDtzd.js",
 "./assets/syncStatus-Daejv4WU.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CE4Ldpya.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DvESZjF7.js",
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
