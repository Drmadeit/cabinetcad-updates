// CabinetCAD 0.7.330: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.330-5e7545b2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DMzEj2yG.js",
 "./assets/AccessoryPicker-DQbPOBeT.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BKkFwEq2.js",
 "./assets/ArrangeTools-qwosgOzi.js",
 "./assets/AssistantPanel-D_osrt6-.js",
 "./assets/BackupPlace-BZxgX1nk.js",
 "./assets/BallparkDialog-d2gZ856K.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C1eE_ANb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DKFZnNrm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C4HSGyoy.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-KO4mqKGt.js",
 "./assets/CabinetDrawing-T5zBmLr_.js",
 "./assets/CabinetParts-BUVd-1Sh.js",
 "./assets/CadImport-BUdGUuz0.js",
 "./assets/CarveDialog-BBE8zXLv.js",
 "./assets/CheatSheet-Bv9gv6E5.js",
 "./assets/CncPanel-JAoflFA-.js",
 "./assets/CncQuoteDialog-DqW9yIzV.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CVwoKme8.js",
 "./assets/CommandBox-BgGAz6cB.js",
 "./assets/CommunityPanel-DHjLQRUS.js",
 "./assets/CutListView-Cm4L7qBN.js",
 "./assets/CutViewer-D-zjUfgt.js",
 "./assets/DrawerBoxPage-CoCyDDRL.js",
 "./assets/DrawingSet-Brv-yH3z.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BEYVlk0N.js",
 "./assets/FeatureMenu-DTrB2Zux.js",
 "./assets/FitDialog-DvgcY7-R.js",
 "./assets/FixtureCard-9NEtWzbv.js",
 "./assets/FridgePanelDialog-DZ_O21oD.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-mB9BmswS.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-dTvbHWnJ.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CT5F_c07.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D1iHmFFL.js",
 "./assets/IslandBack-DLLYq1lC.js",
 "./assets/JobDetailsBox-DjYU9tQi.js",
 "./assets/LabelSheets-BGbVZSNh.js",
 "./assets/MachineSetup-Bls6SXhH.js",
 "./assets/MatchOverlay-B0WdiV6B.js",
 "./assets/MaterialSwap-DiepTHRC.js",
 "./assets/MeasureRoom-B9z4ykvg.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BvEDUzrY.js",
 "./assets/MoneyViews-DmylBK0r.js",
 "./assets/NotComplete-CnuHiQ5S.js",
 "./assets/OrdersView-C2EIG1Du.js",
 "./assets/PartPicture-C4Y9_XvD.js",
 "./assets/PatternDialog-zJGyTeGH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CyYm2sRS.js",
 "./assets/PurchasePanel-I-p0FP02.js",
 "./assets/QuoteDialog-Do5c_EuN.js",
 "./assets/ReportDialog-C137U5LM.js",
 "./assets/RevisionsPanel-hBhkLy29.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D7-PjDI3.js",
 "./assets/RoomPanel-Ct1zBeYu.js",
 "./assets/RoomPlan-C_stHkvX.js",
 "./assets/RunSheets-C_b_5-zW.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bo6obSAS.js",
 "./assets/SetUpCnc-CgdXqW3f.js",
 "./assets/ShapeCard-ruTBRuhH.js",
 "./assets/ShapeMark-Ch8m4bXw.js",
 "./assets/ShopDrawingsDialog-C8GGmA9A.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DfX68nAH.js",
 "./assets/ShortcutSheet-CaqOv92K.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-RhHD6Nb9.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Ck12zfDv.js",
 "./assets/TallDoorsDialog-CYYQEfJd.js",
 "./assets/WallEditor-BHwSWSkd.js",
 "./assets/WallElevation-CD76UQYD.js",
 "./assets/WeekView-l0S0vy8k.js",
 "./assets/WhatYouMake-CvBvAMu_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-B9_vUoc_.js",
 "./assets/assistant-BmjxhtEh.js",
 "./assets/backupRun-Dkp6-c8k.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Dqa-Jn5O.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-PD8vkKEr.js",
 "./assets/change-order-BTF6TopM.js",
 "./assets/changelog-DvoXNAb1.js",
 "./assets/cnc-Bg72iZHL.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-DwN9qbGW.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BOlq-FGo.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-D8laSRaa.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cn07BqBj.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CFXuvbac.js",
 "./assets/host-B8LR0Ohy.js",
 "./assets/index-0xLRts8f.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-q0dJlyVd.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DH7Waa67.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-y39YjKhu.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugin-0UGZDgGe.js",
 "./assets/plugins-DP6WFGzV.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DM6At3qH.js",
 "./assets/price-book-C7Hir8-w.js",
 "./assets/priceBookStore-lVhJboPW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DFhbjpuI.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BaWccOQJ.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-CrF9_QOU.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-Bx5IjXy1.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cw3btGeY.js",
 "./assets/syncRun-DQwyGdrz.js",
 "./assets/syncStatus-BSL5cIXv.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BTAyX610.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-3B44KDp7.js",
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
