// CabinetCAD 0.7.172: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.172-36e3e258";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BiA434w4.js",
 "./assets/AccessoryPicker-DCGuU_wq.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DRGJm15-.js",
 "./assets/ArrangeTools-CCeU6HNW.js",
 "./assets/AssistantPanel-DlHAeEv3.js",
 "./assets/BackupPlace-Cwry6zY0.js",
 "./assets/BallparkDialog-B65-zMIS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BXFkoDXU.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-UZw3x5G6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-zEfUuH3r.js",
 "./assets/BuiltInDialog-CESq2pR8.js",
 "./assets/CabinetDrawing-DCnek_IU.js",
 "./assets/CabinetParts-B-KDQpf0.js",
 "./assets/CadImport-rk0gA2Bj.js",
 "./assets/CarveDialog-BrzzgYoC.js",
 "./assets/CheatSheet-DDOX4BvW.js",
 "./assets/CncPanel-B3TdzSWM.js",
 "./assets/CncQuoteDialog-CZ9Ja3HV.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DZNSBxa1.js",
 "./assets/CommandBox-CBwQQvvv.js",
 "./assets/CommunityPanel-CtC7VDma.js",
 "./assets/CutListView-CgD_L8rk.js",
 "./assets/CutViewer-Bx0FgSC-.js",
 "./assets/DrawerBoxPage-MvERWX7J.js",
 "./assets/DrawingSet-wrkxNahT.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BttsdJP0.js",
 "./assets/FeatureMenu-DXKVHnQU.js",
 "./assets/FitDialog-C-RdAEqh.js",
 "./assets/FixtureCard-BMxC__dL.js",
 "./assets/FridgePanelDialog-BTI5XtHY.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-ZPMcN4WN.js",
 "./assets/HoodPage-BYCOp_-b.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BTv1ims3.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CmfTbh4k.js",
 "./assets/JobDetailsBox-Dsm5llsL.js",
 "./assets/LabelSheets-ClTYpc2Y.js",
 "./assets/MachineSetup-DbUfQym8.js",
 "./assets/MatchOverlay-BUQPR544.js",
 "./assets/MaterialSwap-ByNI4gLG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-quIDxbau.js",
 "./assets/Model3D-DmxxkGoo.js",
 "./assets/MoneyViews-C0ZqT-zO.js",
 "./assets/NotComplete-BK-ea5ce.js",
 "./assets/OrdersView-BmNTYRh3.js",
 "./assets/PartPicture-BucnFOL1.js",
 "./assets/PatternDialog-CDUgD0mk.js",
 "./assets/Photos-B8UP5OoJ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DBycRctY.js",
 "./assets/QuoteDialog-MySZ00fn.js",
 "./assets/ReportDialog-hZTpcf2M.js",
 "./assets/RevisionsPanel-fen2-5LC.js",
 "./assets/Room3D-9BBqcBR6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Bj4TJBeE.js",
 "./assets/RoomPlan-BYc49wf_.js",
 "./assets/RunSheets-BoIvPb-0.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D8F2yqkY.js",
 "./assets/SetUpCnc-DgdQnOba.js",
 "./assets/ShapeCard-CWRaM4xj.js",
 "./assets/ShapeMark-Bqeq29Fs.js",
 "./assets/ShopDrawingsDialog-ybhSzCmA.js",
 "./assets/ShopFloor-DTi6cC_m.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-t-8Pcg7p.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-PsPjwHJU.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CvTRWTIn.js",
 "./assets/TallDoorsDialog-MtZd6g_9.js",
 "./assets/WallEditor-BZAqHy7J.js",
 "./assets/WallElevation-BkW9j2wk.js",
 "./assets/WeekView-k0n0OUnc.js",
 "./assets/WhatYouMake-CDBte9MD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-nzeGBq-M.js",
 "./assets/backupRun-DGLOX4j8.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-3gdG6u5Y.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CJsK9eqy.js",
 "./assets/change-order-Bfp5uSrK.js",
 "./assets/changelog-D0p-3NeT.js",
 "./assets/cnc-DHQImKFL.js",
 "./assets/commands-BMn07ILQ.js",
 "./assets/commands-B_WcGZa3.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DqVuPDwh.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DIQQTw6c.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B5oVoNSr.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-5mPAVFRj.js",
 "./assets/index-CGdeT4Li.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ByhVyiqc.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CBu5gGB2.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-DXgU_9Jq.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BsDDZo9J.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Gh3s7ZIr.js",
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
 "./assets/plugins-DEZvGY0N.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DsutOUNl.js",
 "./assets/price-book-BkWTWz4l.js",
 "./assets/priceBookStore-MgBn5msx.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cdwgkgxb.js",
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
 "./assets/shopViews-6HIt4-WX.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BhHkrtWG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B__balzU.js",
 "./assets/syncRun-CSXYipBP.js",
 "./assets/syncStatus-CgdTP4EN.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DcTAoN4K.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BA9MGZ9a.js",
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
