// CabinetCAD 0.6.59: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.59-a0c368e2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-Cvt_14Ux.js",
 "./assets/AssistantPanel-BWOoIDOI.js",
 "./assets/BackupPlace-DScd8MPn.js",
 "./assets/BallparkDialog-DwuVE1MN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CA1ncEK8.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-bhsuHGqY.js",
 "./assets/BuiltInDialog-C__d-DsE.js",
 "./assets/CabinetDrawing-CCqF1jR2.js",
 "./assets/CabinetParts-CH7MM_TI.js",
 "./assets/CadImport-D1LsSCDE.js",
 "./assets/CarveDialog-D-7OUKja.js",
 "./assets/CheatSheet-CGOtUBeE.js",
 "./assets/CncPanel-BijM165W.js",
 "./assets/CommandBox-D6SzuLwe.js",
 "./assets/CommunityPanel-DQdWjD6y.js",
 "./assets/CutListView-DwJ0-KU8.js",
 "./assets/CutViewer-C52cHeQQ.js",
 "./assets/DrawingSet-CqmlHUpT.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B0P_udZ8.js",
 "./assets/FeatureMenu-l0kEFSiL.js",
 "./assets/FitDialog-CIvUtJO6.js",
 "./assets/FixtureCard-Cz598RIF.js",
 "./assets/FridgePanelDialog-B2knB_E_.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-ReVhaeii.js",
 "./assets/HoodPage-D6yU3Biw.js",
 "./assets/InstallPacket-CcyChCZc.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DXCPoIih.js",
 "./assets/JobDetailsBox-Dqb_19Es.js",
 "./assets/LabelSheets-DM2uqMHS.js",
 "./assets/MachineSetup-B0ZLmpdV.js",
 "./assets/MatchOverlay-BpBw2Vmf.js",
 "./assets/MaterialSwap-CDW90mhL.js",
 "./assets/MeasureRoom-BDU2V9WS.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-Cc1nnFR3.js",
 "./assets/NotComplete-DdasPxlo.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-dKbZLLOn.js",
 "./assets/PartPicture-CP5veU2X.js",
 "./assets/PatternDialog-BAHOctku.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-fy99LXeg.js",
 "./assets/PurchasePanel-B19WfOmI.js",
 "./assets/QuoteDialog-C0Vj8a75.js",
 "./assets/ReportDialog-DEhr4Ike.js",
 "./assets/RevisionsPanel-jieDrT1a.js",
 "./assets/Room3D-fvZ4Wh1T.js",
 "./assets/RoomPanel-DcE8godw.js",
 "./assets/RoomPlan-DK-yWEid.js",
 "./assets/RunSheets-DpZZ31aj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DrR3uNIy.js",
 "./assets/SetUpCnc-fiQQ6kRx.js",
 "./assets/ShapeCard-Dbb7p3_E.js",
 "./assets/ShapeMark-zByB00tZ.js",
 "./assets/ShopDrawingsDialog-CHvtBa5X.js",
 "./assets/ShopFloor-C80JVhtc.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CXKeYNqW.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CU90eIGW.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-B07ztZY2.js",
 "./assets/TallDoorsDialog-LwL_EbHE.js",
 "./assets/WallEditor-DrLNx_kd.js",
 "./assets/WallElevation-DjNy9-eq.js",
 "./assets/WeekView-DQrCvZkg.js",
 "./assets/WhatYouMake-CqnQdvoN.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BT-Ef9qe.js",
 "./assets/backupRun-RMjq4wk-.js",
 "./assets/bad-spots-Crit6Lqk.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-BAWWbsW0.js",
 "./assets/build-sheet-O9KXr8jL.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-LuFU3fGb.js",
 "./assets/change-order-D95mfiXS.js",
 "./assets/changelog-ePHSeFIX.js",
 "./assets/commands-DZujSpXM.js",
 "./assets/commands-iZMXuuIK.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-CQ49O5mY.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-AkpNIodP.js",
 "./assets/engine-DG33pMyj.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-b70hzo_w.js",
 "./assets/gaps-DiVKA00Z.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-BcFl7mbB.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/index-DIGe_pzk.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDoR2yer.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-ThRrthCh.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BfOP90Js.js",
 "./assets/model-CjnKX_1s.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-BWCsHLOB.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-9iQsxdQl.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-BSPr6Dpt.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-ChWEyX94.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-DZPVnTv7.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DvwSueg1.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-E5qGBSB-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BdZcMSy-.js",
 "./assets/shopViews-x7lGWmhn.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-RFYyawzl.js",
 "./assets/sketchExport-AdWN-Bw8.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CFJ7Z4vC.js",
 "./assets/syncRun-BJCazTCc.js",
 "./assets/syncStatus-BmcA60kv.js",
 "./assets/takeoff-Cv9qiYh3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CnDQD6sY.js",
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
