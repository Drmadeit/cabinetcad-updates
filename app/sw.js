// CabinetCAD 0.7.377: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.377-cd321862";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bj31VcKV.js",
 "./assets/AccessoryPicker-Dfs9nH-d.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Ch02F88E.js",
 "./assets/ArrangeTools-CQZ2zqvA.js",
 "./assets/AssistantPanel-BJFcDMq1.js",
 "./assets/BackupPlace-BH84k6-8.js",
 "./assets/BallparkDialog-Cws9ThoP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BZjO3r8M.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CGR79klV.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-JmB2rmcN.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CW5XhXbZ.js",
 "./assets/CabinetDrawing-Bmw8aEeK.js",
 "./assets/CabinetParts-Dr9OejBJ.js",
 "./assets/CadImport-CPB2DBak.js",
 "./assets/CarveDialog-Gd0u5a6f.js",
 "./assets/CheatSheet-Cs9PohdH.js",
 "./assets/CncPanel-CltK1IPk.js",
 "./assets/CncQuoteDialog-B4P4ratg.js",
 "./assets/CncZonePage-BBzeyvc-.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-DZMVMLIq.js",
 "./assets/CommunityPanel-Dvnz0PNy.js",
 "./assets/CutListView-DiFaJ0RC.js",
 "./assets/CutViewer-BZT9GN8l.js",
 "./assets/DrawerBoxPage-BnqskT9P.js",
 "./assets/DrawingSet-CAFZdCds.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-x-QwzpLg.js",
 "./assets/FeatureMenu-Uy2iBmwI.js",
 "./assets/FitDialog-Ci8NFHLE.js",
 "./assets/FixtureCard-C804lO-E.js",
 "./assets/FridgePanelDialog-BgK8goZe.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-FNqwM8ZZ.js",
 "./assets/HoodPage-CI7KsCja.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-QNBANUxm.js",
 "./assets/InteriorEditor-CFvtQXnf.js",
 "./assets/IslandBack-B1q4JaPi.js",
 "./assets/JobDetailsBox-Cx48i1zb.js",
 "./assets/LabelSheets-a6EK9-nc.js",
 "./assets/MachineSetup-BY3OmH8g.js",
 "./assets/MatchOverlay-CP2eOIkL.js",
 "./assets/MaterialSwap-Dr-sASXK.js",
 "./assets/MeasureRoom-BgPnNwVL.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DpWy0t4y.js",
 "./assets/MoneyViews-Cms4diSa.js",
 "./assets/NotComplete-CrCyPlSs.js",
 "./assets/OrdersView-Dqw1UAIO.js",
 "./assets/PartPicture-Tj79CsY6.js",
 "./assets/PatternDialog-Lop2OHmE.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BdxJoQzJ.js",
 "./assets/PurchasePanel-CjMfwotM.js",
 "./assets/QuoteDialog-DLWN9CoT.js",
 "./assets/ReportDialog-DHT6FpM1.js",
 "./assets/RevisionsPanel-Brm_kOep.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DHMiUXod.js",
 "./assets/RoomPanel-CktwE81C.js",
 "./assets/RoomPlan-t3YYGnRn.js",
 "./assets/RunSheets-CBpeiECw.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CXudCYII.js",
 "./assets/SetUpCnc-_QMNA4Ic.js",
 "./assets/ShapeCard-DEwRZnbZ.js",
 "./assets/ShapeMark-DFM6-q_1.js",
 "./assets/ShopDrawingsDialog-DBjBPKMD.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D4L85q3n.js",
 "./assets/ShortcutSheet-CcCVHGjw.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CgAo7saP.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-iZgC5R4V.js",
 "./assets/TallDoorsDialog-BT0RpVFc.js",
 "./assets/WallEditor-D3O3cfLm.js",
 "./assets/WallElevation-CaiwLWjO.js",
 "./assets/WeekView-CFaOfEbG.js",
 "./assets/WhatYouMake-BXVBf8Go.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-ypgKZp1r.js",
 "./assets/assistant-DxSmZN5c.js",
 "./assets/backupRun-CGRIialE.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-x6ASY7sq.js",
 "./assets/bought-cabinets-BZBb0ZNh.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BkI7oICD.js",
 "./assets/change-order-1QwDv_vi.js",
 "./assets/changelog-DsosWN5M.js",
 "./assets/cnc-erPJyoy6.js",
 "./assets/commands-Bf7-rr4s.js",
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
 "./assets/drawnStockNow-DNPGnfO8.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-C9qiaam4.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-GjNuk9F-.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-UXqKF3qo.js",
 "./assets/host-Be-Lxv6j.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DRRRiUMt.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CA9moSqM.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CYcBLz6y.js",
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
 "./assets/node.browser-BoRnKXI9.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-DaZ70PEy.js",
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
 "./assets/plugin-DUjmxDqW.js",
 "./assets/plugins-xhlLaPT2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B4W8hhbQ.js",
 "./assets/price-book-DValnRns.js",
 "./assets/priceBookStore-CWOJdJK2.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-D56wSwNQ.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-fZ-hfSnN.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-BWpB6eM9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-_BBmSzDs.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-DvNlwith.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CuUf6AJM.js",
 "./assets/syncRun-CdZiOWVy.js",
 "./assets/syncStatus-C3iVxQIc.js",
 "./assets/template-UxBmFOt7.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-ptfeMoWX.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DalfrhT8.js",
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
