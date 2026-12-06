// CabinetCAD 0.7.53: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.53-e849e070";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BJl_NtUd.js",
 "./assets/AccessoryPicker-D_mGpXwI.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CiKEio9l.js",
 "./assets/ArrangeTools-C073TBMz.js",
 "./assets/AssistantPanel-Dir_-eBc.js",
 "./assets/BackupPlace-B6gs6vl6.js",
 "./assets/BallparkDialog-wetl0aJ8.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-4Z7WiWt6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BBfEWCgG.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-4ddKd8M7.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BPbbwopA.js",
 "./assets/CabinetDrawing-TcO9CTEw.js",
 "./assets/CabinetParts-K5Gol8Ah.js",
 "./assets/CadImport-CIUt3zw_.js",
 "./assets/CarveDialog-lVtOQBwP.js",
 "./assets/CheatSheet-v3-Kdvw8.js",
 "./assets/CncPanel-DwnFCGX-.js",
 "./assets/CncQuoteDialog-Ctw4PJNP.js",
 "./assets/CommandBox-BVal63gY.js",
 "./assets/CommunityPanel-DP3gAqGO.js",
 "./assets/CutListView-B7jHeipy.js",
 "./assets/CutViewer-DUFRfBA7.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-PRkpTtXK.js",
 "./assets/DrawingSet-DgJ1enFZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-o8uLSNpf.js",
 "./assets/FeatureMenu-DEKGg2F4.js",
 "./assets/FitDialog-wr_9j2QX.js",
 "./assets/FixtureCard-D7dvxCxW.js",
 "./assets/FridgePanelDialog-De3nMPyz.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BnztUgvO.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Dk-K-Phv.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D2hEQ7iA.js",
 "./assets/InteriorEditor-Dwj32Ztd.js",
 "./assets/JobDetailsBox-Dd6BZLFT.js",
 "./assets/LabelSheets-CgDvIFy1.js",
 "./assets/MachineSetup-B5MN_m8N.js",
 "./assets/MatchOverlay-BtccdQl9.js",
 "./assets/MaterialSwap-BPj8pVjb.js",
 "./assets/MeasureRoom-BUG4IdSb.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dt1bkQuK.js",
 "./assets/MoneyViews-rqOccHAA.js",
 "./assets/NotComplete-C3fdLaZV.js",
 "./assets/OrdersView-DSt_uku_.js",
 "./assets/PartPicture-DsLM8vah.js",
 "./assets/PatternDialog-BUFbviRd.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CpPlu4us.js",
 "./assets/PurchasePanel-aDPx-p_U.js",
 "./assets/QuoteDialog-CnbM0Kli.js",
 "./assets/ReportDialog-DLp7R_r7.js",
 "./assets/RevisionsPanel-Ca1tt4Qa.js",
 "./assets/Room3D-9Lhgn8FX.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CqxylX0I.js",
 "./assets/RoomPlan-dpXnOdlH.js",
 "./assets/RunSheets-CbqkJ7gA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B6nO2m7m.js",
 "./assets/SetUpCnc-DL67W-dX.js",
 "./assets/ShapeCard-DJGoOCEc.js",
 "./assets/ShapeMark-B2PSLXgs.js",
 "./assets/ShopDrawingsDialog-DdMmRriV.js",
 "./assets/ShopFloor-D2Sv9WnJ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CGN_dvyS.js",
 "./assets/SignOffDialog-Biw3bPVP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CrnMaR8f.js",
 "./assets/TallDoorsDialog-DlMPhXrc.js",
 "./assets/WallEditor-BdD-erNO.js",
 "./assets/WallElevation-DfIiC3o0.js",
 "./assets/WeekView-Jy2Y1G1j.js",
 "./assets/WhatYouMake-DdTxq7QA.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-83cZDYKx.js",
 "./assets/backupRun-Bp-TtEGU.js",
 "./assets/bad-spots-CAoStXVj.js",
 "./assets/brep-DDBruRMa.js",
 "./assets/build-sheet-D1-PAibT.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Cj519ZzX.js",
 "./assets/change-order-D_hltwsw.js",
 "./assets/changelog-C1bPDNwz.js",
 "./assets/cnc-DPWtZjLR.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DuGTk6hv.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-g7QgSFvI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B2LMTGYK.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-v4dQ9EfR.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-Dx84RjbE.js",
 "./assets/index-DQhqw1Os.js",
 "./assets/index-Dn_W5D1P.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7QE4Ga0p.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-B1pfUJhz.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Dm-moTrA.js",
 "./assets/outlinesOut-Bx8YPoR7.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-DonWv9gi.js",
 "./assets/pattern-VLug6Sny.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CxNyfHAm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DYnooXHA.js",
 "./assets/price-book-CSGGUKKn.js",
 "./assets/priceBookStore-zsB0HCzR.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cc-rTE4m.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-88qsqjCN.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Cm_M-Idt.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DYtSmWTL.js",
 "./assets/sketchExport-WaT17Uau.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B-qrios8.js",
 "./assets/syncRun-CkgT7-R_.js",
 "./assets/syncStatus-BKcwQtfW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C_lKQvjj.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DK15fuS9.js",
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
