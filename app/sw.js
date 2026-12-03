// CabinetCAD 0.7.21: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.21-1c566459";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bbve4fRh.js",
 "./assets/AccessoryPicker-BNVg4YmN.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DKEPviw6.js",
 "./assets/ArrangeTools-D324rB3U.js",
 "./assets/AssistantPanel-DzTnOKLz.js",
 "./assets/BackupPlace-pPV4dp3F.js",
 "./assets/BallparkDialog-CTCRYSq5.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BlO-vkST.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dy1EsSm1.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DAhKc_6c.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-COldfyDO.js",
 "./assets/CabinetDrawing-BY2u4iP0.js",
 "./assets/CabinetParts-5e5gzf0v.js",
 "./assets/CadImport-FTSJQkUS.js",
 "./assets/CarveDialog-DVHt1QWo.js",
 "./assets/CheatSheet-fnPr28Z5.js",
 "./assets/CncPanel-C-TcHnQ7.js",
 "./assets/CncQuoteDialog-YehblQX7.js",
 "./assets/CommandBox-BqHv2eID.js",
 "./assets/CommunityPanel-BlbRw0aR.js",
 "./assets/CutListView-beNx7S2C.js",
 "./assets/CutViewer-DwDta5NA.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DN3YIBA1.js",
 "./assets/DrawingSet-yrjW_bk9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B5fupXfO.js",
 "./assets/FeatureMenu-SmvqWLGe.js",
 "./assets/FitDialog-Cg6qg5Ey.js",
 "./assets/FixtureCard-C1Ynd2Qq.js",
 "./assets/FridgePanelDialog-Btc0sUMK.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cxan1sx-.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-gS2g3uDp.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-8aAiyvP6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CJfssuKH.js",
 "./assets/JobDetailsBox-BccbqAtu.js",
 "./assets/LabelSheets-BEJEsc96.js",
 "./assets/MachineSetup-B0nWvaRb.js",
 "./assets/MatchOverlay-Bk63wWEd.js",
 "./assets/MaterialSwap-Bk1YmxEi.js",
 "./assets/MeasureRoom-DoP8Dlfz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dz92G0SK.js",
 "./assets/MoneyViews-DVzyuRBA.js",
 "./assets/NotComplete-u-W6K1-s.js",
 "./assets/OrdersView-Cd8lDw9a.js",
 "./assets/PartPicture-BvYl3X3L.js",
 "./assets/PatternDialog-Dm7h0D1P.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-mwvpvDvl.js",
 "./assets/PurchasePanel-CHcHybiH.js",
 "./assets/QuoteDialog-DOtP30RG.js",
 "./assets/ReportDialog-DPzufRce.js",
 "./assets/RevisionsPanel-BIcO3KR5.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BxUT9QlM.js",
 "./assets/RoomPanel-Dn5Dch-1.js",
 "./assets/RoomPlan-e--PZNrX.js",
 "./assets/RunSheets-DUGhGAdF.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BVhjnBFz.js",
 "./assets/SetUpCnc-0nKmVZ1R.js",
 "./assets/ShapeCard-CWW3n1cv.js",
 "./assets/ShapeMark-B6zNxMY4.js",
 "./assets/ShopDrawingsDialog-uDuiDPCi.js",
 "./assets/ShopFloor-DAaXGl2c.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B7H3qtQ0.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CIly4ltH.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-ClDeyBGq.js",
 "./assets/TallDoorsDialog-Ddwh9UhB.js",
 "./assets/WallEditor-D-65aWOQ.js",
 "./assets/WallElevation-JEHQSyQ_.js",
 "./assets/WeekView-DPVRwRcF.js",
 "./assets/WhatYouMake-suquhLDv.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-TiSZFKq4.js",
 "./assets/backupRun-C1-Q0bBC.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-DW0nyanP.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D1c6DPoe.js",
 "./assets/change-order-jF6YKAF9.js",
 "./assets/changelog-9GMjVXkz.js",
 "./assets/cnc-DqYLfpNv.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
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
 "./assets/drawnStockNow-D-d4HJzJ.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BKNWTyNk.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-HO4M7M1l.js",
 "./assets/index-CJAy9E-G.css",
 "./assets/index-VOhTs13_.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-L-7uLFiO.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-hTqmg8GD.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BCDstIvn.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BuJlc1zY.js",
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
 "./assets/plugins-DvGoUk5e.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DRU2PYG3.js",
 "./assets/price-book-Cgo7nB7A.js",
 "./assets/priceBookStore-Dajly-Vm.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bz9I7XSd.js",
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
 "./assets/shopViews-Z5VOuwrH.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DDnCAlmU.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Ck_X0eyg.js",
 "./assets/syncRun-BK2Zo__g.js",
 "./assets/syncStatus-Z5rZB8nP.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DkcaIB71.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CLJ6Z5S9.js",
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
