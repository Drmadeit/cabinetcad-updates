// CabinetCAD 0.7.357: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.357-29bb161c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dp10MQe7.js",
 "./assets/AccessoryPicker-C5AkigKQ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D5UUwVnk.js",
 "./assets/ArrangeTools-CIDvPbWp.js",
 "./assets/AssistantPanel-ChWBzSU7.js",
 "./assets/BackupPlace-DKHiP_np.js",
 "./assets/BallparkDialog-DLQ7Umer.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CdgvguCH.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DlgOD4Zb.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Cm31s5o7.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-l_UywAvX.js",
 "./assets/CabinetDrawing-DDJSc6Yq.js",
 "./assets/CabinetParts-CyokzdsQ.js",
 "./assets/CadImport-DNj53BUa.js",
 "./assets/CarveDialog-BcoSDClG.js",
 "./assets/CheatSheet-aR06cLRd.js",
 "./assets/CncPanel-2sbvVefQ.js",
 "./assets/CncQuoteDialog-UfEMc_RT.js",
 "./assets/CncZonePage-4D6-_kMO.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-B4c14jsF.js",
 "./assets/CommunityPanel-dZRmQF2-.js",
 "./assets/CutListView-jcKmGCs9.js",
 "./assets/CutViewer-Brbj7GZd.js",
 "./assets/DrawerBoxPage-BxMfwcWR.js",
 "./assets/DrawingSet-Dd034zwy.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D2L-ONbK.js",
 "./assets/FeatureMenu-FCUGCAt2.js",
 "./assets/FitDialog-0r8cE9G6.js",
 "./assets/FixtureCard-Dz9g2bKQ.js",
 "./assets/FridgePanelDialog-CPuSHh8c.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CpjitkVA.js",
 "./assets/HoodPage-BV-qkiQ8.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-CffD8tZs.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CiiVlOvu.js",
 "./assets/IslandBack-C6l_CQ0F.js",
 "./assets/JobDetailsBox-C4im2s1O.js",
 "./assets/LabelSheets-DrPsRF5s.js",
 "./assets/MachineSetup-C56QIm5X.js",
 "./assets/MatchOverlay-8tGPV0i5.js",
 "./assets/MaterialSwap-B2wjza75.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-in4Ig8T3.js",
 "./assets/Model3D-D-Z-nMv2.js",
 "./assets/MoneyViews-BPsfVxLR.js",
 "./assets/NotComplete-D7LvQphF.js",
 "./assets/OrdersView-B2r2aQkN.js",
 "./assets/PartPicture-DyZlK03B.js",
 "./assets/PatternDialog-ryquvTBn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-QqBma9A8.js",
 "./assets/PurchasePanel-CTmAGlJ-.js",
 "./assets/QuoteDialog-mBB0urbr.js",
 "./assets/ReportDialog-i04p1JUE.js",
 "./assets/RevisionsPanel-Bn-rksw6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CYLA9YZ2.js",
 "./assets/RoomPanel-MmxXgMhB.js",
 "./assets/RoomPlan-Tp-1CydZ.js",
 "./assets/RunSheets-BMz6IWGG.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C4BWpoaJ.js",
 "./assets/SetUpCnc-7nqX2sSZ.js",
 "./assets/ShapeCard-CKzubYF0.js",
 "./assets/ShapeMark-C9D4pshW.js",
 "./assets/ShopDrawingsDialog-CQspXV6L.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CMWgMix9.js",
 "./assets/ShortcutSheet-BT_n2ps4.js",
 "./assets/SignOffDialog-BuN3xlDh.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cm4D3D1U.js",
 "./assets/TallDoorsDialog-AfOUKPg_.js",
 "./assets/WallEditor-CCbTaqWk.js",
 "./assets/WallElevation-Cbn_K1iX.js",
 "./assets/WeekView-vBmA9VsO.js",
 "./assets/WhatYouMake-CAKUm9wD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-AHpv8liQ.js",
 "./assets/assistant-BrIbnJv5.js",
 "./assets/backupRun-CWqXhkfa.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CH8hwuni.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-aTZwaIXN.js",
 "./assets/change-order-C89PEn-1.js",
 "./assets/changelog-D7RjjRaF.js",
 "./assets/cnc-D8xxCuq4.js",
 "./assets/commands-2y1KD-rY.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DvXrE4R4.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-Bbt4xSlr.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cqy9ctUZ.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DmEvCp6-.js",
 "./assets/host-CpQk-APV.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Br_ibYP9.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-BOUFs4Uz.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-6aAZyZL0.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CX3CQqGf.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-DVIe32HQ.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-CnSWRcaA.js",
 "./assets/plugins-CUdKelJb.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DN0kZPJe.js",
 "./assets/price-book-DleEfRxg.js",
 "./assets/priceBookStore-CHsyt9uF.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Cfn6B6b0.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DgHPjzQ0.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DhGWPMT5.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-DB3gTQeV.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-C4RtydQH.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B1LqQ1tB.js",
 "./assets/syncRun-CwgcOLfs.js",
 "./assets/syncStatus-BMTn2WDv.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DczXGnxa.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-iiFea0HG.js",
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
