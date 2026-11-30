// CabinetCAD 0.6.65: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.65-6aed840d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-vu7G_s2e.js",
 "./assets/AssistantPanel-53NId6a1.js",
 "./assets/BackupPlace-hWDVeLUb.js",
 "./assets/BallparkDialog-C-irxPqW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CjiJLDII.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DyOSOsIH.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-CfiR_ahZ.js",
 "./assets/BuiltInDialog-Ca08REIU.js",
 "./assets/CabinetDrawing-CHNMzgY4.js",
 "./assets/CabinetParts-D5s4vmAF.js",
 "./assets/CadImport-m0Yrg1L9.js",
 "./assets/CarveDialog-ZV7n2x_l.js",
 "./assets/CheatSheet-d2cHZLDW.js",
 "./assets/CncPanel-dZwYBOdU.js",
 "./assets/CommandBox-BJZBh-B2.js",
 "./assets/CommunityPanel-CGbKTXTr.js",
 "./assets/CutListView-Dqzl4FL7.js",
 "./assets/CutViewer-DEe1o-3x.js",
 "./assets/DrawerBoxPage-BP521TEn.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-DDAktPv0.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CGPrmchO.js",
 "./assets/FeatureMenu-CPnDqjwP.js",
 "./assets/FitDialog-D2L37xj5.js",
 "./assets/FixtureCard-0R6TNQhJ.js",
 "./assets/FridgePanelDialog-D7IocYp_.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-UR-t31PM.js",
 "./assets/HoodPage-C0x0oIXW.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-gngbnoqx.js",
 "./assets/InteriorEditor-jhDYE8Kd.js",
 "./assets/JobDetailsBox-B5lWjPZe.js",
 "./assets/LabelSheets-CecNZDkO.js",
 "./assets/MachineSetup-dmFh3J_x.js",
 "./assets/MatchOverlay-CD21uuzZ.js",
 "./assets/MaterialSwap-CWTmKgM4.js",
 "./assets/MeasureRoom-MNiaBdGO.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-DZmmaKsM.js",
 "./assets/NotComplete-BjpoygGY.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-IIXtKJUj.js",
 "./assets/PartPicture-BnupEAup.js",
 "./assets/PatternDialog-BkyIxlHg.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BsXawASa.js",
 "./assets/PurchasePanel-COTP25Jn.js",
 "./assets/QuoteDialog-DEowVURT.js",
 "./assets/ReportDialog-Dl1RvY7h.js",
 "./assets/RevisionsPanel-BaLnWL4E.js",
 "./assets/Room3D-zvFKFUJO.js",
 "./assets/RoomPanel-Bjj75yfP.js",
 "./assets/RoomPlan-DmrvEw8p.js",
 "./assets/RunSheets-DF1o6MJc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CefeelmO.js",
 "./assets/SetUpCnc-BK5WGKEn.js",
 "./assets/ShapeCard-CkY8P0z4.js",
 "./assets/ShapeMark-DjjuAzTs.js",
 "./assets/ShopDrawingsDialog-RtnMR933.js",
 "./assets/ShopFloor-4zpzBVkA.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-ZbiN_mJW.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DVjRuTm0.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-Bziwn41b.js",
 "./assets/TallDoorsDialog-D4XUDPSP.js",
 "./assets/WallEditor-ISPUwq5p.js",
 "./assets/WallElevation-BiENn2ix.js",
 "./assets/WeekView-Cl86tGtJ.js",
 "./assets/WhatYouMake-xQ0-hIkK.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-D5JiiFB0.js",
 "./assets/backupRun-DlZUfinJ.js",
 "./assets/bad-spots-CWIp7Vf7.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-YfFX73tW.js",
 "./assets/build-sheet-DxPuah6W.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-PteCSSvp.js",
 "./assets/change-order-BCmKUgoN.js",
 "./assets/changelog-b61r6hig.js",
 "./assets/commands-BZDfKQRA.js",
 "./assets/commands-rOyKIyTE.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-RPY90e55.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-y48ny8it.js",
 "./assets/engine-B3W9wjJo.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-BEYg6ez4.js",
 "./assets/gaps-BUO-M1ok.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-C2hnOMDM.js",
 "./assets/index-B6RheI30.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-qwHpebEQ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Dr8SsQdh.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKlb9OYf.js",
 "./assets/model-B2cOSNJz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CccPGN28.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-BC2had2v.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-CP_SATFz.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-Mnonk1UN.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-DX1TUpG4.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BiDDjzR_.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-fkJA3eP-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-D413i7uh.js",
 "./assets/shopViews-Ca-8fuxZ.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BfCFOZvC.js",
 "./assets/sketchExport-BpymWD41.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CFoYjDOu.js",
 "./assets/syncRun-DTDm_TSc.js",
 "./assets/syncStatus-CqQU02W3.js",
 "./assets/takeoff-DAXd65sM.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B9EbBeVY.js",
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
