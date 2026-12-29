// CabinetCAD 0.7.396: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.396-41c4140d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-r0mX_Dh8.js",
 "./assets/AccessoryPicker-cjLI_PW7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C1ZoT68C.js",
 "./assets/ArrangeTools-DH4qwkpM.js",
 "./assets/AssistantPanel-B_f9HTzV.js",
 "./assets/BackupPlace-BuorAPXn.js",
 "./assets/BallparkDialog-DlaJaQok.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CEkSqpWk.js",
 "./assets/BuildSheets-fTydKw8L.js",
 "./assets/BuildSheets-yd6gAnvu.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DSwFhw0A.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CoeheYft.js",
 "./assets/CabinetDrawing-BhJrTLv8.js",
 "./assets/CabinetParts-C3Vlv3Tb.js",
 "./assets/CadImport-8A2nNDxA.js",
 "./assets/CarveDialog-CNjdRtNX.js",
 "./assets/CheatSheet-D-2zzIoP.js",
 "./assets/CncPanel-Cb1NwayC.js",
 "./assets/CncQuoteDialog-CxvWhMPZ.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-jmGphimC.js",
 "./assets/CommandBox-CTSNXS9X.js",
 "./assets/CommunityPanel-D4rBZfma.js",
 "./assets/CutListView-CnB0IYqY.js",
 "./assets/CutViewer-D9VjuiYe.js",
 "./assets/DrawerBoxPage-A9gZuBA7.js",
 "./assets/DrawingSet-VvjcFtKv.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-X4NYvNci.js",
 "./assets/FeatureMenu-Cw9WZGeX.js",
 "./assets/FitDialog-CNzkBrKa.js",
 "./assets/FixtureCard-B_q-c6Kf.js",
 "./assets/FridgePanelDialog-Cg-AmLji.js",
 "./assets/HardwarePicker-B7fVS1vA.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-B5QGPPIX.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-C2iBj-s9.js",
 "./assets/InstallPacket-D-dcvmcH.css",
 "./assets/InteriorEditor-DBriArBA.js",
 "./assets/IslandBack-CGzSjqEq.js",
 "./assets/JobDetailsBox-70mOMRYI.js",
 "./assets/LabelSheets-D1ZyfL3w.js",
 "./assets/MachineSetup-BSk5O-H5.js",
 "./assets/MatchOverlay-BcXDUC0p.js",
 "./assets/MaterialSwap-C_bamnxN.js",
 "./assets/MeasureRoom-B_KKL8Ru.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-pCqAbPxV.js",
 "./assets/MoneyViews-quXZPGHx.js",
 "./assets/NotComplete-DMy8TzOX.js",
 "./assets/OrdersView-BhWjNiMg.js",
 "./assets/PartPicture-gdxRL6yj.js",
 "./assets/PatternDialog-dnBue5YD.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DCNUyd8Z.js",
 "./assets/PurchasePanel-ClJKztJl.js",
 "./assets/QuoteDialog-BAqGmk2g.js",
 "./assets/ReportDialog-BreoEqgH.js",
 "./assets/RevisionsPanel-6Zem0ZeF.js",
 "./assets/Room3D-BDcoXHH9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DRACLC3r.js",
 "./assets/RoomPlan-B-BcCI28.js",
 "./assets/RunSheets-CujiKAsP.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bn3jJ8L3.js",
 "./assets/SetUpCnc-CxlR8gMW.js",
 "./assets/ShapeCard-EjzsGHuX.js",
 "./assets/ShapeMark-BU4OIcNS.js",
 "./assets/ShopDrawingsDialog-DqONcLhm.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C9al3f8w.js",
 "./assets/ShortcutSheet-DB72VIRy.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CRBH_IuB.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DBQ8cTr0.js",
 "./assets/TallDoorsDialog-CAtt2PNo.js",
 "./assets/WallEditor-6Qw6duck.js",
 "./assets/WallElevation-mJazC-Qz.js",
 "./assets/WeekView-Dyri5Wjr.js",
 "./assets/WhatYouMake-B_Gm_asH.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CAWeCOPY.js",
 "./assets/assistant-BKQGMSuu.js",
 "./assets/backupRun-CyAhII9f.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BMa3-OBM.js",
 "./assets/bought-cabinets-C3WN1mm7.js",
 "./assets/brep-C2rZTwQw.js",
 "./assets/build-sheet-BkRW6EiW.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BZOxfV8S.js",
 "./assets/change-order-Dr63G03i.js",
 "./assets/changelog-6D3tnhTM.js",
 "./assets/cnc-BeCO7aAd.js",
 "./assets/commands-COlQxfXX.js",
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
 "./assets/drawnStockNow-BdzJMOIv.js",
 "./assets/engine-XxFcrsOz.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DX9wTBRa.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Cr_n8EJU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DECGJLKU.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-dKYUU8I0.js",
 "./assets/host-1sI3ZKDV.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-C9du9w9s.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-BwN7ijg2.js",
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
 "./assets/node.browser-B1Pi9xVL.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BIxIuapW.js",
 "./assets/outlinesOut-76FF8yeV.js",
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
 "./assets/plugin-BqAjgXp6.js",
 "./assets/plugins-dzKOW3wS.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DZtVomaX.js",
 "./assets/price-book-DTxWa6AB.js",
 "./assets/priceBookStore-Ca5_hgJl.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-CrkR53m7.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/quote-uphYnOj6.js",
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
 "./assets/sheets-B6GXm0vr.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-OB99h118.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DW-b1yOE.js",
 "./assets/sketchExport-ZGAlvyBf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DH_dFxK5.js",
 "./assets/syncRun-7iwbyGs3.js",
 "./assets/syncStatus-DOI4_qCk.js",
 "./assets/template-rIeXMJfQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DdWoJcsm.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DVKxvhJ4.js",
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
