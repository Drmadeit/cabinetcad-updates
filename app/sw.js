// CabinetCAD 0.7.48: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.48-0f012a39";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-1KtoJ-8y.js",
 "./assets/AccessoryPicker-BwDhBf64.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-COGDuGBo.js",
 "./assets/ArrangeTools-Cle30jfy.js",
 "./assets/AssistantPanel-Dxmil8AX.js",
 "./assets/BackupPlace-FVD9drBy.js",
 "./assets/BallparkDialog-D50b0eUC.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BRy6GiBW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DJ8kdHnW.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CBeZEPMP.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CznfCyT2.js",
 "./assets/CabinetDrawing-CVAI_rFG.js",
 "./assets/CabinetParts-6huXEzB8.js",
 "./assets/CadImport-C4lB2XPt.js",
 "./assets/CarveDialog-BI4P_Cdp.js",
 "./assets/CheatSheet-OT4EEU0Y.js",
 "./assets/CncPanel-9zgl4yU7.js",
 "./assets/CncQuoteDialog-D5OZFycj.js",
 "./assets/CommandBox-6gOiUnRl.js",
 "./assets/CommunityPanel-D_if08Le.js",
 "./assets/CutListView-DlkVioqy.js",
 "./assets/CutViewer-BBwsmk03.js",
 "./assets/DrawerBoxPage-7DGOyVs2.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-C2z-FEem.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-JWxBXF62.js",
 "./assets/FeatureMenu-DcQX8Z5l.js",
 "./assets/FitDialog-CcWdsdXs.js",
 "./assets/FixtureCard-DLI-l-sT.js",
 "./assets/FridgePanelDialog-CTnUsej2.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DGMm6uce.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-KQwUrupJ.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Bq6QmIRR.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CMNEkP6G.js",
 "./assets/JobDetailsBox-N9k7kqW1.js",
 "./assets/LabelSheets-jE7_yhqv.js",
 "./assets/MachineSetup-Rt0utvgA.js",
 "./assets/MatchOverlay-shQyq1YO.js",
 "./assets/MaterialSwap-f4E3UtVD.js",
 "./assets/MeasureRoom-C27AII1N.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BcI9ivqi.js",
 "./assets/MoneyViews-omt-SG7C.js",
 "./assets/NotComplete-Cqs7cL0Q.js",
 "./assets/OrdersView-DspRNfXl.js",
 "./assets/PartPicture-jsSxktSI.js",
 "./assets/PatternDialog-Ci-8amCy.js",
 "./assets/Photos-AmbGOTvt.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CIfjMNkV.js",
 "./assets/QuoteDialog-Ch4lzViO.js",
 "./assets/ReportDialog-BEWK-cuI.js",
 "./assets/RevisionsPanel-DniCdkQl.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CPNcd6kv.js",
 "./assets/RoomPanel-WpaZtmiT.js",
 "./assets/RoomPlan-C58hxDVL.js",
 "./assets/RunSheets-BEyMydY5.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BzXtomrn.js",
 "./assets/SetUpCnc-B5psh8LS.js",
 "./assets/ShapeCard-BxIc-dA1.js",
 "./assets/ShapeMark-CSyHYDxQ.js",
 "./assets/ShopDrawingsDialog-q8cKQQ54.js",
 "./assets/ShopFloor-BkBv74It.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Da4Zkb-G.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cnlq0Faa.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D307iyA0.js",
 "./assets/TallDoorsDialog-C4jvAb8f.js",
 "./assets/WallEditor-BP1J2GuB.js",
 "./assets/WallElevation-CumuragN.js",
 "./assets/WeekView-D22SO-1q.js",
 "./assets/WhatYouMake-BqRANUuG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DjokR6fP.js",
 "./assets/backupRun-DkZMMQPt.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-DBeSfcma.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DKNxsMLe.js",
 "./assets/change-order-D3MXKtYE.js",
 "./assets/changelog-ne1otzzL.js",
 "./assets/cnc-CmXU7nbT.js",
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
 "./assets/drawnStockNow-Dt9nSybA.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DlTWhb_N.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-zKq3q4jJ.js",
 "./assets/index-BrQjSSSH.css",
 "./assets/index-Dwg0ObwB.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dboa3PGx.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-FneemJ-O.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CiQK8k_g.js",
 "./assets/outlinesOut-DvAlQ0p5.js",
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
 "./assets/plugins-Cq221NPL.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dlxmgnzb.js",
 "./assets/price-book-Blfw20FL.js",
 "./assets/priceBookStore-Dx9zvtov.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-wjL-QmAL.js",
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
 "./assets/shopViews-CeUG_k2k.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CblaKNjk.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BFqucdez.js",
 "./assets/syncRun-CgyGZtX1.js",
 "./assets/syncStatus-CaR3QozB.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DFhDBYez.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BTxL6_Fe.js",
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
