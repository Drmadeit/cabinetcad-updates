// CabinetCAD 0.6.99: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.99-4dd64522";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-7i1_5O1I.js",
 "./assets/AccessoryPicker-D-YQUFnS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-UAdn5CRB.js",
 "./assets/ArrangeTools-Cb4dkiAd.js",
 "./assets/AssistantPanel-25oJ6O5q.js",
 "./assets/BackupPlace-DSvY6Ln-.js",
 "./assets/BallparkDialog-CmsyIibj.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BHtk3xPS.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Z3cVyAxJ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Dt56v-7S.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DcRBvc7b.js",
 "./assets/CabinetDrawing-BOlI_YTt.js",
 "./assets/CabinetParts-CohDedHG.js",
 "./assets/CadImport-B_QukSTy.js",
 "./assets/CarveDialog-iPZLrjOU.js",
 "./assets/CheatSheet-CHiGH6tZ.js",
 "./assets/CncPanel-KQJ8APUk.js",
 "./assets/CommandBox-DwXMRkjt.js",
 "./assets/CommunityPanel-UqUWpD_7.js",
 "./assets/CutListView-Do2JJgjW.js",
 "./assets/CutViewer-Dw92d-4M.js",
 "./assets/DrawerBoxPage-BuCRAswS.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-C-xh2P8q.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CQci2JUz.js",
 "./assets/FeatureMenu-CQAIkSQZ.js",
 "./assets/FitDialog-DOHJW6Ji.js",
 "./assets/FixtureCard-5_wCcI40.js",
 "./assets/FridgePanelDialog-BLvlPdHs.js",
 "./assets/HardwarePicker-BDtcuG5f.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-DvhC9sVh.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Ck_m4zwD.js",
 "./assets/InteriorEditor-Dulq5U4Y.js",
 "./assets/JobDetailsBox-Dhq0IlZQ.js",
 "./assets/LabelSheets-DFvV6d8K.js",
 "./assets/MachineSetup-5Gv7y4A_.js",
 "./assets/MatchOverlay-EFtkUrzz.js",
 "./assets/MaterialSwap-DKGBxnv8.js",
 "./assets/MeasureRoom-BEGz7jUi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-TjI3Fzbc.js",
 "./assets/NotComplete-CWQ9bCSC.js",
 "./assets/OrdersView-COvEf4aE.js",
 "./assets/PartPicture-CPDiSisr.js",
 "./assets/PatternDialog-DOika9S-.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CEDklilj.js",
 "./assets/PurchasePanel-LWsb64XI.js",
 "./assets/QuoteDialog-BpniEhAu.js",
 "./assets/ReportDialog-Bj_1WKIy.js",
 "./assets/RevisionsPanel-7rFp0YEh.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CCJ0vDlV.js",
 "./assets/RoomPanel-DXqNbDDg.js",
 "./assets/RoomPlan-Zbk4x9Zp.js",
 "./assets/RunSheets-BL8y6a3v.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-J6RfG7Ea.js",
 "./assets/SetUpCnc-Cnq9vDh2.js",
 "./assets/ShapeCard-DkqRI269.js",
 "./assets/ShapeMark-Bw962uxc.js",
 "./assets/ShopDrawingsDialog-ChcxfnOF.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-txIDKSYN.js",
 "./assets/ShortcutSheet-CpAA8art.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D3p_ut6Z.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BkC8ZCp-.js",
 "./assets/TallDoorsDialog-CkXrGcJ1.js",
 "./assets/WallEditor-roVhBjji.js",
 "./assets/WallElevation-BqbKNVxP.js",
 "./assets/WeekView-CHsMdub8.js",
 "./assets/WhatYouMake-DZ2a2AIa.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BYcG-zwL.js",
 "./assets/backupRun-U5TqjeYv.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BCpPzdXg.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CkITCgav.js",
 "./assets/change-order-CDuJ2lDq.js",
 "./assets/changelog-C6twSKOH.js",
 "./assets/cnc-DZZ_0TTx.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CLodUvF7.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-CbeAkk9y.js",
 "./assets/index-BXqVDfxT.css",
 "./assets/index-D1eSDj7Z.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ePGj4Ukk.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-WjGXOmUz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-tN0xYq0G.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-9wsci5lm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-0DkiSVQ2.js",
 "./assets/price-book-DVSlSqg2.js",
 "./assets/priceBookStore-Dqhr_feb.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-O5PA0Yn-.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-tHCeL_JM.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-dbtqALRG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CBF0dqmR.js",
 "./assets/syncRun-CV9G8fby.js",
 "./assets/syncStatus-DIT4loDy.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Ct4048Nt.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Csdc9eXw.js",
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
