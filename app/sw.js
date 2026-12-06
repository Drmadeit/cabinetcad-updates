// CabinetCAD 0.7.43: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.43-0a8024cf";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CgcEtIb2.js",
 "./assets/AccessoryPicker-BPHn_Z5s.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DQkSzsi3.js",
 "./assets/ArrangeTools-D6Mg-kCp.js",
 "./assets/AssistantPanel-CMDPb1f-.js",
 "./assets/BackupPlace-B2N2_Ekj.js",
 "./assets/BallparkDialog-BZAt0gBT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DsovdwUO.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BphyKSSq.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-bqFQD9lt.js",
 "./assets/BuiltInDialog-Cfybl0XW.js",
 "./assets/CabinetDrawing-ChAsvAWr.js",
 "./assets/CabinetParts-ekpF3t7f.js",
 "./assets/CadImport--R69Zt0p.js",
 "./assets/CarveDialog-CSX8Suhf.js",
 "./assets/CheatSheet-vG0MBufB.js",
 "./assets/CncPanel-EbNNnaX1.js",
 "./assets/CncQuoteDialog-Bs7w2DnU.js",
 "./assets/CommandBox-BONxkzIT.js",
 "./assets/CommunityPanel-BQIiPRun.js",
 "./assets/CutListView-xch7y906.js",
 "./assets/CutViewer-WAq3rhR-.js",
 "./assets/DrawerBoxPage-BZyy1ugI.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-zIr4wRck.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DgBdxWBu.js",
 "./assets/FeatureMenu-BCN9q509.js",
 "./assets/FitDialog-CbdnWYvR.js",
 "./assets/FixtureCard-BP5k4YyY.js",
 "./assets/FridgePanelDialog-BiU7kOOQ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DTf00Yb5.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DGebLSHr.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Bazu8Q8o.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bv-HTfcp.js",
 "./assets/JobDetailsBox-l3y0D1dR.js",
 "./assets/LabelSheets-goYdxDrF.js",
 "./assets/MachineSetup-vwo8ten1.js",
 "./assets/MatchOverlay-Cq9HbY4f.js",
 "./assets/MaterialSwap-Cyh6F5Z4.js",
 "./assets/MeasureRoom-C9raomyT.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-gM7Y5fG3.js",
 "./assets/MoneyViews-GTWla_t_.js",
 "./assets/NotComplete-BbopU2Y4.js",
 "./assets/OrdersView-pO7bSMzf.js",
 "./assets/PartPicture-BzGDvUQC.js",
 "./assets/PatternDialog-BzfT_grd.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DWCISRhj.js",
 "./assets/PurchasePanel-BsjALDP5.js",
 "./assets/QuoteDialog-wXz6FLyT.js",
 "./assets/ReportDialog-D_QdzXxz.js",
 "./assets/RevisionsPanel-BpsswEMI.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DmM9SHsg.js",
 "./assets/RoomPanel-CnAS5rq5.js",
 "./assets/RoomPlan-BfmvL5ng.js",
 "./assets/RunSheets-CRajkngO.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DVWT-gZK.js",
 "./assets/SetUpCnc-Dzs4zIX_.js",
 "./assets/ShapeCard-CQM3pEvW.js",
 "./assets/ShapeMark-BK6DiuV2.js",
 "./assets/ShopDrawingsDialog-DCjMW-pf.js",
 "./assets/ShopFloor-LMlTIVUp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Bd9jYl9I.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-HCNj1cZb.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cky0T6sh.js",
 "./assets/TallDoorsDialog-Bxmy9tX3.js",
 "./assets/WallEditor-q2w-d5SO.js",
 "./assets/WallElevation-Dl0cHZ0s.js",
 "./assets/WeekView-Cvl3CZ3L.js",
 "./assets/WhatYouMake-BEbfZ5Dt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BLfjF9mh.js",
 "./assets/backupRun-BoaYYc49.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-DdAf8BQq.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CuZxHEce.js",
 "./assets/change-order-bIlvnnIA.js",
 "./assets/changelog-Btm-wwvl.js",
 "./assets/cnc-BtodLt1y.js",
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
 "./assets/drawnStockNow-DqFsMFGI.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BAB4vJ91.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-i-KTVuLS.js",
 "./assets/index-BYEVbUFX.css",
 "./assets/index-C19Qt2ze.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-rVwD6Nd8.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BqJLrtXs.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-C3Oa94oM.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-EgqRrUZ5.js",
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
 "./assets/plugins-BYyfvxJQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-AsdqwfYV.js",
 "./assets/price-book-pNPBZenJ.js",
 "./assets/priceBookStore-DP2l0Yqs.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DBK2PVW1.js",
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
 "./assets/shopViews-D_uhpnHW.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CWUYugoG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DzXrl5kp.js",
 "./assets/syncRun-DvNqBBgj.js",
 "./assets/syncStatus-BbgASfNH.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BWmYmSaW.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DIG8sH7m.js",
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
