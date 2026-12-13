// CabinetCAD 0.7.182: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.182-605d5722";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BCfmg0sj.js",
 "./assets/AccessoryPicker-BhrDLAT7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B56pe9HP.js",
 "./assets/ArrangeTools-BRfSP_6X.js",
 "./assets/AssistantPanel-DTQJSzKf.js",
 "./assets/BackupPlace-DsRh_9Ju.js",
 "./assets/BallparkDialog-q-NMF_zG.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Cvi3rNhc.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-rZDuBiOy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D_-KWvsy.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CShHBrx-.js",
 "./assets/CabinetDrawing-Ci7kgjHG.js",
 "./assets/CabinetParts-B94XJurP.js",
 "./assets/CadImport-CYRtt5rV.js",
 "./assets/CarveDialog-DHf89ATR.js",
 "./assets/CheatSheet-IKOiXzD7.js",
 "./assets/CncPanel-BYlUBXfp.js",
 "./assets/CncQuoteDialog-Cg6sgoXn.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DAnnEFM4.js",
 "./assets/CommandBox-BKiQERtb.js",
 "./assets/CommunityPanel-BzoHj6GL.js",
 "./assets/CutListView-BOZH8NaT.js",
 "./assets/CutViewer-DSc32mYB.js",
 "./assets/DrawerBoxPage-CK4RTqzA.js",
 "./assets/DrawingSet-Dv-mrxhT.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C6Cmp-EH.js",
 "./assets/FeatureMenu-Dzp13oRH.js",
 "./assets/FitDialog-DgzpDPz6.js",
 "./assets/FixtureCard-BqbUjkRC.js",
 "./assets/FridgePanelDialog-CUyatHi0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CVVYwnKX.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DlbaKQOb.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BrY1tfa5.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BGn6AgsJ.js",
 "./assets/JobDetailsBox-B_dUA6ff.js",
 "./assets/LabelSheets-CHfgazWV.js",
 "./assets/MachineSetup-DuxXPAhY.js",
 "./assets/MatchOverlay-C6yT3SHZ.js",
 "./assets/MaterialSwap-C6AtBLse.js",
 "./assets/MeasureRoom-CSpSTOSB.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BSu-gRGA.js",
 "./assets/MoneyViews-3_IItM_2.js",
 "./assets/NotComplete-C75cVTF1.js",
 "./assets/OrdersView-Ddbupb2s.js",
 "./assets/PartPicture-CDL6NOYD.js",
 "./assets/PatternDialog-CDGQ-koJ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CIZzszn6.js",
 "./assets/PurchasePanel-8-tH27-U.js",
 "./assets/QuoteDialog-DtfQ-UWf.js",
 "./assets/ReportDialog-CLVxhg6A.js",
 "./assets/RevisionsPanel-CUWBZuPP.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BkPbigta.js",
 "./assets/RoomPanel-Fi3KuYD8.js",
 "./assets/RoomPlan-BOfBBwQc.js",
 "./assets/RunSheets-CcmJj0uZ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BiOlKJ0w.js",
 "./assets/SetUpCnc-CHav5l5i.js",
 "./assets/ShapeCard-DVxJqjGZ.js",
 "./assets/ShapeMark-DNBxGla_.js",
 "./assets/ShopDrawingsDialog-BYAPF2CV.js",
 "./assets/ShopFloor-J3BARN51.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DTmjCedH.js",
 "./assets/SignOffDialog-BLZetPb-.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DgaM5tHa.js",
 "./assets/TallDoorsDialog-Chu6Mwxb.js",
 "./assets/WallEditor-B7h6PH1Q.js",
 "./assets/WallElevation-CJ1tvuRs.js",
 "./assets/WeekView-1B6D2G1i.js",
 "./assets/WhatYouMake-CTyBFs-H.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Lir2Tg71.js",
 "./assets/backupRun-Bic2_ODM.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-DrOAAwHT.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CbRxzniJ.js",
 "./assets/change-order-B9vowoBa.js",
 "./assets/changelog-43Dnc8j5.js",
 "./assets/cnc-Z8Lj7CYT.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Cf1jyqOx.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D47Yi0Ve.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DzC9Sy36.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-KL6lQLZ1.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-3bTaiGPT.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-DSzmn7OJ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-9BoWCtet.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-C_DrorZE.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-BP0TBZUp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BUV4Hl_Z.js",
 "./assets/price-book-iXW2sykt.js",
 "./assets/priceBookStore-D2dlfX6u.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C5UedloC.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BU5xQsUA.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BSiMPWRx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BxLh-kYq.js",
 "./assets/syncRun-D34P56oW.js",
 "./assets/syncStatus-lsUPd4WL.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Ci33zhKH.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BTnS6WdR.js",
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
