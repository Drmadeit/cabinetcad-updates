// CabinetCAD 0.7.178: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.178-81e056b0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C9eATybt.js",
 "./assets/AccessoryPicker-IF9dszRd.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-x8Tl8lQM.js",
 "./assets/ArrangeTools-CYrt1fmF.js",
 "./assets/AssistantPanel-BLdgqFhh.js",
 "./assets/BackupPlace-Dvb_cBmx.js",
 "./assets/BallparkDialog-D-kTaePM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ALg8LuFr.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C3D3fomx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DLFWo7mM.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog--Pz-r2AP.js",
 "./assets/CabinetDrawing-DZKFFurM.js",
 "./assets/CabinetParts-DT6IWKuU.js",
 "./assets/CadImport-D69eD1h_.js",
 "./assets/CarveDialog-B2OYuVp4.js",
 "./assets/CheatSheet-CmOAh68k.js",
 "./assets/CncPanel-BqY_fI3H.js",
 "./assets/CncQuoteDialog-F7prvbRO.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DrDwPKjL.js",
 "./assets/CommandBox-BYT3iBlz.js",
 "./assets/CommunityPanel-CupxnjS1.js",
 "./assets/CutListView-7XpgTipF.js",
 "./assets/CutViewer-wRTAycV6.js",
 "./assets/DrawerBoxPage-ljEbG55F.js",
 "./assets/DrawingSet-C51hYk_j.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C8JFNdOY.js",
 "./assets/FeatureMenu-DPQ9yKaH.js",
 "./assets/FitDialog-DyD8L1oK.js",
 "./assets/FixtureCard-0DajtA7R.js",
 "./assets/FridgePanelDialog-WIm2WJUB.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DMPkdnKh.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DkI4ie_Q.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-uuU7wDQ9.js",
 "./assets/InteriorEditor-BXcyBIn1.js",
 "./assets/JobDetailsBox-DI3Klvaa.js",
 "./assets/LabelSheets-B1O3oFcm.js",
 "./assets/MachineSetup-CYawvkF5.js",
 "./assets/MatchOverlay-CDByTnRV.js",
 "./assets/MaterialSwap-Bv6zM5-Z.js",
 "./assets/MeasureRoom-DC-sI2K7.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-h6P0qIaq.js",
 "./assets/MoneyViews-DFe7asnO.js",
 "./assets/NotComplete-Fv0tGCbZ.js",
 "./assets/OrdersView-CQzsU3sf.js",
 "./assets/PartPicture-T55Wyki2.js",
 "./assets/PatternDialog-B71FAl84.js",
 "./assets/Photos-ArW2Yk7A.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BCzcyfqR.js",
 "./assets/QuoteDialog-8fAeU045.js",
 "./assets/ReportDialog-DAXKduh8.js",
 "./assets/RevisionsPanel-Bwm-Uiyc.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BnThk41p.js",
 "./assets/RoomPanel-lGa3OWlz.js",
 "./assets/RoomPlan-BT8k9iao.js",
 "./assets/RunSheets-CZoIbZAJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DEOXW0BO.js",
 "./assets/SetUpCnc-C9wVWpPE.js",
 "./assets/ShapeCard-bFmlp0x5.js",
 "./assets/ShapeMark-DN-pSVuH.js",
 "./assets/ShopDrawingsDialog-DVphEcGw.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-bA-W7JQS.js",
 "./assets/ShortcutSheet-Db5il6iX.js",
 "./assets/SignOffDialog-4pD3CEt9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BMHXG2x7.js",
 "./assets/TallDoorsDialog-UFJleki9.js",
 "./assets/WallEditor-W_GaOteb.js",
 "./assets/WallElevation-omfyPKv_.js",
 "./assets/WeekView-DLDXIMpa.js",
 "./assets/WhatYouMake-vP-4Ihbp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-tNVJwooj.js",
 "./assets/backupRun-DyrkCh0G.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-rxPQTmSn.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CtXHkbi8.js",
 "./assets/change-order-CuYexKpu.js",
 "./assets/changelog-D4CnhrDD.js",
 "./assets/cnc-CnjdZT68.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DBn3jYRq.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bt33TAoT.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-gbEJqIIh.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-BiQtp7B2.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BWWWAz9w.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-DnXhJn6y.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DW1giiFa.js",
 "./assets/outlinesOut-BKZ8YWw-.js",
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
 "./assets/plugins-CtWtQ-Q-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-3JvpJG4i.js",
 "./assets/price-book-DQMl5t1D.js",
 "./assets/priceBookStore-9RpujYVN.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BByhJB95.js",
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
 "./assets/shopViews-CL--ec9F.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BxKV-yaP.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BzhfiCn9.js",
 "./assets/syncRun-CdDrzCOP.js",
 "./assets/syncStatus-Dh3kRkj4.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D2iJPkZC.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BFAfEwSR.js",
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
