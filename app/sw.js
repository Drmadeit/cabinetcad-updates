// CabinetCAD 0.7.171: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.171-7f94ae8b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BJgbpeBO.js",
 "./assets/AccessoryPicker-BFdHKmpt.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-SjjN_Y1Y.js",
 "./assets/ArrangeTools-BsgvFTHN.js",
 "./assets/AssistantPanel-CTkZtaI4.js",
 "./assets/BackupPlace-C3Rk6xtF.js",
 "./assets/BallparkDialog-72-U8B_r.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BFZ0Z5r3.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Da_98wVs.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-ChjivU7d.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CSvhYl6t.js",
 "./assets/CabinetDrawing-BfrjJHgR.js",
 "./assets/CabinetParts-dMpyerNc.js",
 "./assets/CadImport-C0HNMqje.js",
 "./assets/CarveDialog-DEpHBSeu.js",
 "./assets/CheatSheet-D72gl_-F.js",
 "./assets/CncPanel-Bf2SA_qz.js",
 "./assets/CncQuoteDialog-Cj5qPH-K.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DrVUOjYA.js",
 "./assets/CommandBox-D9_F9sN_.js",
 "./assets/CommunityPanel-YP5DtP98.js",
 "./assets/CutListView-B3-ncqgF.js",
 "./assets/CutViewer-BH7IcL4D.js",
 "./assets/DrawerBoxPage-hjVsC2eR.js",
 "./assets/DrawingSet-DkLE4Gjj.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CGjswsho.js",
 "./assets/FeatureMenu-BgPH23fW.js",
 "./assets/FitDialog-Bh6JLQEV.js",
 "./assets/FixtureCard-DPcoZBf9.js",
 "./assets/FridgePanelDialog-Dgleb8AP.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DkYGoTU-.js",
 "./assets/HoodPage-Cc67Dfwj.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D6ImaK3R.js",
 "./assets/InteriorEditor-BVjcrX63.js",
 "./assets/JobDetailsBox-E3jwaena.js",
 "./assets/LabelSheets-Cq74o2Y3.js",
 "./assets/MachineSetup-_T4dTDfJ.js",
 "./assets/MatchOverlay-D__DFyqq.js",
 "./assets/MaterialSwap-CYpSrqrr.js",
 "./assets/MeasureRoom-Bl7kQIQJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BXMBLhRu.js",
 "./assets/MoneyViews-DJpZxl_j.js",
 "./assets/NotComplete-BpEsBlVB.js",
 "./assets/OrdersView-CBRkjhCg.js",
 "./assets/PartPicture-Q-ms9pHw.js",
 "./assets/PatternDialog-C-hLMUfB.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dxyu86rc.js",
 "./assets/PurchasePanel-BgD9bDAB.js",
 "./assets/QuoteDialog-ChLKMr0v.js",
 "./assets/ReportDialog-x4vU75Ed.js",
 "./assets/RevisionsPanel-CrThFNiw.js",
 "./assets/Room3D-BMmE3IAt.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-jZRaSQbs.js",
 "./assets/RoomPlan-BESzlDAE.js",
 "./assets/RunSheets-BODQ4_ji.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CV_jVLx8.js",
 "./assets/SetUpCnc-BM6eUeuT.js",
 "./assets/ShapeCard-Dx06ri0H.js",
 "./assets/ShapeMark-BMsvoRoE.js",
 "./assets/ShopDrawingsDialog--MslTbDG.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-W4zmZQlu.js",
 "./assets/ShortcutSheet-CSvUIi9f.js",
 "./assets/SignOffDialog-B-JRMOJV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BOdf0n_O.js",
 "./assets/TallDoorsDialog-DBLLKS7d.js",
 "./assets/WallEditor-DQa-cJn2.js",
 "./assets/WallElevation-ChqqpQHx.js",
 "./assets/WeekView-DX63HqGX.js",
 "./assets/WhatYouMake-By7C6UQS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-bGxWjO0g.js",
 "./assets/backupRun-juTsuGaZ.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-Cc_iQ9Au.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BT34eJ-K.js",
 "./assets/change-order-BPwoEWVs.js",
 "./assets/changelog-CSNwRglQ.js",
 "./assets/cnc-BXc62F1R.js",
 "./assets/commands-BMn07ILQ.js",
 "./assets/commands-B_WcGZa3.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DqVuPDwh.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Dx3haqVQ.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B0hMGnDm.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-ELVon2pX.js",
 "./assets/index-C_rFv69j.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ByhVyiqc.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ByiJj8R4.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-BfNPRxmE.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BYqqmkfA.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CVYEhjos.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-D0InwYLA.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CzYW_OhV.js",
 "./assets/price-book-DZAE3LHF.js",
 "./assets/priceBookStore-BPRcYcFS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-wjZv9I6_.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DFlNVGw6.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-DpU5-Ss9.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D9fRXRuU.js",
 "./assets/syncRun-W7QXthah.js",
 "./assets/syncStatus-DPqk6zp8.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B7RKEl1H.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CO06qdc-.js",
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
