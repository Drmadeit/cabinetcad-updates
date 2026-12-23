// CabinetCAD 0.7.375: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.375-7898c04e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-kj2owVSL.js",
 "./assets/AccessoryPicker-DofUTztG.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bf80i6CJ.js",
 "./assets/ArrangeTools-BL5MZwZV.js",
 "./assets/AssistantPanel-Cfjc4Oes.js",
 "./assets/BackupPlace-DvyABGtE.js",
 "./assets/BallparkDialog-D30G5HqQ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BTtOUpGl.js",
 "./assets/BuildSheets-5UsOI7_Z.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BlQoiQTm.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Ca7IYQh1.js",
 "./assets/CabinetDrawing-BWlvVzUV.js",
 "./assets/CabinetParts-IuGAOgkX.js",
 "./assets/CadImport-C3-g6ozS.js",
 "./assets/CarveDialog-BDn2frGW.js",
 "./assets/CheatSheet-7gGQmNCR.js",
 "./assets/CncPanel-D1h2wNeX.js",
 "./assets/CncQuoteDialog-H_zSU0x5.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DmCM3BHj.js",
 "./assets/CommandBox-DKj9FTjq.js",
 "./assets/CommunityPanel-BRt7BVcB.js",
 "./assets/CutListView-C2faKywS.js",
 "./assets/CutViewer-C2nG10N-.js",
 "./assets/DrawerBoxPage-DqP9WAQN.js",
 "./assets/DrawingSet-Co3ytnn2.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CODSx2KF.js",
 "./assets/FeatureMenu-CqcGLNea.js",
 "./assets/FitDialog-C2b6P0gM.js",
 "./assets/FixtureCard-Cqml0mC8.js",
 "./assets/FridgePanelDialog-DMjZRvaM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-E37KVumo.js",
 "./assets/HoodPage-DLyzFL5X.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-CUx7e60o.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CF80ELlK.js",
 "./assets/IslandBack-DWKYYvY1.js",
 "./assets/JobDetailsBox-B2_XFWJV.js",
 "./assets/LabelSheets-C0hnll8m.js",
 "./assets/MachineSetup--I32jrOx.js",
 "./assets/MatchOverlay-DkKvHzeF.js",
 "./assets/MaterialSwap-B09S3JPP.js",
 "./assets/MeasureRoom-B5UWzwoH.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-xQilkFG2.js",
 "./assets/MoneyViews-CekjmGaj.js",
 "./assets/NotComplete-tNeUhLAw.js",
 "./assets/OrdersView-CWd7Yfp0.js",
 "./assets/PartPicture-4l3hgy3y.js",
 "./assets/PatternDialog-CQFMEJ5f.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BxD819R6.js",
 "./assets/PurchasePanel-BzQI6_yv.js",
 "./assets/QuoteDialog-F0YObfUL.js",
 "./assets/ReportDialog-CIUVRJqP.js",
 "./assets/RevisionsPanel-Cs1usvtd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BlkUpyHI.js",
 "./assets/RoomPanel-BlZqvoUF.js",
 "./assets/RoomPlan-D_a38MvS.js",
 "./assets/RunSheets-Ddygeh9J.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BqiDOg_0.js",
 "./assets/SetUpCnc-Ca7tM6Sf.js",
 "./assets/ShapeCard-Dux352Yy.js",
 "./assets/ShapeMark-Bc9XU_T5.js",
 "./assets/ShopDrawingsDialog-DSiqayYg.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DhcfqS-i.js",
 "./assets/ShortcutSheet-BJ5weMYE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DwLKIjQr.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cq0cp2NU.js",
 "./assets/TallDoorsDialog-XdGd-9Uq.js",
 "./assets/WallEditor-DBVmC20q.js",
 "./assets/WallElevation-CBBxEjkF.js",
 "./assets/WeekView-Dphz0dax.js",
 "./assets/WhatYouMake-DWyvDZcR.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BTAzgrKk.js",
 "./assets/assistant-FZCUHE8c.js",
 "./assets/backupRun-Bd13Flv9.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CU4v0gtY.js",
 "./assets/bought-cabinets-g5UrKePR.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-1cyfCe8W.js",
 "./assets/change-order-21wzTrH7.js",
 "./assets/changelog-7W9wSaYy.js",
 "./assets/cnc-BuNmGuCx.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-cwaokKYB.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-QLBnT46W.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BHWVXNmO.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DYhB_02P.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DSpNC1Ex.js",
 "./assets/host-DixDNT09.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CfRPm9Yo.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-BpWvU0Pn.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-sWO7AYn0.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BNz-Rq3W.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-Df467FBO.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-BpOfqsAv.js",
 "./assets/plugins-BTQ4SvSe.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-n2QAPXwE.js",
 "./assets/price-spAUh9_i.js",
 "./assets/priceBookStore-vQW3RqTC.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DgDbq4Cv.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BfExqM3Q.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-dUz6Ega1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-C7vOkwg2.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-kDwCXckk.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-aEw3Y6KM.js",
 "./assets/syncRun-BkhrJZn3.js",
 "./assets/syncStatus-DKdOGci1.js",
 "./assets/template-F866tIe3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CZeFCLxu.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B7Bp9uMI.js",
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
