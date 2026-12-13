// CabinetCAD 0.7.181: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.181-02fb9656";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CxkZ16pz.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-znX8vN54.js",
 "./assets/AccountPlace-DMCUtD-4.js",
 "./assets/ArrangeTools-D_p14qQL.js",
 "./assets/AssistantPanel-BRXKrbzb.js",
 "./assets/BackupPlace-CdgKMpTZ.js",
 "./assets/BallparkDialog-DdtMSD8a.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CjQDlwBV.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-W4Y8nloN.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-s51ldlZW.js",
 "./assets/BuiltInDialog-CYebymgQ.js",
 "./assets/CabinetDrawing-BKNUqyp8.js",
 "./assets/CabinetParts-DCuWL4R_.js",
 "./assets/CadImport-ByGrzUU0.js",
 "./assets/CarveDialog-BwL_4nX_.js",
 "./assets/CheatSheet-LcgeTvcZ.js",
 "./assets/CncPanel-B91p1sEc.js",
 "./assets/CncQuoteDialog-Bqy9DOkQ.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DPmFzsDV.js",
 "./assets/CommandBox-C_FQt5A-.js",
 "./assets/CommunityPanel-BCOPlJeD.js",
 "./assets/CutListView-DcGHazzb.js",
 "./assets/CutViewer-CGDYWhoJ.js",
 "./assets/DrawerBoxPage-4JWPUQBf.js",
 "./assets/DrawingSet-VrENXe_2.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bt3nOVS6.js",
 "./assets/FeatureMenu-Cz0A0Oab.js",
 "./assets/FitDialog-D2Dy2-7U.js",
 "./assets/FixtureCard-BIj8gw7C.js",
 "./assets/FridgePanelDialog--QTWrpfS.js",
 "./assets/HardwarePicker-BPODoRe0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-qAGUVrTU.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C687dYvf.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DDa4-5-B.js",
 "./assets/JobDetailsBox--OlIzB21.js",
 "./assets/LabelSheets-CC6HwczN.js",
 "./assets/MachineSetup-CHn81xV3.js",
 "./assets/MatchOverlay-BBWVjj0n.js",
 "./assets/MaterialSwap-D2jG1y1x.js",
 "./assets/MeasureRoom-SHr9FwQa.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BKkh_rZK.js",
 "./assets/MoneyViews-DdJRLQAC.js",
 "./assets/NotComplete-BO5VN1CY.js",
 "./assets/OrdersView-Bd_LJolT.js",
 "./assets/PartPicture-CSOKV4rg.js",
 "./assets/PatternDialog-XyNDA27i.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D_eGYpKZ.js",
 "./assets/PurchasePanel-Di-2BYjC.js",
 "./assets/QuoteDialog-to17Ha26.js",
 "./assets/ReportDialog-Cmr2jsDx.js",
 "./assets/RevisionsPanel-n4d3W3Js.js",
 "./assets/Room3D-B2CAObMY.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Cs-48Mi9.js",
 "./assets/RoomPlan-Bw6o0C03.js",
 "./assets/RunSheets-MxDdIIq4.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BoVPA2th.js",
 "./assets/SetUpCnc-CQqbJog-.js",
 "./assets/ShapeCard-DswHbXwf.js",
 "./assets/ShapeMark-BPw-BQ2M.js",
 "./assets/ShopDrawingsDialog-BDBEwqQD.js",
 "./assets/ShopFloor-1GnbdPpp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CFK4d4oa.js",
 "./assets/SignOffDialog-BH7VZD22.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B2GDwp-6.js",
 "./assets/TallDoorsDialog-js52gkKc.js",
 "./assets/WallEditor-CgvbNtdg.js",
 "./assets/WallElevation-77sG_6yn.js",
 "./assets/WeekView-CyfWY9a8.js",
 "./assets/WhatYouMake-C0Fj6jBT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DE-uOlBh.js",
 "./assets/backupRun-CEwAj2Rc.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-C13tE_jK.js",
 "./assets/cadWorker-DJSykBKs.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BKP_s_wT.js",
 "./assets/change-order-B5WGZB7L.js",
 "./assets/changelog-DMimQPKk.js",
 "./assets/cnc-B1Ntu-tp.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DONTFe0t.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DoPNfmhu.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cg6q0gID.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-YvsgPn3b.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cz9KLr1A.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-D7yL4pOz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BJ_H_amb.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-tDZE2jaw.js",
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
 "./assets/plugins-aTKy_S5C.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DMj9jmaU.js",
 "./assets/price-book-S-sl1QQM.js",
 "./assets/priceBookStore-JSRjjOxX.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BK9eVZVY.js",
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
 "./assets/shopViews-Dvhn8prz.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-DSu7nASz.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CgdJPGVJ.js",
 "./assets/syncRun-DiqeNWgM.js",
 "./assets/syncStatus-LLqn6Vgc.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-bp061VEM.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D6LiKe56.js",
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
