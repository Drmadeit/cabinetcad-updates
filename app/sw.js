// CabinetCAD 0.7.180: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.180-3ed1bd8b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bfzrq6KZ.js",
 "./assets/AccessoryPicker-D3L4IWiO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BYHderzG.js",
 "./assets/ArrangeTools-CFsLuLkO.js",
 "./assets/AssistantPanel-VF4yk3NC.js",
 "./assets/BackupPlace-D2GTKBlp.js",
 "./assets/BallparkDialog-BKjDy3Ez.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DH5TVa4a.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BAfIQ1CR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BUIa0I_B.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ByXq28iR.js",
 "./assets/CabinetDrawing-Dd58PM9w.js",
 "./assets/CabinetParts-BxtcBofE.js",
 "./assets/CadImport-C_aVDCoy.js",
 "./assets/CarveDialog-DOqzKrWt.js",
 "./assets/CheatSheet-Ala-b4tK.js",
 "./assets/CncPanel-DMnU_H2c.js",
 "./assets/CncQuoteDialog-BaZ9DwIW.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bt_K_5gf.js",
 "./assets/CommandBox-Cf_BdOZa.js",
 "./assets/CommunityPanel-DfrdV3G2.js",
 "./assets/CutListView-ZaDRXJbw.js",
 "./assets/CutViewer-C2m7K4ax.js",
 "./assets/DrawerBoxPage-DL1zP_qR.js",
 "./assets/DrawingSet-DtBMhYKA.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CuE5TfXp.js",
 "./assets/FeatureMenu-BpErLBqg.js",
 "./assets/FitDialog-DudmNNAm.js",
 "./assets/FixtureCard-B4scwCWf.js",
 "./assets/FridgePanelDialog-Jx38plpU.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C9bW317n.js",
 "./assets/HoodPage-CbqN6rLI.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CgcP1OMl.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D55ke0MR.js",
 "./assets/JobDetailsBox-C4qCqGP9.js",
 "./assets/LabelSheets-Bz-Oxz3g.js",
 "./assets/MachineSetup-3uxrm24t.js",
 "./assets/MatchOverlay-D_2JqdHP.js",
 "./assets/MaterialSwap-BUDcwf2v.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-qYJmoMcz.js",
 "./assets/Model3D-CHp6gwxi.js",
 "./assets/MoneyViews-DohPpUi2.js",
 "./assets/NotComplete-Cnn1G0xf.js",
 "./assets/OrdersView-B0NAkM7E.js",
 "./assets/PartPicture-DdSQGGMc.js",
 "./assets/PatternDialog-my1YP0j4.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CtLuxH8Q.js",
 "./assets/PurchasePanel-oy3CuxD7.js",
 "./assets/QuoteDialog-BsSV2CDs.js",
 "./assets/ReportDialog-BBIFBCxv.js",
 "./assets/RevisionsPanel-CTHGgdh0.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bgukx4uG.js",
 "./assets/RoomPanel-B4V4lqww.js",
 "./assets/RoomPlan-lyHyR_qk.js",
 "./assets/RunSheets-Fe8r1DXR.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BDiAasA2.js",
 "./assets/SetUpCnc-Cxj2MvhY.js",
 "./assets/ShapeCard-BSRqyJ3l.js",
 "./assets/ShapeMark-BOVF7k6l.js",
 "./assets/ShopDrawingsDialog-DIPATZ5b.js",
 "./assets/ShopFloor-DmxDVNr1.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-vr5cbWuo.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CehAIlG-.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BxYgOMvb.js",
 "./assets/TallDoorsDialog-BQNPnmgC.js",
 "./assets/WallEditor-DjkkNiRe.js",
 "./assets/WallElevation-Dixf1iSc.js",
 "./assets/WeekView-D7BqCQlo.js",
 "./assets/WhatYouMake-D9F-7-dB.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-jpxeAwW6.js",
 "./assets/backupRun-CkFCk1tm.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-DYLFbSkg.js",
 "./assets/cadWorker-DJSykBKs.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DWT0FZ3u.js",
 "./assets/change-order-Bunw_vzP.js",
 "./assets/changelog-Dc_X1PEj.js",
 "./assets/cnc-CFVyAAsS.js",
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
 "./assets/drawnStockNow-5BQCkZ95.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Beo1-KlX.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BUIkfWYz.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-DYYYkhCG.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-UjM5Pw4U.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-4ufQS7Xd.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-Bqs_l0lJ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-C2ZPkQku.js",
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
 "./assets/plugins-B4XGRAHJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DEMh_zdu.js",
 "./assets/price-book-Cp58nWM7.js",
 "./assets/priceBookStore-CNFKFt-5.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D5fp-Qak.js",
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
 "./assets/shopViews-DuiJiojD.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-3nPAlcCy.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-ZbH0biBU.js",
 "./assets/syncRun-D_XTVIZs.js",
 "./assets/syncStatus-Cu5V6Y8h.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B4FOINxF.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-ByebCQMu.js",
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
