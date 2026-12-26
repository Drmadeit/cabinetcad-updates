// CabinetCAD 0.7.394: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.394-e3999475";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Ce9DazDu.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-vd61Pr-M.js",
 "./assets/AccountPlace-BYDkswWZ.js",
 "./assets/ArrangeTools-Csb0oD8X.js",
 "./assets/AssistantPanel-bzE8mRpc.js",
 "./assets/BackupPlace-WnidOKPf.js",
 "./assets/BallparkDialog-cvo2-3V9.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-3G6nfrcz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DTQymgR4.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B7mvVsjk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-k4h1buXP.js",
 "./assets/CabinetDrawing-I8YA4hfv.js",
 "./assets/CabinetParts-CS7TYXZQ.js",
 "./assets/CadImport-b4IIEtr4.js",
 "./assets/CarveDialog-DpBwuzSn.js",
 "./assets/CheatSheet-B2Lcrwg9.js",
 "./assets/CncPanel-tmKNmXwi.js",
 "./assets/CncQuoteDialog-CjAAaQiS.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DqIowfme.js",
 "./assets/CommandBox-B1X3Z_vW.js",
 "./assets/CommunityPanel-9LNkj3Ds.js",
 "./assets/CutListView-t5TtUHiV.js",
 "./assets/CutViewer-CKWzKu02.js",
 "./assets/DrawerBoxPage-B-na8Ia8.js",
 "./assets/DrawingSet-C8CkBZ5P.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-6RsqmVEV.js",
 "./assets/FeatureMenu-CzxxKdbK.js",
 "./assets/FitDialog-B1SGeyyB.js",
 "./assets/FixtureCard-D0KQPQQA.js",
 "./assets/FridgePanelDialog-DlcTr4Zc.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-w9MqoH61.js",
 "./assets/HoodPage-DFQNB4TE.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-D-dcvmcH.css",
 "./assets/InstallPacket-DhpVm-xx.js",
 "./assets/InteriorEditor-BMXvc6u0.js",
 "./assets/IslandBack-C__69_7S.js",
 "./assets/JobDetailsBox-F71MtuT7.js",
 "./assets/LabelSheets-BrGsuvUC.js",
 "./assets/MachineSetup-Zw0FCQBN.js",
 "./assets/MatchOverlay-OT6LQVIQ.js",
 "./assets/MaterialSwap-v35bCsaI.js",
 "./assets/MeasureRoom-3t0QweRK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cym0K-ls.js",
 "./assets/MoneyViews-BFhgNLqi.js",
 "./assets/NotComplete-Bo4sUKXO.js",
 "./assets/OrdersView-wE1NZrSD.js",
 "./assets/PartPicture-1NuBQyHa.js",
 "./assets/PatternDialog-C9v7qVmX.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-_aV-tMkY.js",
 "./assets/PurchasePanel-CDnNXqeP.js",
 "./assets/QuoteDialog-pKsKMQHM.js",
 "./assets/ReportDialog-C_rMkF7J.js",
 "./assets/RevisionsPanel-uQkahLox.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bx7EKPqZ.js",
 "./assets/RoomPanel-BuBp89Q4.js",
 "./assets/RoomPlan-BSWwEL8W.js",
 "./assets/RunSheets-BF_y816D.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B4b_eJ-S.js",
 "./assets/SetUpCnc-CvXRDJqi.js",
 "./assets/ShapeCard-DHh1hfax.js",
 "./assets/ShapeMark-BirqyWIp.js",
 "./assets/ShopDrawingsDialog-L9aMAnWd.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DQk4KrYy.js",
 "./assets/ShortcutSheet-BoaGzLb9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DNqElPQW.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Yuv8Vvxb.js",
 "./assets/TallDoorsDialog-hdyBS91X.js",
 "./assets/WallEditor-P-kcelXS.js",
 "./assets/WallElevation-CzJ0jgU0.js",
 "./assets/WeekView-BSYgtT-A.js",
 "./assets/WhatYouMake-CRe7wF-d.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-B9e_SZoY.js",
 "./assets/assistant-CKmyS4FJ.js",
 "./assets/backupRun-B_mc_ehd.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CydV0cW5.js",
 "./assets/bought-cabinets-C3WN1mm7.js",
 "./assets/brep-C2rZTwQw.js",
 "./assets/build-sheet-BkRW6EiW.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B4zYbuQM.js",
 "./assets/change-order-Cxsp4xQU.js",
 "./assets/changelog-DnaHatJw.js",
 "./assets/cnc-B8S6dGLk.js",
 "./assets/commands-DmKROFHp.js",
 "./assets/commands-ikt8-74y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-CeRjzhKT.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C2MPul05.js",
 "./assets/engine-XxFcrsOz.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BSe5766Y.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Cr_n8EJU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DiiiYTlx.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-BK5sThgn.js",
 "./assets/host-C18EzcEh.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BCUAtPVG.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-BPyzMpnI.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BNHMbmSr.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BxLYYpg1.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CSaiTOrP.js",
 "./assets/model-CT8lS98_.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-C3hPUbIR.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BIxIuapW.js",
 "./assets/outlinesOut-DEVnzlBX.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bm5CsX1O.js",
 "./assets/photos-BM0T9e9B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CYKTXWxp.js",
 "./assets/plugin-BKoPZ4Nj.js",
 "./assets/plugins-COgzbsJo.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BH1Bm_7n.js",
 "./assets/price-book-CTRfyN5-.js",
 "./assets/priceBookStore-D206MrEZ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-CgpO9wsC.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B-qGaf_k.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BLKpk9UR.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-j24MehzY.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-BF7Sj7hR.js",
 "./assets/sheets-Q-n4g6Ca.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-OB99h118.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DW-b1yOE.js",
 "./assets/sketchExport-B79_X7G6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dn_OlYjF.js",
 "./assets/syncRun-B2S5EFTm.js",
 "./assets/syncStatus-CBqAiXuh.js",
 "./assets/template-rIeXMJfQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BjQfRW3K.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CWPbmmtO.js",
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
