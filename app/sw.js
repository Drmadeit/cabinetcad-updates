// CabinetCAD 0.7.78: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.78-ce6102f0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CZmlF07M.js",
 "./assets/AccessoryPicker-CbZFOL0B.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-oPQ76lZ5.js",
 "./assets/ArrangeTools-DR0qeUmR.js",
 "./assets/AssistantPanel-wvww9gEv.js",
 "./assets/BackupPlace-PeygzGA3.js",
 "./assets/BallparkDialog-Cat_4nXo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-KWSSsLeQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-bNzvyyV-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CbCz8IYb.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dxhp7I0X.js",
 "./assets/CabinetDrawing-BujYPzxo.js",
 "./assets/CabinetParts-CdWc_ye-.js",
 "./assets/CadImport-BE6wwfcB.js",
 "./assets/CarveDialog-DuAPWNjq.js",
 "./assets/CheatSheet-7uMNywgm.js",
 "./assets/CncPanel-Bgzvd3G_.js",
 "./assets/CncQuoteDialog-DwphbFUP.js",
 "./assets/CommandBox-DSUvVRQ5.js",
 "./assets/CommunityPanel-CXZdFDEf.js",
 "./assets/CutListView-OH_yO_yD.js",
 "./assets/CutViewer-BLPUG7wB.js",
 "./assets/DrawerBoxPage-BgtlqydK.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-BiehcaTe.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BG8Ofvb3.js",
 "./assets/FeatureMenu-BgKy5MtL.js",
 "./assets/FitDialog-C5ucNlEY.js",
 "./assets/FixtureCard-nfZkGJSS.js",
 "./assets/FridgePanelDialog-BOQq4Hp2.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-m3KCEJTo.js",
 "./assets/HoodPage-4t5HJ69Q.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-CAFl7b_o.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CdmGBvMJ.js",
 "./assets/JobDetailsBox-RWTtTeIp.js",
 "./assets/LabelSheets-D67DpsZW.js",
 "./assets/MachineSetup-C_8wf7sN.js",
 "./assets/MatchOverlay-CxfKdMhs.js",
 "./assets/MaterialSwap-CAqvrnmx.js",
 "./assets/MeasureRoom-ClsEs_I8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-gHePPDZq.js",
 "./assets/MoneyViews-Crd1xlnn.js",
 "./assets/NotComplete-CXP4BDPu.js",
 "./assets/OrdersView-DMw6pzuA.js",
 "./assets/PartPicture-DUej7rJl.js",
 "./assets/PatternDialog-9BzYS70J.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CDYdRRpk.js",
 "./assets/PurchasePanel-CIY6qfvI.js",
 "./assets/QuoteDialog-CQhh8tdB.js",
 "./assets/ReportDialog-DPDIcAQ8.js",
 "./assets/RevisionsPanel-BJVsHH_4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-eHxn0-_v.js",
 "./assets/RoomPanel-uqZfi1wb.js",
 "./assets/RoomPlan-Dj1YV5mX.js",
 "./assets/RunSheets-CEeXza2s.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BQ3Yod1B.js",
 "./assets/SetUpCnc-BTnCCaky.js",
 "./assets/ShapeCard-C8Ud9Xqa.js",
 "./assets/ShapeMark-DGLkqZDG.js",
 "./assets/ShopDrawingsDialog-DsvQzftm.js",
 "./assets/ShopFloor-ECPKStKd.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Q8ElEBbu.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dc4Ttb6X.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CspbTeoj.js",
 "./assets/TallDoorsDialog-U4YnpyMB.js",
 "./assets/WallEditor-Dvh8VCPM.js",
 "./assets/WallElevation-XwM6zHUs.js",
 "./assets/WeekView-KWXQgGyG.js",
 "./assets/WhatYouMake-Cd5mpRr8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BEx3-MLO.js",
 "./assets/backupRun-DfWysJ3S.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CElOV2-z.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-5qxbDP5o.js",
 "./assets/change-order-D9uQY5Ee.js",
 "./assets/changelog-6ZnDZ17g.js",
 "./assets/cnc-B62xFydI.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Huz9vf4w.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D-D6uo50.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-DkYU64Se.js",
 "./assets/index-CtDS7ZFN.css",
 "./assets/index-DlcD9NZ3.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-mZkakXg8.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DuKCziKw.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D2t_v_BU.js",
 "./assets/outlinesOut-Bc5BkNge.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CUW5Wj3C.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DwznwEM0.js",
 "./assets/price-eTyA-day.js",
 "./assets/priceBookStore-ChPsp6Wh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CUVdIZNS.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BFOweJU1.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DGICbC7i.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BI9LldMS.js",
 "./assets/syncRun-lQtrUze6.js",
 "./assets/syncStatus-B0fglHbM.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BZR02fWT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-eLdOLZMH.js",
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
