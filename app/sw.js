// CabinetCAD 0.7.240: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.240-9b5a6bf3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-cdV46794.js",
 "./assets/AccessoryPicker-CRcoFdSq.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DDgIB7EM.js",
 "./assets/ArrangeTools-1t4ETrpL.js",
 "./assets/AssistantPanel-CxbA3gro.js",
 "./assets/BackupPlace-D5XBJ3gw.js",
 "./assets/BallparkDialog-BHQh_T_z.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Ryx6w69V.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-iTRHHFIM.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-SZeoaa9y.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BFSMaa-3.js",
 "./assets/CabinetDrawing-D8xeZl7c.js",
 "./assets/CabinetParts-LM3jmV2W.js",
 "./assets/CadImport-DOH32-6U.js",
 "./assets/CarveDialog-Bk_Cih7F.js",
 "./assets/CheatSheet-DskruMKL.js",
 "./assets/CncPanel-cUA2jB4x.js",
 "./assets/CncQuoteDialog-C_RAYzJh.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-nc0X21J6.js",
 "./assets/CommandBox-B9OJ_TkM.js",
 "./assets/CommunityPanel-CA_p9WwJ.js",
 "./assets/CutListView-CeAXK1Lz.js",
 "./assets/CutViewer-BZcrNO9i.js",
 "./assets/DrawerBoxPage-Bk4_iqg-.js",
 "./assets/DrawingSet-DIzSzBeZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-5MSE6vGl.js",
 "./assets/FeatureMenu-BFhTE0Bp.js",
 "./assets/FitDialog-DfUIirNJ.js",
 "./assets/FixtureCard-BvVZoDB-.js",
 "./assets/FridgePanelDialog-Of5GDtx5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CMMhrsth.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DKgZgqhG.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D-6k1Ozd.js",
 "./assets/InteriorEditor-Zau8YJZG.js",
 "./assets/JobDetailsBox-CR4Vi2ZN.js",
 "./assets/LabelSheets-CEnQc76_.js",
 "./assets/MachineSetup-wgJN2ACn.js",
 "./assets/MatchOverlay-BpPbL6Xh.js",
 "./assets/MaterialSwap-Da3tdQtF.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-vQaPcPof.js",
 "./assets/Model3D-CuxL2eXu.js",
 "./assets/MoneyViews-bO4kr0Hd.js",
 "./assets/NotComplete-qHUckRha.js",
 "./assets/OrdersView-Jd3Sqstv.js",
 "./assets/PartPicture-D_KlNqU7.js",
 "./assets/PatternDialog-D4GrwOB0.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C5kUnR6x.js",
 "./assets/PurchasePanel-DU0Fzdps.js",
 "./assets/QuoteDialog-hoTm6HLh.js",
 "./assets/ReportDialog-INDGVang.js",
 "./assets/RevisionsPanel-8KZzyK__.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D0WXncDF.js",
 "./assets/RoomPanel-KKuerTp5.js",
 "./assets/RoomPlan-mYxLyteq.js",
 "./assets/RunSheets-CQGuMQEp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-NL5qEAB7.js",
 "./assets/SetUpCnc-Dw0KFhNK.js",
 "./assets/ShapeCard-DUaaQCig.js",
 "./assets/ShapeMark-BUPfuXGJ.js",
 "./assets/ShopDrawingsDialog-CxAPZBtD.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C3WuFVY2.js",
 "./assets/ShortcutSheet-j2-QamFW.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-R_OlH4QD.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-XXwI9aMt.js",
 "./assets/TallDoorsDialog-CZ8v4yqz.js",
 "./assets/WallEditor-CnqkykZU.js",
 "./assets/WallElevation-5xKmknhk.js",
 "./assets/WeekView-CuOZkaoH.js",
 "./assets/WhatYouMake-CphRdSm2.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-B7e_BKVG.js",
 "./assets/backupRun-4AB1kZZC.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dt_gBBY3.js",
 "./assets/change-order-O682TEbG.js",
 "./assets/changelog-C5DV3hSu.js",
 "./assets/cnc-r4-ZkOi8.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B8LOu5o8.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CEb-NjBv.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CCbuJ_gV.js",
 "./assets/index-BFi7BcKL.js",
 "./assets/index-CPokG2x6.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser--D1F9aKZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CjVHA_ki.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-tSSxpsr9.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CPWH7OCN.js",
 "./assets/price-book-wiB9R6Fx.js",
 "./assets/priceBookStore-CtGpMM-9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DfbMEqtM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-Aim8BXRo.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B2qgBeuJ.js",
 "./assets/syncRun-DyX0EMCF.js",
 "./assets/syncStatus-Cis8Tk8n.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BIcmQhq4.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D5VLfsoM.js",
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
