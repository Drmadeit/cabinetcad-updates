// CabinetCAD 0.7.73: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.73-6aad580a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B7NvyyMP.js",
 "./assets/AccessoryPicker-BKQ4nKwN.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DiiC4NPq.js",
 "./assets/ArrangeTools-B4lk_U3y.js",
 "./assets/AssistantPanel-DSVHAxlj.js",
 "./assets/BackupPlace-DtXiA2lG.js",
 "./assets/BallparkDialog-CvAivs9T.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DW2HD230.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CuprZFOR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-De-vPMzo.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-spo08NWX.js",
 "./assets/CabinetDrawing-CoaASELL.js",
 "./assets/CabinetParts-LzLZTQC1.js",
 "./assets/CadImport-Bc2NpLlj.js",
 "./assets/CarveDialog-DzVqmozf.js",
 "./assets/CheatSheet-BwIfhy9_.js",
 "./assets/CncPanel-DGR-uuI_.js",
 "./assets/CncQuoteDialog-CUbGFzFw.js",
 "./assets/CommandBox-DrEaCVS2.js",
 "./assets/CommunityPanel-CvcLCDyu.js",
 "./assets/CutListView-CiK0OOYi.js",
 "./assets/CutViewer-II6ZxnS-.js",
 "./assets/DrawerBoxPage-BTfBfopR.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-1I3ypvp2.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DAUw7w4o.js",
 "./assets/FeatureMenu-qyLqagXe.js",
 "./assets/FitDialog-De8ABKzK.js",
 "./assets/FixtureCard-CXN-tW8l.js",
 "./assets/FridgePanelDialog-BFqHpI9-.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cp2gmKV9.js",
 "./assets/HoodPage-CX4hBvUw.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-BDY5dPaI.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CS-k3oqk.js",
 "./assets/JobDetailsBox-B7vdtEo2.js",
 "./assets/LabelSheets--jtF3SJ_.js",
 "./assets/MachineSetup-ByvyjEHV.js",
 "./assets/MatchOverlay-BeB-Bbnk.js",
 "./assets/MaterialSwap-9Bk4sSzA.js",
 "./assets/MeasureRoom-BljHRaqC.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DJT11-te.js",
 "./assets/MoneyViews-CNi_SZUJ.js",
 "./assets/NotComplete-CEzxdFAh.js",
 "./assets/OrdersView-Czl_HOql.js",
 "./assets/PartPicture-Bj6WcVqW.js",
 "./assets/PatternDialog-DOcA0no9.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DtQ3RtBd.js",
 "./assets/PurchasePanel-BU7q57lZ.js",
 "./assets/QuoteDialog-D2z7F6Gd.js",
 "./assets/ReportDialog-B45N5R-W.js",
 "./assets/RevisionsPanel-D_1z9tbs.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-bGlZBatd.js",
 "./assets/RoomPanel-oa7dgFNv.js",
 "./assets/RoomPlan-DOHHcNBs.js",
 "./assets/RunSheets-Cc3i8Kuu.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D6l65aQ-.js",
 "./assets/SetUpCnc-D1TNgnKW.js",
 "./assets/ShapeCard-heWh2cdZ.js",
 "./assets/ShapeMark-C11stJuk.js",
 "./assets/ShopDrawingsDialog-Dg1X5KSx.js",
 "./assets/ShopFloor-DWvZrK9P.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B9fUv3bC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CmSmwQvF.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DqOWcsWs.js",
 "./assets/TallDoorsDialog-DiwCfiIH.js",
 "./assets/WallEditor-Bfuu5psW.js",
 "./assets/WallElevation-C2Ea7kpQ.js",
 "./assets/WeekView-Bnl7SftP.js",
 "./assets/WhatYouMake-CE8BLDSz.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CKLsD6pY.js",
 "./assets/backupRun-CCxHeF_E.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-B2dn_rSN.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BDGXpdqw.js",
 "./assets/change-order-DPx6qoUk.js",
 "./assets/changelog-CXeH19H3.js",
 "./assets/cnc-CRjFi-4q.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C7azSYFJ.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-lAi0dSpU.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-DQLm1Q5f.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/index-SPcDyvOK.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BbKMXzdZ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BpbGuA4G.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DtBqmbyM.js",
 "./assets/outlinesOut--HsLzHYN.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DMcK2ArL.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BAPcHuao.js",
 "./assets/price-book-B4_W63hl.js",
 "./assets/priceBookStore-DAiYOwkL.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CAZ5GGOB.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-B1kTRelf.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-BGl_-MXF.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dp_dQK38.js",
 "./assets/syncRun-Cyp6lSEj.js",
 "./assets/syncStatus-DprYSIyz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B9ld0sAA.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-6ezx7RvL.js",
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
