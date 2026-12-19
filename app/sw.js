// CabinetCAD 0.7.276: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.276-28a8f45c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DgTJVZ-V.js",
 "./assets/AccessoryPicker-gc2oRKPu.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BI3yr33G.js",
 "./assets/ArrangeTools-CdwXJLmJ.js",
 "./assets/AssistantPanel-BzPdFNxW.js",
 "./assets/BackupPlace-C2MkMxql.js",
 "./assets/BallparkDialog-CZaKAcX6.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BPd-Us-H.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BtPoYHX3.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-nuYlSmrq.js",
 "./assets/BuiltInDialog-DUQcM67P.js",
 "./assets/CabinetDrawing-Bsst9gZ6.js",
 "./assets/CabinetParts-BHPZa0lO.js",
 "./assets/CadImport-AC1sf5eu.js",
 "./assets/CarveDialog-D2xIBb-_.js",
 "./assets/CheatSheet-B3N3UoQX.js",
 "./assets/CncPanel-BpAl9R-v.js",
 "./assets/CncQuoteDialog-DBKAHoVA.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cq_WIMVw.js",
 "./assets/CommandBox-CJzKuNc3.js",
 "./assets/CommunityPanel-B8pPyNbk.js",
 "./assets/CutListView-BRLCid-4.js",
 "./assets/CutViewer-Bgc9zp0v.js",
 "./assets/DrawerBoxPage-CvG9Uru8.js",
 "./assets/DrawingSet-BkNHJwHX.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CJswUdcA.js",
 "./assets/FeatureMenu-CnyrOh4h.js",
 "./assets/FitDialog-N6wULmmI.js",
 "./assets/FixtureCard-BysWNiuY.js",
 "./assets/FridgePanelDialog-Dau2Tn3o.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-wCBkvN_Z.js",
 "./assets/HoodPage-CDxEBMUJ.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D_1nv_FB.js",
 "./assets/InteriorEditor-BENcqY8R.js",
 "./assets/JobDetailsBox-DTSTiGkn.js",
 "./assets/LabelSheets-BCG4tBqt.js",
 "./assets/MachineSetup-BdDUz3qM.js",
 "./assets/MatchOverlay-CT_PvWzk.js",
 "./assets/MaterialSwap-DhiBQSch.js",
 "./assets/MeasureRoom-BtAIstJ8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dp0nYE84.js",
 "./assets/MoneyViews-Duyjznzx.js",
 "./assets/NotComplete-taEwliBM.js",
 "./assets/OrdersView-Bwn5IDSB.js",
 "./assets/PartPicture-vDOEcJ2K.js",
 "./assets/PatternDialog-DvdzG4SJ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-vtSaMTeZ.js",
 "./assets/PurchasePanel-2RRCSKUL.js",
 "./assets/QuoteDialog-CwI2Ezna.js",
 "./assets/ReportDialog-DAVDdzyq.js",
 "./assets/RevisionsPanel-CFuHLNP8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CM5xzx28.js",
 "./assets/RoomPanel-BRUYVdWd.js",
 "./assets/RoomPlan-DnqgKWcI.js",
 "./assets/RunSheets-BtHh8rQW.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-YLsXzi1U.js",
 "./assets/SetUpCnc-DRrCR4IJ.js",
 "./assets/ShapeCard-DM6287d8.js",
 "./assets/ShapeMark-DR7ou1-m.js",
 "./assets/ShopDrawingsDialog-B2G1F2l1.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-GXtzaMOY.js",
 "./assets/ShortcutSheet-B1VLSdna.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CNFUqZzr.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DHeRbX1I.js",
 "./assets/TallDoorsDialog-BwOMYAL3.js",
 "./assets/WallEditor-bZNRwMhh.js",
 "./assets/WallElevation-C4-byawW.js",
 "./assets/WeekView-kQc3ybPD.js",
 "./assets/WhatYouMake-D7OOp6vL.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DYRDvDbF.js",
 "./assets/backupRun-BKl7CNxm.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CNUpel4r.js",
 "./assets/change-order-BAWARKXe.js",
 "./assets/changelog-C_aiOXl_.js",
 "./assets/cnc-BRdAcpGV.js",
 "./assets/commands-CJy6pniI.js",
 "./assets/commands-Co1dOQIK.js",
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
 "./assets/drawnStockNow-D3-IcpJR.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C6ldKy0K.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CiDbghSb.js",
 "./assets/index-DTN6GXV9.css",
 "./assets/index-DoUh1QRI.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D5deQ4c3.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D_tIolPV.js",
 "./assets/outlinesOut-xvI63-90.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CgBqCFhF.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CRMXovh1.js",
 "./assets/price-book-wzVkfjBK.js",
 "./assets/priceBookStore-y009tw4h.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DvZMP3gQ.js",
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
 "./assets/sketchExport-D9FV_TiI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bmfe7TWL.js",
 "./assets/syncRun-TF4qqW4g.js",
 "./assets/syncStatus-C7JseycC.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DgedlKOL.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BSBEoDHL.js",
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
