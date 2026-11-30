// CabinetCAD 0.6.61: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.61-1b0b5280";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-B4sq2t0m.js",
 "./assets/AssistantPanel-CWgaubK6.js",
 "./assets/BackupPlace-C4xO2E3I.js",
 "./assets/BallparkDialog-URHL_t3t.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DRG2w2KZ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Bf0Jlshu.js",
 "./assets/BuiltInDialog-o86rPOQ8.js",
 "./assets/CabinetDrawing-DFig2HKE.js",
 "./assets/CabinetParts-DTtoyruS.js",
 "./assets/CadImport-CJM57MRE.js",
 "./assets/CarveDialog-B0VZ0CmT.js",
 "./assets/CheatSheet-D6TLX8Z3.js",
 "./assets/CncPanel-BZbGaT1-.js",
 "./assets/CommandBox-BLu2bx1u.js",
 "./assets/CommunityPanel-RZv8A9aI.js",
 "./assets/CutListView-Bo_igrnc.js",
 "./assets/CutViewer-Ti49tD2Z.js",
 "./assets/DrawingSet-Skpcpf7O.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-8_PCpf_Q.js",
 "./assets/FeatureMenu-BywOSxJR.js",
 "./assets/FitDialog-BBbMdUEd.js",
 "./assets/FixtureCard-DYDVZ4gE.js",
 "./assets/FridgePanelDialog-D598VPIm.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-DtY766by.js",
 "./assets/HoodPage-DZuCTrxD.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dn78atgv.js",
 "./assets/InteriorEditor-BbZ8M7tz.js",
 "./assets/JobDetailsBox-BaNN3jXR.js",
 "./assets/LabelSheets-BCWQeZyL.js",
 "./assets/MachineSetup-BTEuiRud.js",
 "./assets/MatchOverlay-B-sFc4Gx.js",
 "./assets/MaterialSwap-BlF1n3AJ.js",
 "./assets/MeasureRoom-BDEGu1kb.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-Vo8Z7swM.js",
 "./assets/NotComplete-dooOYgqL.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-gnlnmi32.js",
 "./assets/PartPicture-CGNrUhyM.js",
 "./assets/PatternDialog-DNcATYzo.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-OKh8Yshd.js",
 "./assets/PurchasePanel-BwFujNVC.js",
 "./assets/QuoteDialog-liZW-DeE.js",
 "./assets/ReportDialog-QyYOgk8J.js",
 "./assets/RevisionsPanel-C_Wvt8pv.js",
 "./assets/Room3D-QWwRcTbh.js",
 "./assets/RoomPanel-DlcUDarf.js",
 "./assets/RoomPlan-eUC52Li-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-uIuiw5Lj.js",
 "./assets/SawPlanView-BeHJ0K8q.js",
 "./assets/SetUpCnc-CNlh0G1U.js",
 "./assets/ShapeCard-CrpRR1ky.js",
 "./assets/ShapeMark-D6BiwANN.js",
 "./assets/ShopDrawingsDialog-O9-ibZ_7.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-QLqEJh8E.js",
 "./assets/ShortcutSheet-B0i6RlZy.js",
 "./assets/SignOffDialog-BFQooKjQ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-CFVH2Tmn.js",
 "./assets/TallDoorsDialog-BMbyOXDX.js",
 "./assets/WallEditor-B435mjxX.js",
 "./assets/WallElevation-B67ZKLSO.js",
 "./assets/WeekView-DMFqDV56.js",
 "./assets/WhatYouMake-CvV_oe_7.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CxInykYK.js",
 "./assets/backupRun-jBxErxb_.js",
 "./assets/bad-spots-Bwz0KoWb.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-DisU5F7E.js",
 "./assets/build-sheet-BEa5px48.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C1L15K_2.js",
 "./assets/change-order-EE1NZLSe.js",
 "./assets/changelog-BTK7Ak4I.js",
 "./assets/commands-WKkFRhcp.js",
 "./assets/commands-eLmhCRyd.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-BDr37UY1.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BKRdLN_Y.js",
 "./assets/engine-DeThtHDv.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-BEYg6ez4.js",
 "./assets/gaps-D4fXeE58.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-H0KAaFSv.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/index-m71eIccm.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-6GDacxEd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-DizDiiom.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bm8Qp0yD.js",
 "./assets/model-BvWZPSVw.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-P7LzErvL.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-CYaKIASf.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-DXTHQ-Fh.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-CYNgH92y.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-BbLjlxhV.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-eA2CSOSc.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-MVLdk0AN.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CfFU6EOD.js",
 "./assets/shopViews-BWMLSTwV.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Cp2l1Fd_.js",
 "./assets/sketchExport-CaSuzqJ0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dax4vit0.js",
 "./assets/syncRun-GP7rMVeT.js",
 "./assets/syncStatus-C6Y_vzMp.js",
 "./assets/takeoff-BruGF1sD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BVLR2Dku.js",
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
