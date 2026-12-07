// CabinetCAD 0.7.68: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.68-724dee4d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dt4axsUZ.js",
 "./assets/AccessoryPicker-CdpV6dNt.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BWD3cQSR.js",
 "./assets/ArrangeTools-1me4En6D.js",
 "./assets/AssistantPanel-BXrV5TTr.js",
 "./assets/BackupPlace-nhU-z0f5.js",
 "./assets/BallparkDialog-JvTC9fp-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BIvq522x.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DU12EynS.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-B1FBsOFL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-V1vvcWlW.js",
 "./assets/CabinetDrawing-CLOukOxD.js",
 "./assets/CabinetParts-Bpm08PKt.js",
 "./assets/CadImport-d_JulrVM.js",
 "./assets/CarveDialog-jvOKv5Xc.js",
 "./assets/CheatSheet-D-laf2o1.js",
 "./assets/CncPanel-BxsWsqk1.js",
 "./assets/CncQuoteDialog-CiaBQXCY.js",
 "./assets/CommandBox-CzMN3FB_.js",
 "./assets/CommunityPanel-BbOC8fy2.js",
 "./assets/CutListView-z620xOiW.js",
 "./assets/CutViewer-B3brLBy4.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-D8ZA2prt.js",
 "./assets/DrawingSet-D4g-s8ac.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C5vXCArq.js",
 "./assets/FeatureMenu-DieGZSiL.js",
 "./assets/FitDialog-DU8B16Ty.js",
 "./assets/FixtureCard-C6UsEYXo.js",
 "./assets/FridgePanelDialog-1QNBBzBb.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CXpoX39K.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-tRqpdbRG.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-t1mwyX2C.js",
 "./assets/InteriorEditor-DntQ8quI.js",
 "./assets/JobDetailsBox-Dsi3Uopn.js",
 "./assets/LabelSheets-gLGqD6KO.js",
 "./assets/MachineSetup-Bq7hGVec.js",
 "./assets/MatchOverlay-h_2VrAJ2.js",
 "./assets/MaterialSwap-D89lhUKO.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-gscq6v5Z.js",
 "./assets/Model3D-Dzme5X02.js",
 "./assets/MoneyViews-DwAJ_han.js",
 "./assets/NotComplete-BaTCiCci.js",
 "./assets/OrdersView-CHJ_I4vv.js",
 "./assets/PartPicture-B18TnWUP.js",
 "./assets/PatternDialog-DkKlb5np.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cd3MMSYP.js",
 "./assets/PurchasePanel-BUaIp_lA.js",
 "./assets/QuoteDialog-BBGtuvPV.js",
 "./assets/ReportDialog-PeXsO6i4.js",
 "./assets/RevisionsPanel-MpehNEJ6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C0l0xGCN.js",
 "./assets/RoomPanel-60NymMIK.js",
 "./assets/RoomPlan-BP6-57mt.js",
 "./assets/RunSheets-Byf0BWjP.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-0EqmfaTd.js",
 "./assets/SetUpCnc-D7OiGCf0.js",
 "./assets/ShapeCard-3G568een.js",
 "./assets/ShapeMark-D-x8eIc7.js",
 "./assets/ShopDrawingsDialog-5Rb2Fj-Y.js",
 "./assets/ShopFloor-CUKxLdC0.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BvmRGZMe.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-XJZ9KcEt.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CMUrxquO.js",
 "./assets/TallDoorsDialog-DcdOloZU.js",
 "./assets/WallEditor-DZW96Tew.js",
 "./assets/WallElevation-MkE4P0oX.js",
 "./assets/WeekView-BDvJSuSc.js",
 "./assets/WhatYouMake-BRyJ8eOs.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BfO5NUtH.js",
 "./assets/backupRun-cBNjJcx4.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-N8oOryl_.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BkGG2N7w.js",
 "./assets/change-order-bGWnPCvr.js",
 "./assets/changelog-B9etu0my.js",
 "./assets/cnc-DdgorULb.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-xOxubul2.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DLI1v_zF.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-Ba4cKPGW.js",
 "./assets/index-BxAYyfaA.css",
 "./assets/index-YJFfI6Tw.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D3bSnD58.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CtQncMJr.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DOqoi0xS.js",
 "./assets/outlinesOut-BdGdjL02.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DyW1T0YD.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B75KB16e.js",
 "./assets/price-book-BaQo67Xf.js",
 "./assets/priceBookStore-Cg8L9aR2.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cy80hgj3.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-LoOzEcaF.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-Dk8uw5xL.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C2GYwZV3.js",
 "./assets/syncRun-sJijiTLN.js",
 "./assets/syncStatus-C0edlUcO.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BV5PHaFS.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-VlHv6vl0.js",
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
