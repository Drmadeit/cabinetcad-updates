// CabinetCAD 0.7.121: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.121-baafd278";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DlyQGKg2.js",
 "./assets/AccessoryPicker-DmNcBruC.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DrT0ZT3D.js",
 "./assets/ArrangeTools-lo1n5a2R.js",
 "./assets/AssistantPanel-BfCPH9xH.js",
 "./assets/BackupPlace-By3CUTVo.js",
 "./assets/BallparkDialog-wL9VwKxq.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-pfmHyX9Z.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Da9tDkJa.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DuHavbPA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DCQPsm7x.js",
 "./assets/CabinetDrawing-CNFhx9_s.js",
 "./assets/CabinetParts-BXBTB_Ee.js",
 "./assets/CadImport-DFYShDyh.js",
 "./assets/CarveDialog-BwCJsn95.js",
 "./assets/CheatSheet-CIfGrkJz.js",
 "./assets/CncPanel-C2qbV50B.js",
 "./assets/CncQuoteDialog-Cc8ZhXTp.js",
 "./assets/CommandBox-Kdh7oQPA.js",
 "./assets/CommunityPanel-BIi60pFe.js",
 "./assets/CutListView-C1Z5e7NT.js",
 "./assets/CutViewer-BHOgQ8Es.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Ds5yxKej.js",
 "./assets/DrawingSet-9WbE4sDc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CUik8rWv.js",
 "./assets/FeatureMenu-BvAWX9xk.js",
 "./assets/FitDialog-Cqg81PPM.js",
 "./assets/FixtureCard-BIh1m3Qm.js",
 "./assets/FridgePanelDialog-CB84QLTj.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-zE1oAAmG.js",
 "./assets/HoodPage-BFhtc5UT.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-xgqBHmSQ.js",
 "./assets/InteriorEditor-PhyE3M7q.js",
 "./assets/JobDetailsBox-mdRCGRb2.js",
 "./assets/LabelSheets-Cer1nuOH.js",
 "./assets/MachineSetup-fkKgR2Lo.js",
 "./assets/MatchOverlay-DAfzHPtX.js",
 "./assets/MaterialSwap-BOxGNLPj.js",
 "./assets/MeasureRoom-BaVIeduW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-90VzDtAK.js",
 "./assets/MoneyViews-Bgmxttxm.js",
 "./assets/NotComplete-Dd0xooRv.js",
 "./assets/OrdersView-B1Z9bH6e.js",
 "./assets/PartPicture-ifBDyHNT.js",
 "./assets/PatternDialog-C3UultE-.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CMgAGzKb.js",
 "./assets/PurchasePanel-BuOFEdtL.js",
 "./assets/QuoteDialog-B7dnNw9B.js",
 "./assets/ReportDialog-klxQ6r3r.js",
 "./assets/RevisionsPanel-C_-rZXP-.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BkL3nj-L.js",
 "./assets/RoomPanel-C_x0hM6v.js",
 "./assets/RoomPlan-B6W-jW_7.js",
 "./assets/RunSheets-Bd85kbJ_.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-nfdd1TTL.js",
 "./assets/SetUpCnc-Dnv_f9Jc.js",
 "./assets/ShapeCard-B0j6dnMP.js",
 "./assets/ShapeMark-TOZaXfFE.js",
 "./assets/ShopDrawingsDialog-BZs-ofTN.js",
 "./assets/ShopFloor-BEPpwJsE.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CZJIqQQ4.js",
 "./assets/SignOffDialog-C4debPSk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-cmnLA9fZ.js",
 "./assets/TallDoorsDialog-yzFBC51x.js",
 "./assets/WallEditor-CXTLvV9K.js",
 "./assets/WallElevation-ZmrHzuZb.js",
 "./assets/WeekView-DnQgk6de.js",
 "./assets/WhatYouMake-BLWRIypO.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BgnxLv7D.js",
 "./assets/backupRun-DTrFzHdN.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-C5N2oS_8.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-JzYYJDwm.js",
 "./assets/change-order-rYdbrXSu.js",
 "./assets/changelog-BzetNrjc.js",
 "./assets/cnc-D4sPcn3y.js",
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
 "./assets/drawnStockNow-8pWQf6sv.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-X0rREowd.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CRjWW2a8.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-acxBgUk0.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-8Zu_PYvj.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-keZ9dL_M.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-C4GnswND.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-yBrW2fD-.js",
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
 "./assets/plugins-C2fh6QE1.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-wlRHQi8M.js",
 "./assets/price-yF7pRI37.js",
 "./assets/priceBookStore-D6-3hYcy.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B0rHjZ5z.js",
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
 "./assets/shopViews-DsUeOL9i.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-B_6p8nax.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B-Ahc3Sj.js",
 "./assets/syncRun-DPmbpp4c.js",
 "./assets/syncStatus-eBCaJF4i.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BTW8oLmo.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C4K4x7UN.js",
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
