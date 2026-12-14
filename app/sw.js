// CabinetCAD 0.7.189: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.189-ec0cbffb";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D_E8i06o.js",
 "./assets/AccessoryPicker-Cf6Ou7YQ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DFENLKP6.js",
 "./assets/ArrangeTools-CE7ArIee.js",
 "./assets/AssistantPanel-MtRvaypC.js",
 "./assets/BackupPlace-DY7fPxvq.js",
 "./assets/BallparkDialog-D9A0gALF.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BhwKBkhG.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DbQig65P.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CCJJyYEa.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CMhG2Tx6.js",
 "./assets/CabinetDrawing-waUrnLU2.js",
 "./assets/CabinetParts-VYgYuUzD.js",
 "./assets/CadImport-DnpeK9yH.js",
 "./assets/CarveDialog-2xtI5yxf.js",
 "./assets/CheatSheet-YoFQ2cqb.js",
 "./assets/CncPanel-B8K8VdJd.js",
 "./assets/CncQuoteDialog-BK4-judf.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BXCZiZmh.js",
 "./assets/CommandBox-DB74LbtD.js",
 "./assets/CommunityPanel-Bq_f96kp.js",
 "./assets/CutListView-DRSGfBc5.js",
 "./assets/CutViewer-QYGtp17m.js",
 "./assets/DrawerBoxPage-CvTGs9Mb.js",
 "./assets/DrawingSet-BoM5tbsJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-II2fcQAj.js",
 "./assets/FeatureMenu-D-ko_ie7.js",
 "./assets/FitDialog-Rm_igv9-.js",
 "./assets/FixtureCard-ClE8FrER.js",
 "./assets/FridgePanelDialog-Cb-NIavc.js",
 "./assets/HardwarePicker-BKYVeffD.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CPwPxO0d.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CUtSlL9j.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-_bTketIe.js",
 "./assets/JobDetailsBox-Lq7x5kfe.js",
 "./assets/LabelSheets-BfPU2Oso.js",
 "./assets/MachineSetup-CRY0NULx.js",
 "./assets/MatchOverlay-D1I9OKla.js",
 "./assets/MaterialSwap-OUblLGjB.js",
 "./assets/MeasureRoom-CSRfD4yI.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BT1vHHKp.js",
 "./assets/MoneyViews-CUqL-B0c.js",
 "./assets/NotComplete-C-Dqw7aA.js",
 "./assets/OrdersView-C83qxO1X.js",
 "./assets/PartPicture-RgexRv0W.js",
 "./assets/PatternDialog-ByoTbysy.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C_1gBdCY.js",
 "./assets/PurchasePanel-isV2i-_J.js",
 "./assets/QuoteDialog-C5GIlpUa.js",
 "./assets/ReportDialog-DuVE6TAx.js",
 "./assets/RevisionsPanel-CzCabpJz.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CW-KX3hK.js",
 "./assets/RoomPanel-ClZu6VWi.js",
 "./assets/RoomPlan-lDeaN5CY.js",
 "./assets/RunSheets-BLyzNy-t.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BeHlWXlE.js",
 "./assets/SetUpCnc-CVaAJFWH.js",
 "./assets/ShapeCard-Dv-TaLtb.js",
 "./assets/ShapeMark-C4jr0irG.js",
 "./assets/ShopDrawingsDialog-NZ4Bos4-.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BYGMNPtA.js",
 "./assets/ShortcutSheet-BU-WWy0q.js",
 "./assets/SignOffDialog-BJKmuADK.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C9XrMOyi.js",
 "./assets/TallDoorsDialog-B1mWdKV8.js",
 "./assets/WallEditor-CF9SoqY6.js",
 "./assets/WallElevation-DV0iSnvt.js",
 "./assets/WeekView-B59Y1Pr8.js",
 "./assets/WhatYouMake-Ce5KI8Lm.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D8i9_oFe.js",
 "./assets/backupRun-BLD7v79u.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DKq0-gqf.js",
 "./assets/change-order-DW62HfbA.js",
 "./assets/changelog-DZ0Tl28W.js",
 "./assets/cnc-Ujq55YPS.js",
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
 "./assets/drawnStockNow-BjhbRQYJ.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C7D5s0ey.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-B4gknZyR.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-eS1MvI3u.js",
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
 "./assets/node.browser-CI-26W55.js",
 "./assets/outlinesOut-B431dINe.js",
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
 "./assets/plugins-DDlexvBM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DYaNIeh2.js",
 "./assets/price-book-DofSgsD-.js",
 "./assets/priceBookStore-D48gLHw_.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B_CWn-Ru.js",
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
 "./assets/sketchExport-ClWf5MHQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dn72Gmxu.js",
 "./assets/syncRun-C_JEYED5.js",
 "./assets/syncStatus-DN30Cbz3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-kJ4jPSvT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BMYTLTyO.js",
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
