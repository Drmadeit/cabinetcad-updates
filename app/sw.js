// CabinetCAD 0.7.134: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.134-eef85bb7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-a35ejAaD.js",
 "./assets/AccessoryPicker-B-a4-ZVw.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DEkXOmEd.js",
 "./assets/ArrangeTools-BxT3Uaed.js",
 "./assets/AssistantPanel-enAbvit8.js",
 "./assets/BackupPlace-KCu2zdYl.js",
 "./assets/BallparkDialog-CX8vHQSr.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B75WgiAa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-GggF7u5r.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CoR44auK.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DT1Bq2k0.js",
 "./assets/CabinetDrawing-MAK8XlLY.js",
 "./assets/CabinetParts-C0rxFmtn.js",
 "./assets/CadImport-u5cVmOOI.js",
 "./assets/CarveDialog-DjNErwej.js",
 "./assets/CheatSheet-B7Vu5kYJ.js",
 "./assets/CncPanel-j41bmFb2.js",
 "./assets/CncQuoteDialog-BLdKH6G8.js",
 "./assets/CommandBox-DvF2IXsX.js",
 "./assets/CommunityPanel-D7dCU1qD.js",
 "./assets/CutListView-B3lA1qY8.js",
 "./assets/CutViewer-CK7YuNi0.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Dj2_by3b.js",
 "./assets/DrawingSet-DP8Pxxwa.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-AYeCzKun.js",
 "./assets/FeatureMenu-FaHoJai8.js",
 "./assets/FitDialog-Bf1WpSQM.js",
 "./assets/FixtureCard-CfT6d21q.js",
 "./assets/FridgePanelDialog-D67SiCmh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_I8dKMj.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-j7PcNH6i.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-B2Uwjg2J.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-dXagUNIe.js",
 "./assets/JobDetailsBox-DLqZ3o_t.js",
 "./assets/LabelSheets-B5eylY2Z.js",
 "./assets/MachineSetup-C6QQgGy5.js",
 "./assets/MatchOverlay-DHvMkqLh.js",
 "./assets/MaterialSwap-BjS_nTA4.js",
 "./assets/MeasureRoom-BKWEqwdf.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-K1R4q0-j.js",
 "./assets/MoneyViews-DkUDFfY1.js",
 "./assets/NotComplete-D_zdp1Ds.js",
 "./assets/OrdersView-CpZmY2wz.js",
 "./assets/PartPicture-O1dLXnkP.js",
 "./assets/PatternDialog-CqcDq3t4.js",
 "./assets/Photos-B0cfHIMT.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-LQcYMsr8.js",
 "./assets/QuoteDialog-CgYy1QK1.js",
 "./assets/ReportDialog-Cn6JdvZW.js",
 "./assets/RevisionsPanel-DBHGPo1j.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CpJiRqxD.js",
 "./assets/RoomPanel-C8H22Ign.js",
 "./assets/RoomPlan--YwKM2lq.js",
 "./assets/RunSheets-DJg4b81t.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-0Pl3ZAwH.js",
 "./assets/SetUpCnc-fSfZUyRL.js",
 "./assets/ShapeCard-o0978Nm3.js",
 "./assets/ShapeMark-DrJ7DOw_.js",
 "./assets/ShopDrawingsDialog-C5cfZIFt.js",
 "./assets/ShopFloor-CDklrXJI.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-O6TAqWPY.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-pX29yeE_.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CREBxq-9.js",
 "./assets/TallDoorsDialog-yuO5MLGb.js",
 "./assets/WallEditor-D4gwckLy.js",
 "./assets/WallElevation-DK4n1Qh4.js",
 "./assets/WeekView-8LIW3U6N.js",
 "./assets/WhatYouMake-CO7_CeHs.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-TsbLc0LT.js",
 "./assets/backupRun-BWXJzAvI.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BzHGDSG0.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Tte9CmQt.js",
 "./assets/change-order-D8USolIV.js",
 "./assets/changelog-B8ms__sI.js",
 "./assets/cnc-BhWqqHM3.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B4K8LiaZ.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C3NwDQc9.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DGIF_s8d.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-CB1-_kg-.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Di5QbUul.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BW6Hyzvm.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Cw5_bGkd.js",
 "./assets/outlinesOut-CTYoeIxg.js",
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
 "./assets/plugins-bVscXbq0.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BDbMm7CP.js",
 "./assets/price-book-CQNtxWL2.js",
 "./assets/priceBookStore-BQaMw0iM.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-De4jNQcm.js",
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
 "./assets/shopViews-Cv5mkwlS.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-AmWwc1t0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-fxo2TgCC.js",
 "./assets/syncRun-CJ-nnoKP.js",
 "./assets/syncStatus-DJ7DRcVB.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BV9Udd1s.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CfoLy7qa.js",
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
