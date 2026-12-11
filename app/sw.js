// CabinetCAD 0.7.135: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.135-2d10961e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B_kQByhq.js",
 "./assets/AccessoryPicker-Dls8tqHK.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CWX592bH.js",
 "./assets/ArrangeTools-7qRpbf9q.js",
 "./assets/AssistantPanel-Ce_KPxNF.js",
 "./assets/BackupPlace-Cj2r2rxL.js",
 "./assets/BallparkDialog-Dwg5G0dP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B05UPCXn.js",
 "./assets/BuildSheets-0Cw0Zdfy.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CLeU6Vv9.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CUwAo4dq.js",
 "./assets/CabinetDrawing-CGD7Imp0.js",
 "./assets/CabinetParts-ClSlbSeG.js",
 "./assets/CadImport-MOCBQUBK.js",
 "./assets/CarveDialog-DDh3QbFx.js",
 "./assets/CheatSheet-BnB036ta.js",
 "./assets/CncPanel-DupnvRhU.js",
 "./assets/CncQuoteDialog-DOhlZYzw.js",
 "./assets/CommandBox-qOyskiQG.js",
 "./assets/CommunityPanel-CPQZx4l5.js",
 "./assets/CutListView-DZzP0kAF.js",
 "./assets/CutViewer-BtiQEq00.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Dfm1bKlM.js",
 "./assets/DrawingSet-C_9t1kue.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CbWUbO1V.js",
 "./assets/FeatureMenu-DgLMoD-Y.js",
 "./assets/FitDialog-CLPNIHLS.js",
 "./assets/FixtureCard-B9Od-688.js",
 "./assets/FridgePanelDialog-DtGXSxv4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BcZNs7Cu.js",
 "./assets/HoodPage-0cftra_9.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-C5uk84CL.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DOpBjA5u.js",
 "./assets/JobDetailsBox-D5_67mh6.js",
 "./assets/LabelSheets-BcW_KwWf.js",
 "./assets/MachineSetup-D0eI-yXA.js",
 "./assets/MatchOverlay-BQQFOBOc.js",
 "./assets/MaterialSwap-DzyKvrZ9.js",
 "./assets/MeasureRoom-DVu3_rR0.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CxTvRfEN.js",
 "./assets/MoneyViews-D0jISvhh.js",
 "./assets/NotComplete-CL4KaQLC.js",
 "./assets/OrdersView-BaFxVoJ2.js",
 "./assets/PartPicture-CCvTZYbv.js",
 "./assets/PatternDialog-S_GgdqTK.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DEV-36Tw.js",
 "./assets/PurchasePanel-CMdF2Ze4.js",
 "./assets/QuoteDialog-DGK3w-5f.js",
 "./assets/ReportDialog-BtGNIeRc.js",
 "./assets/RevisionsPanel-nqIFSHeB.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CMTeOAHB.js",
 "./assets/RoomPanel-DqocwpVq.js",
 "./assets/RoomPlan-Cs5y6eco.js",
 "./assets/RunSheets-DkJ0CUJS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DXgh1qYe.js",
 "./assets/SetUpCnc-D71oPeTj.js",
 "./assets/ShapeCard-CoXhUrw5.js",
 "./assets/ShapeMark-Dw7-pc-K.js",
 "./assets/ShopDrawingsDialog-LcB9LUea.js",
 "./assets/ShopFloor-DIGs1H8_.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-g9LCJiV4.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-TEYsUgvs.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C3Vdgimt.js",
 "./assets/TallDoorsDialog-Bg5iKmpD.js",
 "./assets/WallEditor-Adzfx6ll.js",
 "./assets/WallElevation-CO4XVwyC.js",
 "./assets/WeekView-Cy3FdSBb.js",
 "./assets/WhatYouMake-C7DNdo4d.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CjAvzk5X.js",
 "./assets/backupRun-H5Wintde.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-D6BYttSE.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D-AXBy2z.js",
 "./assets/change-order-C2L67gde.js",
 "./assets/changelog-DpFWuVYd.js",
 "./assets/cnc-CUoqaKpx.js",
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
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-4borC6Qn.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CwoLBI2l.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BTNa56GZ.js",
 "./assets/index-Bgih0VHr.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CkuaJR6a.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-B8_NUpxt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DjGWcXEH.js",
 "./assets/outlinesOut-CuVoAiSL.js",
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
 "./assets/plugins-BBNL91-L.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D7uczisX.js",
 "./assets/price-book-yBdaUgV0.js",
 "./assets/priceBookStore-BLQwbbzu.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CorNUxW7.js",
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
 "./assets/shopViews-BOscP9k8.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BAaEpaM_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-E8W5wdVi.js",
 "./assets/syncRun-Dp1N4kkd.js",
 "./assets/syncStatus-ahPW9r56.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-m2SY0MSV.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-OA_1Z8VN.js",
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
