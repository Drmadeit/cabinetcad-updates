// CabinetCAD 0.7.266: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.266-06a48608";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BBJ61sYB.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-om6xh4P5.js",
 "./assets/AccountPlace-DVTuopTC.js",
 "./assets/ArrangeTools-BgSstdrQ.js",
 "./assets/AssistantPanel-CbCUrP7-.js",
 "./assets/BackupPlace-lUnMv_-4.js",
 "./assets/BallparkDialog-DQV-Z7Jx.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bm77-pov.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dfi5jnvL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Cf6ST8_f.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DlbnZ77Z.js",
 "./assets/CabinetDrawing-DQvCzOhk.js",
 "./assets/CabinetParts-Dmq_NS5x.js",
 "./assets/CadImport-Dpgf0FJ1.js",
 "./assets/CarveDialog-CsFNniXj.js",
 "./assets/CheatSheet-B3GdJv5E.js",
 "./assets/CncPanel-DR20Yqbv.js",
 "./assets/CncQuoteDialog--xnncAcI.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Co1Im7A4.js",
 "./assets/CommandBox-DETjHHe_.js",
 "./assets/CommunityPanel-33USZM1s.js",
 "./assets/CutListView-CZkh0tRa.js",
 "./assets/CutViewer-B-ukWptY.js",
 "./assets/DrawerBoxPage-BYyD0yUT.js",
 "./assets/DrawingSet-Bu9BiiKh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CHDlknPz.js",
 "./assets/FeatureMenu-DXL-a5fi.js",
 "./assets/FitDialog-CCgcPrsc.js",
 "./assets/FixtureCard-DIdGqiP2.js",
 "./assets/FridgePanelDialog-BekL3A6E.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dv_vk_tn.js",
 "./assets/HoodPage-Bcl8Gf7N.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DD_EUjwE.js",
 "./assets/InteriorEditor-VVBm4QTC.js",
 "./assets/JobDetailsBox-CTaVORQy.js",
 "./assets/LabelSheets-BfohX8e_.js",
 "./assets/MachineSetup-D7X16tJN.js",
 "./assets/MatchOverlay-DJPd2avg.js",
 "./assets/MaterialSwap-BD77Mmq3.js",
 "./assets/MeasureRoom-B64_4Idz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DErChDif.js",
 "./assets/MoneyViews-DYe5zVfA.js",
 "./assets/NotComplete-s2ViKGa3.js",
 "./assets/OrdersView-CE2D2gjK.js",
 "./assets/PartPicture-0Us78lPv.js",
 "./assets/PatternDialog-BTse0OMw.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D9-Y96lF.js",
 "./assets/PurchasePanel-DMlJxygm.js",
 "./assets/QuoteDialog-VOC6rRP_.js",
 "./assets/ReportDialog-CRuvRxyv.js",
 "./assets/RevisionsPanel-Cf-8npJG.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-rtj_e40q.js",
 "./assets/RoomPanel-CNqiukZy.js",
 "./assets/RoomPlan-eAxGyNJN.js",
 "./assets/RunSheets-CdirDnTi.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-70T1uLUm.js",
 "./assets/SetUpCnc-CTeJvX-P.js",
 "./assets/ShapeCard-9Ba2D7Ny.js",
 "./assets/ShapeMark-Cpz39ohk.js",
 "./assets/ShopDrawingsDialog-C6KN-MYW.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DRhB7hm4.js",
 "./assets/ShortcutSheet-DcX7hELM.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-zSy1fdV4.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BkWBo2mq.js",
 "./assets/TallDoorsDialog-yZo2jCxf.js",
 "./assets/WallEditor-Dh9TVIVt.js",
 "./assets/WallElevation-ByZL2S2J.js",
 "./assets/WeekView-CEhPz8hB.js",
 "./assets/WhatYouMake-DaysyEN_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-vRlNXXGo.js",
 "./assets/backupRun-Dr0mqzYL.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BUHYJHIY.js",
 "./assets/change-order-BGEsRKcG.js",
 "./assets/changelog-BkIQ9kL6.js",
 "./assets/cnc-DxABcoli.js",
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
 "./assets/drawnStockNow-BKBftt9n.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BDqpK0rD.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C4kPIYeV.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-DZ9jKzQk.js",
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
 "./assets/node.browser-D3mxoNIp.js",
 "./assets/outlinesOut-BBIUWC3q.js",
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
 "./assets/plugins-b_y1OXKd.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BH6D7mSx.js",
 "./assets/price-book-DFisDr28.js",
 "./assets/priceBookStore-DTnopunw.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DpfAP876.js",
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
 "./assets/sketchExport-iGdAbSfx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BO34zDql.js",
 "./assets/syncRun-BYNwAGY_.js",
 "./assets/syncStatus-BE-cw7yw.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-hLXUH7a6.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CijyeDJt.js",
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
