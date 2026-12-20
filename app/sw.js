// CabinetCAD 0.7.294: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.294-7fb4f86c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-t8q6Qsu4.js",
 "./assets/AccessoryPicker-BiGtiGM6.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DEfejW6i.js",
 "./assets/ArrangeTools-6UK-jPzA.js",
 "./assets/AssistantPanel-5wXTySQX.js",
 "./assets/BackupPlace-Ct68lPG7.js",
 "./assets/BallparkDialog-35G5rlEs.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DAAJh5xP.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DsB3g_V9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CV1VU03-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BRO0WFHl.js",
 "./assets/CabinetDrawing-5FR3opQa.js",
 "./assets/CabinetParts-DhM9o-Pb.js",
 "./assets/CadImport-CW0rSBrC.js",
 "./assets/CarveDialog-BP0rusFr.js",
 "./assets/CheatSheet-Bn48LS09.js",
 "./assets/CncPanel-HjyXZKfr.js",
 "./assets/CncQuoteDialog-B8PPwTSk.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CgkoV6cn.js",
 "./assets/CommandBox-DGHD8INj.js",
 "./assets/CommunityPanel-DDqUnOXY.js",
 "./assets/CutListView-W-Vup_ZG.js",
 "./assets/CutViewer-DJGYpjmU.js",
 "./assets/DrawerBoxPage-jyEuLnTm.js",
 "./assets/DrawingSet-C8Ov6yKW.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-IsmuTMJh.js",
 "./assets/FeatureMenu-Ce40Kl6c.js",
 "./assets/FitDialog-DHPN-Lpw.js",
 "./assets/FixtureCard-BMH8GbHk.js",
 "./assets/FridgePanelDialog-1ZZfec8f.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DTqthiT2.js",
 "./assets/HoodPage-DD3nHAVX.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BCUC8O_d.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CjzY9a6S.js",
 "./assets/IslandBack-6ZcoKfgg.js",
 "./assets/JobDetailsBox-CiZmJ-12.js",
 "./assets/LabelSheets-D3CoOexc.js",
 "./assets/MachineSetup-yB3zswiN.js",
 "./assets/MatchOverlay-BBhSFkG5.js",
 "./assets/MaterialSwap-CPVhGoZh.js",
 "./assets/MeasureRoom-C5F_OXsi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BLNbYzgX.js",
 "./assets/MoneyViews-Dvd6IJ-y.js",
 "./assets/NotComplete-C8AVnwQg.js",
 "./assets/OrdersView-DsjbxUkj.js",
 "./assets/PartPicture-Cq15By5i.js",
 "./assets/PatternDialog-Bnqiv0m6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D2-saX5y.js",
 "./assets/PurchasePanel-Dgw6RdeP.js",
 "./assets/QuoteDialog-C4XYxLgP.js",
 "./assets/ReportDialog-BuHXestw.js",
 "./assets/RevisionsPanel-Dx4TE5Mz.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-vulHxAlT.js",
 "./assets/RoomPanel-B1GNZsDg.js",
 "./assets/RoomPlan-DzpB7FSI.js",
 "./assets/RunSheets-CuROTPb3.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-HmR4jE6C.js",
 "./assets/SetUpCnc-BugZhY2w.js",
 "./assets/ShapeCard-Bkxs_sct.js",
 "./assets/ShapeMark-BR1Y-zXH.js",
 "./assets/ShopDrawingsDialog-Dyi6-PsG.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BuC4dpJl.js",
 "./assets/ShortcutSheet-B5tkjDDl.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-wBD2PRZU.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BN-Y_DJj.js",
 "./assets/TallDoorsDialog-leIeAWge.js",
 "./assets/WallEditor-BjGpUndH.js",
 "./assets/WallElevation-C51pA95a.js",
 "./assets/WeekView-BG53Kwbf.js",
 "./assets/WhatYouMake-C3SXMBRN.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-xtEQkros.js",
 "./assets/back-side-_VCrxssm.js",
 "./assets/backupRun-DMS4M8eF.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-fMe5W3t0.js",
 "./assets/change-order-KbI6fClN.js",
 "./assets/changelog-CtYAzJTE.js",
 "./assets/cnc-D8PvekWL.js",
 "./assets/commands-D2Zkgegp.js",
 "./assets/commands-DdONDArt.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Due0WwHv.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-fIMCc5-s.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DT4D6jr0.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C_rTqX99.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BBvQyrdW.js",
 "./assets/index-Cu8N3Lv2.css",
 "./assets/index-DllzS_CX.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-K7_yaQuf.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CMcAw_iX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-tpeDp4x5.js",
 "./assets/model-CIeWSJop.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-rdJNLsHf.js",
 "./assets/outlinesOut-nIm6RAty.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-9b_jCP4Y.js",
 "./assets/photos-dtz06JbE.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BGHUE8mL.js",
 "./assets/plugins-EWJUcLpU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-PlsBOqne.js",
 "./assets/price-book-CE4EekCH.js",
 "./assets/priceBookStore-8uXgcTS0.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-tLi2fxG2.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BYGxwStA.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Br6LWtt7.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bt5IRbZI.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BUhCu4Fl.js",
 "./assets/sketchExport-BXPZker7.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-kPOKkNiB.js",
 "./assets/syncRun-BLC1hthg.js",
 "./assets/syncStatus-B_If4_hn.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DhqjKobF.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CkJzp_P4.js",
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
