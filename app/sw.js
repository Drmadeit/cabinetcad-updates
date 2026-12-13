// CabinetCAD 0.7.184: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.184-1e13a6ba";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bqyv9nyL.js",
 "./assets/AccessoryPicker-Cq2KzAc2.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cm6gtLy_.js",
 "./assets/ArrangeTools-B7Plzq-A.js",
 "./assets/AssistantPanel-HfCLh41s.js",
 "./assets/BackupPlace-C31u1LX7.js",
 "./assets/BallparkDialog-IZNow7xy.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DV2j9UtJ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DTMOsi46.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BZmuHFMu.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-OCuoJrF1.js",
 "./assets/CabinetDrawing-BT-aDhQY.js",
 "./assets/CabinetParts-C4EjXYs3.js",
 "./assets/CadImport-Saj-gmpi.js",
 "./assets/CarveDialog-Diw8_Y3z.js",
 "./assets/CheatSheet-BWIJZN3G.js",
 "./assets/CncPanel-C3LDmJ6l.js",
 "./assets/CncQuoteDialog-yPYNWRSX.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D3ea03WB.js",
 "./assets/CommandBox-DI3ifL5n.js",
 "./assets/CommunityPanel-jntUhAg6.js",
 "./assets/CutListView-t9xITZYa.js",
 "./assets/CutViewer-Cpr_F3Eb.js",
 "./assets/DrawerBoxPage-D3i0ndGX.js",
 "./assets/DrawingSet-CpWLCHeo.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BZ9HcmBJ.js",
 "./assets/FeatureMenu-xDsixBiw.js",
 "./assets/FitDialog-B6IDDW5_.js",
 "./assets/FixtureCard-DT3rwZ1F.js",
 "./assets/FridgePanelDialog-DIoaGumd.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BdaOo0l5.js",
 "./assets/HoodPage-BSpvfiQl.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BRSId0Zc.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CAneDdLh.js",
 "./assets/JobDetailsBox-CdYeWoxP.js",
 "./assets/LabelSheets-zNiAvIYz.js",
 "./assets/MachineSetup-_GvdLmEI.js",
 "./assets/MatchOverlay-DatEIpUY.js",
 "./assets/MaterialSwap-CmatAKZ1.js",
 "./assets/MeasureRoom-CHMDaJEw.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DhS6Woxn.js",
 "./assets/MoneyViews-FGC1VvYl.js",
 "./assets/NotComplete-BG34ZNlT.js",
 "./assets/OrdersView-BbyLglfX.js",
 "./assets/PartPicture-CzFIgnTp.js",
 "./assets/PatternDialog-jlKc29ky.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CRt7UJs9.js",
 "./assets/PurchasePanel-Cfn6tRMD.js",
 "./assets/QuoteDialog-BSzjKVl1.js",
 "./assets/ReportDialog-BDIRN51o.js",
 "./assets/RevisionsPanel-DlzYbUdu.js",
 "./assets/Room3D-BMa3710Z.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BlhYc5MU.js",
 "./assets/RoomPlan-ctqMu79F.js",
 "./assets/RunSheets-DOgvODau.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C1udTw1Z.js",
 "./assets/SetUpCnc-CJnUjKke.js",
 "./assets/ShapeCard-Du-LDPGp.js",
 "./assets/ShapeMark-CYPD9LzH.js",
 "./assets/ShopDrawingsDialog-DQLXd2hy.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BQpKkH6q.js",
 "./assets/ShortcutSheet-aPKkuKsK.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DzXMp7w5.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DCJr4zSO.js",
 "./assets/TallDoorsDialog-DxbMVXGZ.js",
 "./assets/WallEditor-B5HDnKiA.js",
 "./assets/WallElevation-Bxmbb_Sn.js",
 "./assets/WeekView-BC8jyI2j.js",
 "./assets/WhatYouMake-DidtKQE3.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-lIyQhulo.js",
 "./assets/backupRun-CP6164sG.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-OMlnIbq8.js",
 "./assets/change-order-e_hqoWrf.js",
 "./assets/changelog-CZjr3Y9R.js",
 "./assets/cnc-7TQOL4hN.js",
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
 "./assets/drawnStockNow-wb25Axww.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Crt8AgxV.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BExhvIgr.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-rQ-4o43u.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-ChTKwfE8.js",
 "./assets/outlinesOut-Bxk-qhjS.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-CnnDo97S.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DXYgz9J3.js",
 "./assets/price-book-LY7qiLaP.js",
 "./assets/priceBookStore-DJh0UfB-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BOshwQji.js",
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
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BHklGgrA.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BdQBB712.js",
 "./assets/syncRun-BikYdPj2.js",
 "./assets/syncStatus-Dd24lN7W.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-5Fl6jPpX.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DJacmXfQ.js",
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
