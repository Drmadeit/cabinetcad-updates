// CabinetCAD 0.6.57: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.57-cd3954c4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-BSCUxkLX.css",
 "./assets/AccountPlace-NahBq0MV.js",
 "./assets/AssistantPanel-CNcPFlmk.js",
 "./assets/BallparkDialog-DS0XxO-3.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DuN7bsWn.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C0DvLw1z.js",
 "./assets/BuiltInDialog-QtEGKKb6.js",
 "./assets/CabinetParts-Ch2NhESk.js",
 "./assets/CadImport-xKiLoETH.js",
 "./assets/CarveDialog-mOMlW941.js",
 "./assets/CheatSheet-DAA1xSaV.js",
 "./assets/CncPanel-BAPFG8mx.js",
 "./assets/CommandBox-BBOXo5Ky.js",
 "./assets/CommunityPanel-DJRBrsZC.js",
 "./assets/CutListView-DujI-rNN.js",
 "./assets/CutViewer-x_bjFuSH.js",
 "./assets/DrawingSet-GxEu9o2B.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Be_zKKrX.js",
 "./assets/FeatureMenu-BJUpnydw.js",
 "./assets/FitDialog-Bv5Nk9F6.js",
 "./assets/FixtureCard-Dz-owCub.js",
 "./assets/FridgePanelDialog-BG-5gTdh.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-CWSgfy7w.js",
 "./assets/HoodPage-IDRNHlVR.js",
 "./assets/InstallPacket-CJ1CxevD.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-cu74rvQU.js",
 "./assets/JobDetailsBox-B44s3h_N.js",
 "./assets/LabelSheets-BhGH5I8E.js",
 "./assets/MachineSetup-CvBdq72j.js",
 "./assets/MatchOverlay-CmcowvDP.js",
 "./assets/MaterialSwap-DFzmvGm1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-oqGPwpWa.js",
 "./assets/MoneyViews-DZGJNz7n.js",
 "./assets/NotComplete-BKK-UrT-.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-Di88dMpR.js",
 "./assets/PartPicture-CcXIRKgs.js",
 "./assets/PatternDialog-D2IY_551.js",
 "./assets/Photos-4aFuqJm8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CDo2qHlA.js",
 "./assets/QuoteDialog-B055Zw4U.js",
 "./assets/ReportDialog-CYl1pau6.js",
 "./assets/RevisionsPanel-kCGLhk4F.js",
 "./assets/Room3D-evdS9ADR.js",
 "./assets/RoomPanel-DHxc3MEt.js",
 "./assets/RunSheets-D8IP4YB7.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DgE-lptY.js",
 "./assets/SetUpCnc-WHUuEwpw.js",
 "./assets/ShapeCard-BucuKk8G.js",
 "./assets/ShapeMark-z375wPYD.js",
 "./assets/ShopDrawingsDialog-CCI1pnkg.js",
 "./assets/ShopFloor-CY4GkiMn.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DeWvStAp.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-WZD8jvus.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet--D0ffJLR.js",
 "./assets/TallDoorsDialog-Cvp_rkEc.js",
 "./assets/WallEditor-BJDR4Cc7.js",
 "./assets/WeekView-CauWT5zK.js",
 "./assets/WhatYouMake-Lp59If04.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-CBQxEdrP.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-C20MZYgf.js",
 "./assets/brep-DAHFYCjf.js",
 "./assets/build-sheet-DpDSuyEn.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BnMmE_ce.js",
 "./assets/change-order-CsmKV0H7.js",
 "./assets/changelog-CPByG-RL.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-BgRTQAzC.js",
 "./assets/dist-js-DRE4WqD8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Ch_AGlYP.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-CKxwshTi.js",
 "./assets/index-BgwUBQdY.js",
 "./assets/index-D5fGgkXD.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Ci6-MwDZ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-D1IxPaBR.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CUdiWsyd.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-CBP0z0sg.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-TD6it4Qt.js",
 "./assets/price-book-CzsgJi7C.js",
 "./assets/priceBookStore-5VfqXPEh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BJdAeG5K.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DrRtk7r4.js",
 "./assets/shopViews-DauXAbJs.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DTNE5OVY.js",
 "./assets/syncRun-CbtwVJKE.js",
 "./assets/syncStatus-C0-v_FCh.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D-Oo-xGm.js",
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
