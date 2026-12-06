// CabinetCAD 0.7.47: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.47-e422e1e8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DEhivmrJ.js",
 "./assets/AccessoryPicker-DVBoRPZp.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CcY4k0qK.js",
 "./assets/ArrangeTools-Baues9e2.js",
 "./assets/AssistantPanel-zgFkUgIf.js",
 "./assets/BackupPlace-B98r0VmF.js",
 "./assets/BallparkDialog-OKqF1tVp.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BAMXUrxa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BdKq0kQJ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-op9-VwtL.js",
 "./assets/BuiltInDialog-CXPKp3-f.js",
 "./assets/CabinetDrawing-BnQ1i1dO.js",
 "./assets/CabinetParts-ZILfg8vR.js",
 "./assets/CadImport-BYR3g1QZ.js",
 "./assets/CarveDialog-Du1zp9Y5.js",
 "./assets/CheatSheet-5GNuhMxU.js",
 "./assets/CncPanel-DHdbvszG.js",
 "./assets/CncQuoteDialog-DCHMETsw.js",
 "./assets/CommandBox-CmaXoSEV.js",
 "./assets/CommunityPanel-D5M_BPZk.js",
 "./assets/CutListView-yH0LrXgr.js",
 "./assets/CutViewer-tt1q7h0o.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DT65F9de.js",
 "./assets/DrawingSet-6vzbGe4w.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CMglkt3f.js",
 "./assets/FeatureMenu-BBpxPbzo.js",
 "./assets/FitDialog-HLnSqNbH.js",
 "./assets/FixtureCard-CLFbmJa1.js",
 "./assets/FridgePanelDialog-D165feWM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CQ6iXK9l.js",
 "./assets/HoodPage-BEqv0ULq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-BMBiXu5Y.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-B-R0lir4.js",
 "./assets/JobDetailsBox-CrHtDVXF.js",
 "./assets/LabelSheets-BdZakg-V.js",
 "./assets/MachineSetup-VidLlCZZ.js",
 "./assets/MatchOverlay-Dqe2MKSL.js",
 "./assets/MaterialSwap-B3nr0iMf.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-vTM1I5Hh.js",
 "./assets/Model3D-BMPUHTRr.js",
 "./assets/MoneyViews-BabsNdeW.js",
 "./assets/NotComplete-Dg9YLLz1.js",
 "./assets/OrdersView-DZ5dzFbm.js",
 "./assets/PartPicture-DXgvt5AF.js",
 "./assets/PatternDialog-ZStj75mz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BiHyobHV.js",
 "./assets/PurchasePanel-Ck8pD9DK.js",
 "./assets/QuoteDialog-CMi88Hd1.js",
 "./assets/ReportDialog-BrMlyloU.js",
 "./assets/RevisionsPanel-i42jB4Q3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DKdnbJkP.js",
 "./assets/RoomPanel-DQ6NKykZ.js",
 "./assets/RoomPlan-B0klVSsD.js",
 "./assets/RunSheets-CaODObAH.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DDtbtSyO.js",
 "./assets/SetUpCnc-D5gzFMZK.js",
 "./assets/ShapeCard-BpmUqZxD.js",
 "./assets/ShapeMark-CL6a0dpo.js",
 "./assets/ShopDrawingsDialog-DKSnRJZj.js",
 "./assets/ShopFloor-Div87Z_z.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-C1RPWjA2.js",
 "./assets/SignOffDialog-BBnJt7gC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CwJiRflt.js",
 "./assets/TallDoorsDialog-N7TxHZ9C.js",
 "./assets/WallEditor-ws3LzRuV.js",
 "./assets/WallElevation-BEcBGrRl.js",
 "./assets/WeekView-x3HkcOGo.js",
 "./assets/WhatYouMake-p95daVZ7.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DASzFQWr.js",
 "./assets/backupRun-ZFyEd1Nj.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-PJMWxUcO.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Bh52vl6B.js",
 "./assets/change-order-WyqsPRjq.js",
 "./assets/changelog-BMQiHHWM.js",
 "./assets/cnc-DqsGDDt_.js",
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
 "./assets/drawnStockNow-i-JikeEd.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-n76yyc5s.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DZsvg-ac.js",
 "./assets/index-BMaCGpS9.js",
 "./assets/index-Bio0qtY3.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cf8WZGu_.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-tQjg1kI4.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DYnErouM.js",
 "./assets/outlinesOut-BAFAjLAD.js",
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
 "./assets/plugins-D5Wwl8sQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DTdAF01E.js",
 "./assets/price-book-B-hTZZoy.js",
 "./assets/priceBookStore-BoQNMDhV.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Car7YjKe.js",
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
 "./assets/shopViews-BuEv3rnK.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-Cm_7e0VE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C2c55UG2.js",
 "./assets/syncRun-BUzaVEEM.js",
 "./assets/syncStatus-DaMFxPKY.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-pmNdzcQI.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-De-UoHer.js",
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
