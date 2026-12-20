// CabinetCAD 0.7.285: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.285-60b4fe04";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DZCCfN--.js",
 "./assets/AccessoryPicker-CtVZ_ma6.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-FIFCMUvK.js",
 "./assets/ArrangeTools-BcW8jzbQ.js",
 "./assets/AssistantPanel-_LuSfony.js",
 "./assets/BackupPlace-BRFuyXvQ.js",
 "./assets/BallparkDialog-G4nXFhGw.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BChgBT19.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-NI3sfOKO.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-iJyzvQxx.js",
 "./assets/BuiltInDialog-7tnyyEFK.js",
 "./assets/CabinetDrawing-tBKXJvdT.js",
 "./assets/CabinetParts-DNruQJcx.js",
 "./assets/CadImport-BiTbzxc-.js",
 "./assets/CarveDialog-NFd2FtYk.js",
 "./assets/CheatSheet-DYZU0gap.js",
 "./assets/CncPanel-CgtTF8tM.js",
 "./assets/CncQuoteDialog-C0e2PL_f.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D3acvuZO.js",
 "./assets/CommandBox-D0x4KrAI.js",
 "./assets/CommunityPanel-NzC7bLZG.js",
 "./assets/CutListView-kzwClAA2.js",
 "./assets/CutViewer-CeEvR0SX.js",
 "./assets/DrawerBoxPage-D08FOp-M.js",
 "./assets/DrawingSet-M-RoR-4X.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-UEbp3y5V.js",
 "./assets/FeatureMenu-rgV2ol0f.js",
 "./assets/FitDialog-BC54Im1r.js",
 "./assets/FixtureCard-tj1MwpQ_.js",
 "./assets/FridgePanelDialog-B0VPmJND.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BpN1nKCZ.js",
 "./assets/HoodPage-CW61R170.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CyMzYhhl.js",
 "./assets/InteriorEditor-D-I82AVp.js",
 "./assets/JobDetailsBox-CDTLKrma.js",
 "./assets/LabelSheets-BxUZhHI1.js",
 "./assets/MachineSetup-CHpoeoAY.js",
 "./assets/MatchOverlay-mdUpEq_R.js",
 "./assets/MaterialSwap-B72GHMD3.js",
 "./assets/MeasureRoom-BuQqsdJZ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-AYfffsPb.js",
 "./assets/MoneyViews-Dgeo_xtL.js",
 "./assets/NotComplete-BOw5bn_p.js",
 "./assets/OrdersView-Ca7Hse1O.js",
 "./assets/PartPicture-MfRXb59q.js",
 "./assets/PatternDialog-DizS327e.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CAm2wBvN.js",
 "./assets/PurchasePanel-D9dEAmSi.js",
 "./assets/QuoteDialog-BA8G2hzE.js",
 "./assets/ReportDialog-DJpu_hPg.js",
 "./assets/RevisionsPanel-_vln2N4K.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bx6caDME.js",
 "./assets/RoomPanel-CAIdIfUD.js",
 "./assets/RoomPlan-BiNdpam_.js",
 "./assets/RunSheets-Bz2AUlVc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DYLc-TOB.js",
 "./assets/SetUpCnc-BwZRWjCR.js",
 "./assets/ShapeCard-BfHPSP98.js",
 "./assets/ShapeMark-BoA8EFEX.js",
 "./assets/ShopDrawingsDialog-DhJvpNaf.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BMlzTp3I.js",
 "./assets/ShortcutSheet-BzZ4i2u8.js",
 "./assets/SignOffDialog-C1-PyXG9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DF9Rc0o6.js",
 "./assets/TallDoorsDialog-CfBM0GcC.js",
 "./assets/WallEditor-BSCvXNDA.js",
 "./assets/WallElevation-CfQTSSLo.js",
 "./assets/WeekView-CHOoH89c.js",
 "./assets/WhatYouMake-D3ivmqK2.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C55P8BlV.js",
 "./assets/backupRun-CqlW3euG.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C12J0wK4.js",
 "./assets/change-order-B-S5r_Hd.js",
 "./assets/changelog-DpmYFUv8.js",
 "./assets/cnc-D4-jaBQs.js",
 "./assets/commands-DLzNRWdn.js",
 "./assets/commands-Jn8cnMU9.js",
 "./assets/commands-hzGiO-Np.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-COTZ8SZT.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-RAxsibKK.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DzlJ4HQG.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DsvH18Y9.js",
 "./assets/index-BkD5tMv0.css",
 "./assets/index-Nc-d7k00.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DZaYlKjf.js",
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
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BHKAIMSo.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CSStb_1E.js",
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
 "./assets/plugins-B3cUyOly.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BgUMcxno.js",
 "./assets/price-book-C8WVuTFk.js",
 "./assets/priceBookStore-BaAMNYxp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-MkkHM3mT.js",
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
 "./assets/sketchExport-CuWXJxVf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DAlH5Ewv.js",
 "./assets/syncRun-BOjNZj0q.js",
 "./assets/syncStatus-j6dFTvE2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Bgmh-46S.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D2u22wMP.js",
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
