// CabinetCAD 0.7.91: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.91-0d5705ba";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-w8OO0Jth.js",
 "./assets/AccessoryPicker-C7rjRrrj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cw2dmPrr.js",
 "./assets/ArrangeTools-9wveRflK.js",
 "./assets/AssistantPanel-DSXePFFA.js",
 "./assets/BackupPlace-D3lyW6x5.js",
 "./assets/BallparkDialog-Bgdr02xB.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-HOL9vi3u.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BQd-KKSz.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-wGnAnclm.js",
 "./assets/BuiltInDialog-B0qfP9Y4.js",
 "./assets/CabinetDrawing-D8s6BW4L.js",
 "./assets/CabinetParts-BKfsUK-U.js",
 "./assets/CadImport-DJJboa_U.js",
 "./assets/CarveDialog-DyvoMVPS.js",
 "./assets/CheatSheet-Ca9WBJRJ.js",
 "./assets/CncPanel-D7K5my2d.js",
 "./assets/CncQuoteDialog-B7nBVUWo.js",
 "./assets/CommandBox-CGK9MsYc.js",
 "./assets/CommunityPanel-pRKBWMj_.js",
 "./assets/CutListView-eGqjESPi.js",
 "./assets/CutViewer-C29b3Bgw.js",
 "./assets/DrawerBoxPage-BqAHD8uJ.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-AwQHX8fB.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CpISc1x5.js",
 "./assets/FeatureMenu-B3JzxP_A.js",
 "./assets/FitDialog-CYZwZsYE.js",
 "./assets/FixtureCard-BKj7secn.js",
 "./assets/FridgePanelDialog-oGvVOmWj.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Buhkjtb8.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DqiOYSsT.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-C-VICnZJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C_oxsimR.js",
 "./assets/JobDetailsBox-D10XdJEB.js",
 "./assets/LabelSheets-bRYAJRtU.js",
 "./assets/MachineSetup-Co3lYXgw.js",
 "./assets/MatchOverlay-tyTxNhHx.js",
 "./assets/MaterialSwap-CPLGkoM2.js",
 "./assets/MeasureRoom-BdLokM8e.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-eyXCOydu.js",
 "./assets/MoneyViews-biwSrqU4.js",
 "./assets/NotComplete-DsB_r4jS.js",
 "./assets/OrdersView-Byaa2elE.js",
 "./assets/PartPicture-Bf_2iU-8.js",
 "./assets/PatternDialog-k2yG5_gf.js",
 "./assets/Photos-5Cb1Cjtb.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DdV6D_QR.js",
 "./assets/QuoteDialog-DfwfFqv4.js",
 "./assets/ReportDialog-Dra7TXDG.js",
 "./assets/RevisionsPanel-CId8SlE9.js",
 "./assets/Room3D-1GbivID7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-GNkK17f3.js",
 "./assets/RoomPlan-CvimiQeI.js",
 "./assets/RunSheets-CX3vEaPi.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DgtK7dxz.js",
 "./assets/SetUpCnc-DX_NcrXw.js",
 "./assets/ShapeCard-B_rTq-Ar.js",
 "./assets/ShapeMark-2wHYj7Ov.js",
 "./assets/ShopDrawingsDialog-Z-Tpe8lT.js",
 "./assets/ShopFloor-DwGMLwHI.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BW5utTb9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-XBAT7kt7.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BERC6iwb.js",
 "./assets/TallDoorsDialog-snj9Evsz.js",
 "./assets/WallEditor-leHoJ-OA.js",
 "./assets/WallElevation-D-qLXA8n.js",
 "./assets/WeekView-BNA5zjIA.js",
 "./assets/WhatYouMake-lh-opkHT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BGFNRmSz.js",
 "./assets/backupRun-Cn_5b8X3.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DBc_4MTh.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D8v1EG5I.js",
 "./assets/change-order-0w8UlR1d.js",
 "./assets/changelog-kNP4vexO.js",
 "./assets/cnc-DV7FufBA.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-clIly4d5.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BCiUvZa0.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-3A5b0bKD.js",
 "./assets/index-BVCIOcxo.css",
 "./assets/index-DM0x9fVg.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cr2a2dQ8.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-C8JX5IK5.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-FRLmeN9_.js",
 "./assets/outlinesOut-Cqmo6IQB.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-lc-0zoLi.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B-caVFji.js",
 "./assets/price-book-Ctl05Ykm.js",
 "./assets/priceBookStore-Ctoa2czX.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DL7sIdsV.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-C_9uLZNS.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CT0eimEH.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BF-xqXBe.js",
 "./assets/syncRun-JG-AUOCq.js",
 "./assets/syncStatus-BKc73221.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BiMeVV0A.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DyZ-Sk8F.js",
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
