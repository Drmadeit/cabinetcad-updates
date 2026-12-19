// CabinetCAD 0.7.269: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.269-767b3b90";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-b_bKbIdR.js",
 "./assets/AccessoryPicker-Drwv6CtE.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BJDi5-kl.js",
 "./assets/ArrangeTools-B7qy3-53.js",
 "./assets/AssistantPanel-BwkpjA2W.js",
 "./assets/BackupPlace-BsnZomxe.js",
 "./assets/BallparkDialog-d5h7dlwN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ChDYff1q.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CbHpEZKv.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C7x_VBNt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-7NmYpoVs.js",
 "./assets/CabinetDrawing-BE1ohVOl.js",
 "./assets/CabinetParts-a3VDI-kI.js",
 "./assets/CadImport-C2ATxdgG.js",
 "./assets/CarveDialog-Brkkuzvb.js",
 "./assets/CheatSheet-BlAubYIB.js",
 "./assets/CncPanel-B0kj_CF2.js",
 "./assets/CncQuoteDialog-DtvQQTgq.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DIW1WpMV.js",
 "./assets/CommandBox-CiziNTBc.js",
 "./assets/CommunityPanel-7s5r4a3z.js",
 "./assets/CutListView-BwNCCZLX.js",
 "./assets/CutViewer-CKzkpW9O.js",
 "./assets/DrawerBoxPage-CkJEvyKN.js",
 "./assets/DrawingSet-CwyCoBhg.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C0W-PM-4.js",
 "./assets/FeatureMenu-C7dJRdSH.js",
 "./assets/FitDialog-_2iInkFU.js",
 "./assets/FixtureCard-CSO1_gPa.js",
 "./assets/FridgePanelDialog-Bn_Kmel_.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_ErIpOS.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-baTYa7Fj.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Bh9-gbZ9.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BWIyMLqK.js",
 "./assets/JobDetailsBox-CXYZkcro.js",
 "./assets/LabelSheets-DSuAn0DO.js",
 "./assets/MachineSetup-B6WiI1iW.js",
 "./assets/MatchOverlay-m-i4V31X.js",
 "./assets/MaterialSwap-BtNhWDfQ.js",
 "./assets/MeasureRoom-BfC3Aug1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CueGNNdc.js",
 "./assets/MoneyViews-BYlSYSmf.js",
 "./assets/NotComplete-Dus7E263.js",
 "./assets/OrdersView-Ctvu50KH.js",
 "./assets/PartPicture-Bxm9OBhE.js",
 "./assets/PatternDialog-DYd3at5P.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C4OXupdJ.js",
 "./assets/PurchasePanel-DlVY6aBT.js",
 "./assets/QuoteDialog-1FD4Ln0C.js",
 "./assets/ReportDialog-BSXTP0Qm.js",
 "./assets/RevisionsPanel-D18Z7DZO.js",
 "./assets/Room3D-BCQJUavZ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-QxhqZzb6.js",
 "./assets/RoomPlan-ClnghmJc.js",
 "./assets/RunSheets-BfADjP_a.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CqPYK5MK.js",
 "./assets/SetUpCnc-5hPzz9s2.js",
 "./assets/ShapeCard-B1ShuLbD.js",
 "./assets/ShapeMark-BABjsg-L.js",
 "./assets/ShopDrawingsDialog-VruKHjQw.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BNglGylM.js",
 "./assets/ShortcutSheet-D_oiIdQh.js",
 "./assets/SignOffDialog-Bsv-GqaM.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-HUDrvdw7.js",
 "./assets/TallDoorsDialog-0ymQ8ij-.js",
 "./assets/WallEditor-B0QPk02L.js",
 "./assets/WallElevation-uI6yPdbp.js",
 "./assets/WeekView-ggge8eK_.js",
 "./assets/WhatYouMake-HLqZYY6c.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BL-IDqxc.js",
 "./assets/backupRun-BaV8uECl.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DxlHtOb-.js",
 "./assets/change-order-DVJ3uEQl.js",
 "./assets/changelog-B0-tuj6h.js",
 "./assets/cnc-BJIj9GS8.js",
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
 "./assets/drawnStockNow-8O58n2Jk.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CZ9C4TMe.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cd3f_CCy.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-CXWjxWl8.js",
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
 "./assets/node.browser-Civa6Ljc.js",
 "./assets/outlinesOut-BEogLcX7.js",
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
 "./assets/plugins-D6wiV3SI.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CmKxDizW.js",
 "./assets/price-book-B6JHEvzF.js",
 "./assets/priceBookStore-VWBVGJz4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CNM653ed.js",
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
 "./assets/sketchExport-T70eSaBY.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CwMNO7_Q.js",
 "./assets/syncRun-Z7Ia-iYF.js",
 "./assets/syncStatus-DPvhGRmD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-cMTnWM04.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Cfm3YWaQ.js",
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
