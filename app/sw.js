// CabinetCAD 0.6.90: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.90-ab394735";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-tWt6wr-l.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccessoryPicker-lYBotza7.js",
 "./assets/AccountPlace-CCGGf-q_.js",
 "./assets/ArrangeTools-CWUMKom4.js",
 "./assets/AssistantPanel-DR6MlNhj.js",
 "./assets/BackupPlace-C47XCCsJ.js",
 "./assets/BallparkDialog-DPC3i-ez.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CROEE0Yb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BWR_-1eU.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-CFEjOSNQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BDl1MugU.js",
 "./assets/CabinetDrawing-Cel72fPW.js",
 "./assets/CabinetParts-k9PP-nSo.js",
 "./assets/CadImport-DaryJI3X.js",
 "./assets/CarveDialog-Cl-dcwfV.js",
 "./assets/CheatSheet-smW6NBZH.js",
 "./assets/CncPanel-CFpJz5wY.js",
 "./assets/CommandBox-BBUX4pHr.js",
 "./assets/CommunityPanel-CG_ZWpBf.js",
 "./assets/CutListView-B0u48RP4.js",
 "./assets/CutViewer-itvoijQF.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-PV8r7KEF.js",
 "./assets/DrawingSet-BNvaaS1r.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B8C7L4aH.js",
 "./assets/FeatureMenu-DpMh4c4W.js",
 "./assets/FitDialog-ohKWzKe2.js",
 "./assets/FixtureCard-BrawaI1Q.js",
 "./assets/FridgePanelDialog-BP0iqGrh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CbfXFLeg.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodPage-fwAH-R1d.js",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-vpb9IqLD.js",
 "./assets/InteriorEditor-C2pcz95L.js",
 "./assets/JobDetailsBox-D8XlDpMw.js",
 "./assets/LabelSheets-AYe2QqEH.js",
 "./assets/MachineSetup-muJtH_Fm.js",
 "./assets/MatchOverlay-CM-SnHBc.js",
 "./assets/MaterialSwap-jKyaCFL4.js",
 "./assets/MeasureRoom-DpUs59bt.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CqCN7XlE.js",
 "./assets/NotComplete-DCy2mpsz.js",
 "./assets/OrdersView-ZZf9HYmQ.js",
 "./assets/PartPicture-Bno5uoRQ.js",
 "./assets/PatternDialog-Cfx7Ol0f.js",
 "./assets/Photos-6qwxup54.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-D4GNbqKc.js",
 "./assets/QuoteDialog-DuQ2g3Gi.js",
 "./assets/ReportDialog-CzXBlk83.js",
 "./assets/RevisionsPanel-BrP6b9Ig.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CTMFgwcT.js",
 "./assets/RoomPanel-PC0inHVT.js",
 "./assets/RoomPlan-AENgXaUP.js",
 "./assets/RunSheets-CaHcVJgQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ZWStbZMZ.js",
 "./assets/SetUpCnc-tNbV-NXC.js",
 "./assets/ShapeCard-C-jua8A_.js",
 "./assets/ShapeMark-C-37iot5.js",
 "./assets/ShopDrawingsDialog-BxsSUVsy.js",
 "./assets/ShopFloor-BqO4oqnR.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-hNsZAic6.js",
 "./assets/SignOffDialog-BUlnQFNq.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-bTueCIdE.js",
 "./assets/TallDoorsDialog-CWfp2Q5m.js",
 "./assets/WallEditor-BsEA6atB.js",
 "./assets/WallElevation-B0hZO8PL.js",
 "./assets/WeekView-CmG6tu5X.js",
 "./assets/WhatYouMake-Dm8XO4xG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-1RUDwSPg.js",
 "./assets/backupRun-DExlEWOZ.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-dWSdexBO.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-uh08y-xY.js",
 "./assets/change-order-9BCTLczQ.js",
 "./assets/changelog-qKxzlAF5.js",
 "./assets/cnc-qP8ZGNHt.js",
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
 "./assets/drawnStockNow-Bm5AsJjQ.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-svscE37E.js",
 "./assets/index-DOeG6-4B.css",
 "./assets/index-agWbtqeb.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B4dAtfgx.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BWccmSO1.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-2nDiURUw.js",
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
 "./assets/plugins-D-L8gN6q.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DyZxJ9rM.js",
 "./assets/price-book-bwK91R9P.js",
 "./assets/priceBookStore-CqaWWDRp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bref7Iw2.js",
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
 "./assets/shopViews-iX8P2ABj.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CvNo8Tu6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CjnAGOrE.js",
 "./assets/syncRun-BHyUVSGt.js",
 "./assets/syncStatus-BMct-cnQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CX_s0Diu.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D1y3eOQJ.js",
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
