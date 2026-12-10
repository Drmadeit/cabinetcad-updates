// CabinetCAD 0.7.127: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.127-1d987223";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-5FhL0mpr.js",
 "./assets/AccessoryPicker-drArDFWj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DD0vTSZq.js",
 "./assets/ArrangeTools-BTQiv5kr.js",
 "./assets/AssistantPanel-DOP7LqEK.js",
 "./assets/BackupPlace-BkjVQV0Z.js",
 "./assets/BallparkDialog-mg_fAx9v.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-2nV7VFU8.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D2dtxfr9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CRYTUkag.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-7SYOQnCv.js",
 "./assets/CabinetDrawing-xiU8fEt5.js",
 "./assets/CabinetParts-BDCMtH3z.js",
 "./assets/CadImport-QXBPb-0N.js",
 "./assets/CarveDialog-DY6cCNXt.js",
 "./assets/CheatSheet-B8s7PSLq.js",
 "./assets/CncPanel-CM1Uc2sP.js",
 "./assets/CncQuoteDialog-B-vPaBrP.js",
 "./assets/CommandBox-CXj61AQC.js",
 "./assets/CommunityPanel-BMRBuS5b.js",
 "./assets/CutListView-K_sn4uAH.js",
 "./assets/CutViewer-BJEveNjW.js",
 "./assets/DrawerBoxPage-0-Ugg_o5.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-D1M3GdDM.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CMvr60vK.js",
 "./assets/FeatureMenu-BHiLYtMz.js",
 "./assets/FitDialog-T6gJeBDS.js",
 "./assets/FixtureCard-DNIUB_Td.js",
 "./assets/FridgePanelDialog-D3oUBpuM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BoWh-G1m.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DgIMSEMc.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BiRwcTOC.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bd6LftWz.js",
 "./assets/JobDetailsBox-W0piTDGw.js",
 "./assets/LabelSheets-B1CLqM7a.js",
 "./assets/MachineSetup-0ZL5pFFF.js",
 "./assets/MatchOverlay-CZfVzTER.js",
 "./assets/MaterialSwap-CXbCSuRE.js",
 "./assets/MeasureRoom-IJP_RDho.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DGiMXqaE.js",
 "./assets/MoneyViews-DUChON6I.js",
 "./assets/NotComplete-OCB40zht.js",
 "./assets/OrdersView-DM5BqlOs.js",
 "./assets/PartPicture-CQRqNyCC.js",
 "./assets/PatternDialog-BOeIvTrJ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-GkudDF-1.js",
 "./assets/PurchasePanel-D1YcrUbW.js",
 "./assets/QuoteDialog-g84N5XAO.js",
 "./assets/ReportDialog-CzepDW5E.js",
 "./assets/RevisionsPanel-D3ef-8UX.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-SF67wISy.js",
 "./assets/RoomPanel-D1v6Yg6S.js",
 "./assets/RoomPlan-rU0LgcMy.js",
 "./assets/RunSheets-C9clfM93.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CHwjjodr.js",
 "./assets/SetUpCnc-DKLNKG38.js",
 "./assets/ShapeCard-D16AVYlw.js",
 "./assets/ShapeMark-l9gdBJsz.js",
 "./assets/ShopDrawingsDialog-DzmUR-fW.js",
 "./assets/ShopFloor-D7tsFjsC.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CXooiays.js",
 "./assets/SignOffDialog-BwOAg3yJ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BUiQZW16.js",
 "./assets/TallDoorsDialog-DKL8FV_0.js",
 "./assets/WallEditor-CMYBLnsz.js",
 "./assets/WallElevation-CapIaiKQ.js",
 "./assets/WeekView-Cc6wrEqw.js",
 "./assets/WhatYouMake-Ci_0hej-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CkgmSSng.js",
 "./assets/backupRun-DKnJsVJg.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Cl6P7MVc.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CXODebbF.js",
 "./assets/change-order-D8Ye3nUF.js",
 "./assets/changelog-CihEx2NK.js",
 "./assets/cnc-DdE2OpT9.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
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
 "./assets/drawnStockNow-JU2gWyhW.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BPPKfSQq.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-wXTod3Z0.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-CA-tx3Qp.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dnnimpg0.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DyqE95bV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BU-3acXn.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BJtBdiSt.js",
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
 "./assets/plugins-BwfwQI1-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dab9-r6T.js",
 "./assets/price-book-C-4nIIrb.js",
 "./assets/priceBookStore-nHA96ENR.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bz7p8_DB.js",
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
 "./assets/shopViews-CMyWeHUj.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport--OWDv08C.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bczaa-2F.js",
 "./assets/syncRun-DeTQVXNb.js",
 "./assets/syncStatus-jKg8WOPw.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-3OtDavg4.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BinXIISd.js",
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
