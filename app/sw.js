// CabinetCAD 0.7.290: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.290-99d12c2d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CPLRIzop.js",
 "./assets/AccessoryPicker-Bamu_KIj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CBbBVMpp.js",
 "./assets/ArrangeTools-CLxVfTc3.js",
 "./assets/AssistantPanel-BSMgcZ8A.js",
 "./assets/BackupPlace-BsCnKrFZ.js",
 "./assets/BallparkDialog-DCdvOR_V.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D3nzEUJL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DiOZ7V1I.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BcRe_yw8.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-VL_BaJFk.js",
 "./assets/CabinetDrawing-D3MDQRtf.js",
 "./assets/CabinetParts-BF-zT9Cq.js",
 "./assets/CadImport-Bp4i_NK6.js",
 "./assets/CarveDialog-Dp8Xhz_W.js",
 "./assets/CheatSheet-pCA3UjZV.js",
 "./assets/CncPanel-QzQGvyr-.js",
 "./assets/CncQuoteDialog-DEy4AD06.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-oMX5ge4w.js",
 "./assets/CommandBox-_4geRk3l.js",
 "./assets/CommunityPanel-BMYwa_XC.js",
 "./assets/CutListView-B_3dvHnt.js",
 "./assets/CutViewer-BlEqjSL4.js",
 "./assets/DrawerBoxPage-C_PnYBT9.js",
 "./assets/DrawingSet-UONO6mcB.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-0yrZW65z.js",
 "./assets/FeatureMenu-BMeX7Hov.js",
 "./assets/FitDialog-B2g2YVK5.js",
 "./assets/FixtureCard-CJnpuguj.js",
 "./assets/FridgePanelDialog-DZV2kyGs.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C4PIel_p.js",
 "./assets/HoodPage-Cegs0efY.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Br0v-jWF.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BIsAxzLD.js",
 "./assets/JobDetailsBox-Cbu-c-ys.js",
 "./assets/LabelSheets-BJf6Ih3l.js",
 "./assets/MachineSetup-DJYGgtu8.js",
 "./assets/MatchOverlay-CzO90bAl.js",
 "./assets/MaterialSwap-DZ7vEo7y.js",
 "./assets/MeasureRoom-Bgty_RdT.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-As1bxn1k.js",
 "./assets/MoneyViews-Btbi280b.js",
 "./assets/NotComplete-B2aQcEt4.js",
 "./assets/OrdersView-C0UPpD9c.js",
 "./assets/PartPicture-CaF03Hnb.js",
 "./assets/PatternDialog-D4lHAQFM.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BHmnGr6-.js",
 "./assets/PurchasePanel-CWkucAQN.js",
 "./assets/QuoteDialog-DPfVON0J.js",
 "./assets/ReportDialog-CcaklbPH.js",
 "./assets/RevisionsPanel-BtwZf0e5.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-vnsZiNH7.js",
 "./assets/RoomPanel-Ba4P4KX-.js",
 "./assets/RoomPlan-C1QM9Lvq.js",
 "./assets/RunSheets-B_LoKKOm.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DOXwKK7L.js",
 "./assets/SetUpCnc-r2_nBFUq.js",
 "./assets/ShapeCard-DaX9zu8B.js",
 "./assets/ShapeMark-D8znFsyS.js",
 "./assets/ShopDrawingsDialog-BPUHqDtl.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DJSXMKB-.js",
 "./assets/ShortcutSheet-Cxa0jHLf.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C8oJT835.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DlJHlRCC.js",
 "./assets/TallDoorsDialog-CxI1nK2V.js",
 "./assets/WallEditor-bgTZsrAQ.js",
 "./assets/WallElevation-DMhPIbHb.js",
 "./assets/WeekView-C2sUfoTl.js",
 "./assets/WhatYouMake-CRniz9Ax.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CyQwTiH8.js",
 "./assets/backupRun-BJlhUSTF.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D3sGfMCP.js",
 "./assets/change-order-B1msHy82.js",
 "./assets/changelog-tO7LXquk.js",
 "./assets/cnc-BvPsBvyz.js",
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
 "./assets/drawnStockNow-TNwtCO-E.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BO-_XDCE.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-c4e6phBB.js",
 "./assets/index-BkD5tMv0.css",
 "./assets/index-C4j_AUVO.js",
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
 "./assets/model-Dl8Lezkv.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DHXUhjkh.js",
 "./assets/outlinesOut-DiwIuIXp.js",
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
 "./assets/plugins-D-XqML4g.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DhFUAvir.js",
 "./assets/price-book-DXhk8KlB.js",
 "./assets/priceBookStore-XQyNzTDp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-wdgqSl4H.js",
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
 "./assets/shopViews-6t_pfE9s.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-BlaJQHtK.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CdZkCgnh.js",
 "./assets/syncRun-C0p0TBng.js",
 "./assets/syncStatus-EOy5LNFe.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B6eR6Vp2.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Blw6S5_0.js",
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
