// CabinetCAD 0.7.99: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.99-1dfa176c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-ByzBd-Nm.js",
 "./assets/AccessoryPicker-CEFTa7Nk.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D4os0VyX.js",
 "./assets/ArrangeTools-uCNNln1w.js",
 "./assets/AssistantPanel-B9FXaQBs.js",
 "./assets/BackupPlace-DYU-RICY.js",
 "./assets/BallparkDialog-_cmWXK2M.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C0nqecsC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DL23whL-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-D1Pnl_L-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DA0HMf8_.js",
 "./assets/CabinetDrawing-C_9NabkZ.js",
 "./assets/CabinetParts-BwGTMmVo.js",
 "./assets/CadImport-DFZjDHFU.js",
 "./assets/CarveDialog-CvKPRMc-.js",
 "./assets/CheatSheet-CgNFUA-x.js",
 "./assets/CncPanel-C1P98xbM.js",
 "./assets/CncQuoteDialog-BaM6RO0T.js",
 "./assets/CommandBox-CYuftMEl.js",
 "./assets/CommunityPanel-DOXpNMia.js",
 "./assets/CutListView-CU2vjAql.js",
 "./assets/CutViewer-DQ_kyoDS.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CRvbj449.js",
 "./assets/DrawingSet-E7bp7GKO.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-uQSaQ_Vl.js",
 "./assets/FeatureMenu-CWBMFfq7.js",
 "./assets/FitDialog-SiRgmw4R.js",
 "./assets/FixtureCard-CAz5LRuY.js",
 "./assets/FridgePanelDialog-CwGuIgwT.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DralZVEb.js",
 "./assets/HoodPage-6cTFLGz1.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dw0OGDYu.js",
 "./assets/InteriorEditor-B_vuZQYQ.js",
 "./assets/JobDetailsBox-BNSXn7Qv.js",
 "./assets/LabelSheets-DiZjnCNm.js",
 "./assets/MachineSetup-BD7ZA7HJ.js",
 "./assets/MatchOverlay-D8uUSFyl.js",
 "./assets/MaterialSwap-DyJM-cng.js",
 "./assets/MeasureRoom-9tePjCBN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-OWTb02NQ.js",
 "./assets/MoneyViews-ChsjZfYH.js",
 "./assets/NotComplete-D7yQdfbh.js",
 "./assets/OrdersView-C2tm3MQ5.js",
 "./assets/PartPicture-B4saXJXS.js",
 "./assets/PatternDialog-CBnl5S_R.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dsm_QIEg.js",
 "./assets/PurchasePanel-CTrT341G.js",
 "./assets/QuoteDialog-i6Uc6uvv.js",
 "./assets/ReportDialog-C7JTSHN6.js",
 "./assets/RevisionsPanel-Bmw4a9ha.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CbFDnib-.js",
 "./assets/RoomPanel-NOoHn9UT.js",
 "./assets/RoomPlan-BTtmJPdX.js",
 "./assets/RunSheets-CWEc_ERM.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B5SS4cDM.js",
 "./assets/SetUpCnc-CUIGXfgw.js",
 "./assets/ShapeCard-BNdXQqZa.js",
 "./assets/ShapeMark-DFQkrO72.js",
 "./assets/ShopDrawingsDialog-Blz67tKd.js",
 "./assets/ShopFloor-BqjU1yTM.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-2BWdrwpj.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dpq0kelY.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B1KVzq4u.js",
 "./assets/TallDoorsDialog-CGEX71Q3.js",
 "./assets/WallEditor-Dec7-Nhf.js",
 "./assets/WallElevation-k41lM6JB.js",
 "./assets/WeekView-D5vLt22o.js",
 "./assets/WhatYouMake-DSfIRt9E.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CrxjNy7I.js",
 "./assets/backupRun-CkUcPWr6.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BcqAHzQT.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CM5neenW.js",
 "./assets/change-order-DcZkcOvG.js",
 "./assets/changelog-Dh0QFlpb.js",
 "./assets/cnc-XcFnP-W1.js",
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
 "./assets/drawnStockNow-QXkThcVX.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BfWObvrr.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-kPRAywb3.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-Bz11DSSa.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CV3l_Plv.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Btr_nUhO.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DLwpNKac.js",
 "./assets/outlinesOut-Cn4icu1I.js",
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
 "./assets/plugins-Bz6wJyHI.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B-zXXD50.js",
 "./assets/price-book-DdiybGH_.js",
 "./assets/priceBookStore-CUuqEtoz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DpmsAMoA.js",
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
 "./assets/shopViews-Vk3KwVRM.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-D4l7OED_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BICp6k-A.js",
 "./assets/syncRun-BckJHPtU.js",
 "./assets/syncStatus-BhKbCCgT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D2QmJjSv.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CRr8aK3p.js",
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
