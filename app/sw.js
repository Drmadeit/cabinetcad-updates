// CabinetCAD 0.7.44: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.44-e03cb62c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Cx9Gp1bc.js",
 "./assets/AccessoryPicker-BaqPr_lp.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CLWzCMxT.js",
 "./assets/ArrangeTools-C7Nzs6Wk.js",
 "./assets/AssistantPanel-9orqp0aU.js",
 "./assets/BackupPlace-8C8OQH72.js",
 "./assets/BallparkDialog-Bmw2Q6Kw.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-F3PIi-vp.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-J2DACEAt.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Xdcntsnp.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-COzuWxEG.js",
 "./assets/CabinetDrawing-kxC3EX5a.js",
 "./assets/CabinetParts-BN-YUhP6.js",
 "./assets/CadImport-D8Dp-Nxr.js",
 "./assets/CarveDialog-dXwhKtzV.js",
 "./assets/CheatSheet-DnZKPDoJ.js",
 "./assets/CncPanel-CAWL8nzY.js",
 "./assets/CncQuoteDialog-Ckwq2paQ.js",
 "./assets/CommandBox-BwLpRhIm.js",
 "./assets/CommunityPanel-XfkpDHfI.js",
 "./assets/CutListView-Bj3qzPb3.js",
 "./assets/CutViewer-BLulhpya.js",
 "./assets/DrawerBoxPage-BrIy8Lje.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-Be58Bd4R.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B2yTsIem.js",
 "./assets/FeatureMenu-DsvfaycP.js",
 "./assets/FitDialog-BP2_SETE.js",
 "./assets/FixtureCard-MoNfu-AO.js",
 "./assets/FridgePanelDialog-DiJGsa9q.js",
 "./assets/HardwarePicker-B2jf-Msk.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-b8X-qOQg.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-BTRBtbk4.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-ODvtTiyH.js",
 "./assets/JobDetailsBox-B9MMtCE9.js",
 "./assets/LabelSheets-C1VUrYlq.js",
 "./assets/MachineSetup-BTnuLtU2.js",
 "./assets/MatchOverlay-BXoXIPoF.js",
 "./assets/MaterialSwap-BabO043W.js",
 "./assets/MeasureRoom-DS4_VDBW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-As-QinlA.js",
 "./assets/MoneyViews-CmrUQ2hr.js",
 "./assets/NotComplete-BKVg0JAg.js",
 "./assets/OrdersView-DxIL1Ne-.js",
 "./assets/PartPicture-DtweHFJN.js",
 "./assets/PatternDialog-CScdjaZX.js",
 "./assets/Photos-B34maoqq.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BPG7JiTB.js",
 "./assets/QuoteDialog-CGOzVU3e.js",
 "./assets/ReportDialog-Bh7Bay96.js",
 "./assets/RevisionsPanel-QHvP1voO.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C8eoj69u.js",
 "./assets/RoomPanel-DnVr8Zb2.js",
 "./assets/RoomPlan-XEkwj6lD.js",
 "./assets/RunSheets-BMiWuZo9.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-AeAzzvXO.js",
 "./assets/SetUpCnc-9ipyjGpM.js",
 "./assets/ShapeCard-CBFHi_Ik.js",
 "./assets/ShapeMark-C3wkDzei.js",
 "./assets/ShopDrawingsDialog-CfqmM3d8.js",
 "./assets/ShopFloor-Cpdz5qDq.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DqNsSZIL.js",
 "./assets/SignOffDialog-B05-j_M9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Bb-n06r1.js",
 "./assets/TallDoorsDialog-C1jNpacP.js",
 "./assets/WallEditor-BWt1F5hK.js",
 "./assets/WallElevation-DAp3WT0d.js",
 "./assets/WeekView-_oYZWtZA.js",
 "./assets/WhatYouMake-o1PzD3GG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C2WZQQi0.js",
 "./assets/backupRun-Ds3l-qhC.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-RWiuGHQ2.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CAk-kw2i.js",
 "./assets/change-order-DnGkIHnB.js",
 "./assets/changelog-CsF9HLPx.js",
 "./assets/cnc-COhvfJik.js",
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
 "./assets/drawnStockNow-CGm2dXdx.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CzcEUkNN.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BtkrsEFL.js",
 "./assets/index-DSO14eaS.js",
 "./assets/index-DTlwfKxT.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BENKZDfC.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BAS7m1fS.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D3aZKeSj.js",
 "./assets/outlinesOut-CrIO4oYd.js",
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
 "./assets/plugins-XX8BmHtL.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Ygv3j96V.js",
 "./assets/price-book-iQBMy0pB.js",
 "./assets/priceBookStore-BmKAEhg_.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DlLM5BW2.js",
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
 "./assets/shopViews-BqRyJjpW.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-D2xNh-XM.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bv-ptL92.js",
 "./assets/syncRun-aag74mRy.js",
 "./assets/syncStatus-DOfQqgim.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Bjwq8ojG.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BCzK9ohw.js",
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
