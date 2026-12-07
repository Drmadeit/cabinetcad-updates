// CabinetCAD 0.7.69: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.69-e047a70d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Cnf0k7N6.js",
 "./assets/AccessoryPicker-Am89C0VJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CTXXVLYY.js",
 "./assets/ArrangeTools-_uCMJkX-.js",
 "./assets/AssistantPanel-DeGa7SHA.js",
 "./assets/BackupPlace-CTXCKtem.js",
 "./assets/BallparkDialog-qzsEkb7Q.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-COtIB3A7.js",
 "./assets/BuildSheets-0cWig1DA.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-QGr6Ra52.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cod3bSac.js",
 "./assets/CabinetDrawing-Df4_VfIq.js",
 "./assets/CabinetParts-DXFMviCc.js",
 "./assets/CadImport-G9SP3j-o.js",
 "./assets/CarveDialog-DJxO4xIf.js",
 "./assets/CheatSheet-r8GcFDtu.js",
 "./assets/CncPanel-Ce10HbvW.js",
 "./assets/CncQuoteDialog-5Q3vXo8r.js",
 "./assets/CommandBox-Bb5q93-N.js",
 "./assets/CommunityPanel-ethx5DI6.js",
 "./assets/CutListView-B3w-6vIT.js",
 "./assets/CutViewer-BVx-AIZs.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Cd3ZOwMy.js",
 "./assets/DrawingSet-zciJTNcn.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CRN-4VnT.js",
 "./assets/FeatureMenu-BF_ELwlv.js",
 "./assets/FitDialog-56l-wpSR.js",
 "./assets/FixtureCard-rsDJPerb.js",
 "./assets/FridgePanelDialog-BStG9GSS.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-UDEz6bdA.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-aof8a_2D.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Nyp8I0-w.js",
 "./assets/InteriorEditor-A_Jev2wU.js",
 "./assets/JobDetailsBox-sg8W6XwO.js",
 "./assets/LabelSheets-DepxGLoD.js",
 "./assets/MachineSetup-CWVl8ikr.js",
 "./assets/MatchOverlay-C7SNCATi.js",
 "./assets/MaterialSwap-Q2-3Q7pq.js",
 "./assets/MeasureRoom-BythEeV2.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CkpBgUe9.js",
 "./assets/MoneyViews-CJMP_2BJ.js",
 "./assets/NotComplete-Ch0SUwxg.js",
 "./assets/OrdersView-B5fiM4i5.js",
 "./assets/PartPicture-DDQX6xrY.js",
 "./assets/PatternDialog-CWXtPdit.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CYCzthSF.js",
 "./assets/PurchasePanel-BJ6upWvK.js",
 "./assets/QuoteDialog-T0GFu6L5.js",
 "./assets/ReportDialog-aoBBU2En.js",
 "./assets/RevisionsPanel-CFJLAX4j.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-hnY-Jsqx.js",
 "./assets/RoomPanel-BeBUF1tZ.js",
 "./assets/RoomPlan-tb0vIm4F.js",
 "./assets/RunSheets-N_nI0TNo.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CHr1_hTy.js",
 "./assets/SetUpCnc-fVTfAq7u.js",
 "./assets/ShapeCard-B4_bo5Ob.js",
 "./assets/ShapeMark-XfNY7qea.js",
 "./assets/ShopDrawingsDialog-CVj859Gq.js",
 "./assets/ShopFloor-CkFEqXFc.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CDEx2xAq.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-lS0V912s.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BxuOukj8.js",
 "./assets/TallDoorsDialog-glKgAigo.js",
 "./assets/WallEditor-BeTzjWPm.js",
 "./assets/WallElevation-BajFFz3v.js",
 "./assets/WeekView-c7dus1yd.js",
 "./assets/WhatYouMake-BEDxfPct.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-wLfm40mk.js",
 "./assets/backupRun-ysxtj881.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-DG_lE2wI.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C-ZhF7JI.js",
 "./assets/change-order-Vr5pey5F.js",
 "./assets/changelog-BV0H4qXw.js",
 "./assets/cnc-C02QOcnV.js",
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
 "./assets/drawnStockNow-BiFfjJrH.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-dyrF4WJd.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-C9nfVGVV.js",
 "./assets/index-DXQ7qjBt.css",
 "./assets/index-fKWM23TX.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B5X2HFx1.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Bnbwnttn.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D0Ut88OM.js",
 "./assets/outlinesOut-CtACDYyq.js",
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
 "./assets/plugins-BQ0b-xj1.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C4UBp9j1.js",
 "./assets/price-book-CXooeb3z.js",
 "./assets/priceBookStore-BaubMEuO.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BsA62WRC.js",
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
 "./assets/shopViews-QTb1zCw9.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-C9WLJBlE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CaiymNJ_.js",
 "./assets/syncRun-Dc3hrizY.js",
 "./assets/syncStatus-7Wy1uaZK.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Sp2UPGGj.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-zbfT9RV6.js",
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
