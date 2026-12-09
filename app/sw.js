// CabinetCAD 0.7.112: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.112-e337ece5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-LT_60tfc.js",
 "./assets/AccessoryPicker-0oZ8b_dX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-PGgL_ygn.js",
 "./assets/ArrangeTools-C_F8yEjL.js",
 "./assets/AssistantPanel-D0ZXllzY.js",
 "./assets/BackupPlace-CxrF9Bmg.js",
 "./assets/BallparkDialog-BO6vG8iS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DK3qkeAB.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B7lXgGDh.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-rFEbcZjf.js",
 "./assets/BuiltInDialog-Z0uaoBbm.js",
 "./assets/CabinetDrawing-Yjp-bSXB.js",
 "./assets/CabinetParts-Dw0m-hWn.js",
 "./assets/CadImport-C5iSz73W.js",
 "./assets/CarveDialog-D7kBwHP1.js",
 "./assets/CheatSheet-C6td9LOJ.js",
 "./assets/CncPanel-DLd_Sviz.js",
 "./assets/CncQuoteDialog-D-OmlI-S.js",
 "./assets/CommandBox-Cg9VoYGm.js",
 "./assets/CommunityPanel-BbhpinrL.js",
 "./assets/CutListView-DBc1X9wP.js",
 "./assets/CutViewer-CmDo_k6_.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-G6z6yVJf.js",
 "./assets/DrawingSet-BPFmL4Xi.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BuHs8Hez.js",
 "./assets/FeatureMenu-B-K44ac5.js",
 "./assets/FitDialog-CMp5NGMD.js",
 "./assets/FixtureCard-H08sexbv.js",
 "./assets/FridgePanelDialog-BRg044yW.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D3I0VSRM.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-wb1kV8f4.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-ByV5517n.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C3zNuxGN.js",
 "./assets/JobDetailsBox-Ime97MOc.js",
 "./assets/LabelSheets-ClIj-Lab.js",
 "./assets/MachineSetup-NVxwvTKJ.js",
 "./assets/MatchOverlay-CjAAbGQj.js",
 "./assets/MaterialSwap-CQM0L4Uj.js",
 "./assets/MeasureRoom-DTosQl8P.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-trEGIP2N.js",
 "./assets/MoneyViews-CYWeuZQd.js",
 "./assets/NotComplete-DXjHA1Gt.js",
 "./assets/OrdersView-0TTRSTdn.js",
 "./assets/PartPicture-Cw4TBuDc.js",
 "./assets/PatternDialog-s7Dha-mp.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-P3907JcM.js",
 "./assets/PurchasePanel-BN7gXGOa.js",
 "./assets/QuoteDialog-BYWEWuSm.js",
 "./assets/ReportDialog-BQjI5QsS.js",
 "./assets/RevisionsPanel-CXRqSeIb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BeQmiRud.js",
 "./assets/RoomPanel-TbD2qsY0.js",
 "./assets/RoomPlan-B29HutCi.js",
 "./assets/RunSheets-LZvfDVyC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DsdXq8u0.js",
 "./assets/SetUpCnc-BkBt4rRw.js",
 "./assets/ShapeCard-CEfYoIGg.js",
 "./assets/ShapeMark-Cd9xlbaA.js",
 "./assets/ShopDrawingsDialog-_iyCPUiK.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-_cDquSdF.js",
 "./assets/ShortcutSheet-CbcdPFVE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CIXMa0OG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DGc6BUKC.js",
 "./assets/TallDoorsDialog-DtwwZwwU.js",
 "./assets/WallEditor-Tl0pwb2r.js",
 "./assets/WallElevation-_s8J5-sP.js",
 "./assets/WeekView-KhTwcyf8.js",
 "./assets/WhatYouMake-BwKMNUS6.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Bflig5hF.js",
 "./assets/backupRun-YUoaQq7h.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Bd7Ev2SG.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BV4ycz4g.js",
 "./assets/change-order-BM84EKd9.js",
 "./assets/changelog-BoLxP279.js",
 "./assets/cnc-BgUmFEs-.js",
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
 "./assets/drawnStockNow-CsPdq3WG.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D026VbE4.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-96DMk0HK.js",
 "./assets/index-Cml9oEvm.css",
 "./assets/index-pI3qVtDj.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D-40FzeP.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-VfUyRW1t.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CckrtgXh.js",
 "./assets/outlinesOut-dPdUi7cY.js",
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
 "./assets/plugins-DG_sIA2o.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DM_7ZaSz.js",
 "./assets/price-book-NM-v5eae.js",
 "./assets/priceBookStore-BxFVj74E.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C-My-jny.js",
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
 "./assets/shopViews-1FfpzSFD.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-B9ShIC6e.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DNSeFNTS.js",
 "./assets/syncRun-Ba1UC1-B.js",
 "./assets/syncStatus-CgcQKRX6.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BOaaZsUd.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-OvkXBxyu.js",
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
