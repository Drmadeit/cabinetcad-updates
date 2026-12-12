// CabinetCAD 0.7.159: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.159-9ed7ea7c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bj9_t1Uv.js",
 "./assets/AccessoryPicker-C45T5x2B.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-lO5VTuUH.js",
 "./assets/ArrangeTools-GPTKgGPl.js",
 "./assets/AssistantPanel-BN7Rwyn7.js",
 "./assets/BackupPlace-BsQMsGRb.js",
 "./assets/BallparkDialog-zy6rPBem.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DXBdbG6P.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Y297XRzR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-GHldzCrn.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-GaQX3slW.js",
 "./assets/CabinetDrawing-CAEYv-nz.js",
 "./assets/CabinetParts-C3EX3PGZ.js",
 "./assets/CadImport-Bis6kIev.js",
 "./assets/CarveDialog-CHjZRAdE.js",
 "./assets/CheatSheet-CGci7bXT.js",
 "./assets/CncPanel-CrHhUWxY.js",
 "./assets/CncQuoteDialog-0oAhjiTl.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-DlTRbI2o.js",
 "./assets/CommandBox-dt9pvMxn.js",
 "./assets/CommunityPanel-DCK4ghlo.js",
 "./assets/CutListView-CJoqESA8.js",
 "./assets/CutViewer-BKRKW7_T.js",
 "./assets/DrawerBoxPage-DSGY9HQs.js",
 "./assets/DrawingSet-Cvn0VeGQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C9GfUSHx.js",
 "./assets/FeatureMenu-C6gP4L1K.js",
 "./assets/FitDialog-BBa_AH1Q.js",
 "./assets/FixtureCard-DqvZcEd4.js",
 "./assets/FridgePanelDialog-CG8oakKB.js",
 "./assets/HardwarePicker-BBtFHdeO.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DUblLbLh.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BkhrVeGy.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CJHeR1dJ.js",
 "./assets/JobDetailsBox-C1-0r6MG.js",
 "./assets/LabelSheets-Tvlr1mpx.js",
 "./assets/MachineSetup-COjR3zNa.js",
 "./assets/MatchOverlay-Bt0D5K8r.js",
 "./assets/MaterialSwap-BAm9FeBe.js",
 "./assets/MeasureRoom-D4ImqSLX.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CqILbFGr.js",
 "./assets/MoneyViews-Cxp-ANN6.js",
 "./assets/NotComplete-B9l9vdQI.js",
 "./assets/OrdersView-BRDeub8u.js",
 "./assets/PartPicture-fxTtk_BX.js",
 "./assets/PatternDialog-BorRHLjs.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DFBMezv_.js",
 "./assets/PurchasePanel-CP-fvon_.js",
 "./assets/QuoteDialog-Dm-Dirw2.js",
 "./assets/ReportDialog-CrY34r8Y.js",
 "./assets/RevisionsPanel-DMPjzVGI.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Cck0lWso.js",
 "./assets/RoomPanel-rSDECTw2.js",
 "./assets/RoomPlan-BVhM_UND.js",
 "./assets/RunSheets-CjrpEo3K.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-coQaWCVM.js",
 "./assets/SetUpCnc-C4vi0V1l.js",
 "./assets/ShapeCard-U7-_OUSe.js",
 "./assets/ShapeMark-B_kLABeZ.js",
 "./assets/ShopDrawingsDialog-BimsYyEM.js",
 "./assets/ShopFloor-Bf8k_q1V.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DlljHt9Z.js",
 "./assets/SignOffDialog-2BKqAcO_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dn5fpNyy.js",
 "./assets/TallDoorsDialog-DfTN59jB.js",
 "./assets/WallEditor-B_AxWdRT.js",
 "./assets/WallElevation-B-BuoEFm.js",
 "./assets/WeekView-Crds3ZJM.js",
 "./assets/WhatYouMake-B34dJnmf.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DaKG20KY.js",
 "./assets/backupRun-BrbxCcVp.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CSQJpAsE.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Ci6oOQKE.js",
 "./assets/change-order-jCfFAfJv.js",
 "./assets/changelog-CQU7CVMg.js",
 "./assets/cnc-C5D1jOeP.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-xLGh_oEl.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DvtK0EMR.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CF_9eTKc.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DgCSXL74.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cx2Jn17q.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DDCJhyUu.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BPELlHSc.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BRyMiOz3.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-D2SOIwBp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CXwjo4Fp.js",
 "./assets/price-book-BlLvQfdR.js",
 "./assets/priceBookStore-DGrRC3pW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BvJ2gzxf.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BqFIO-gO.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DICFs1H_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CzoOPvtP.js",
 "./assets/syncRun-DYeVdROz.js",
 "./assets/syncStatus-ibRGPzWW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DHBvEuGV.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Ir_H1Z1N.js",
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
