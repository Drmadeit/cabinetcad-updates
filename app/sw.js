// CabinetCAD 0.7.196: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.196-56e5dcc1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C3w-UHM0.js",
 "./assets/AccessoryPicker-BaXcV60T.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-P_UTJSdT.js",
 "./assets/ArrangeTools-ByaT87p7.js",
 "./assets/AssistantPanel-DDkz57rF.js",
 "./assets/BackupPlace-BkVpQLL-.js",
 "./assets/BallparkDialog-Djcs9vKP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-8f_9N25f.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C79qc7mx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-OC7MWcPi.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-QTLoa10G.js",
 "./assets/CabinetDrawing-CemVcNwJ.js",
 "./assets/CabinetParts-sb3cY2JQ.js",
 "./assets/CadImport-DwrOZsjM.js",
 "./assets/CarveDialog-Cli1zO0I.js",
 "./assets/CheatSheet-CuYfooX1.js",
 "./assets/CncPanel-In26bBRf.js",
 "./assets/CncQuoteDialog-BNw3ZPak.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-NUE1gUU8.js",
 "./assets/CommandBox-BKI1ZqYU.js",
 "./assets/CommunityPanel-Olf1UDZD.js",
 "./assets/CutListView-UyFhaNqZ.js",
 "./assets/CutViewer-BP7E5fAx.js",
 "./assets/DrawerBoxPage-DcbhJuyf.js",
 "./assets/DrawingSet-DSfz8hkh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bf5YcoJm.js",
 "./assets/FeatureMenu-DeHnfogR.js",
 "./assets/FitDialog-HiHsGnYS.js",
 "./assets/FixtureCard-NjSUwAXR.js",
 "./assets/FridgePanelDialog-iBAsEj_w.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-EpHZL4Zp.js",
 "./assets/HoodPage-Bs_fRPhW.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C4hL22m6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CMdBog6b.js",
 "./assets/JobDetailsBox-C5pTdIRh.js",
 "./assets/LabelSheets-DLX1Cq4H.js",
 "./assets/MachineSetup-C5vTwQVs.js",
 "./assets/MatchOverlay-DvHniCqi.js",
 "./assets/MaterialSwap-B3NSy1RB.js",
 "./assets/MeasureRoom-KW6K6g0N.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CYmmkvZn.js",
 "./assets/MoneyViews-Dmplfk3k.js",
 "./assets/NotComplete-BmAw0nzo.js",
 "./assets/OrdersView-De4hOoKi.js",
 "./assets/PartPicture-Cdaits7M.js",
 "./assets/PatternDialog-D0yQkKWj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BOXpzO_0.js",
 "./assets/PurchasePanel-DOeiz4aH.js",
 "./assets/QuoteDialog-CZ1mRHqA.js",
 "./assets/ReportDialog-CPuerGsR.js",
 "./assets/RevisionsPanel-Cvsi1P__.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BfqghqYZ.js",
 "./assets/RoomPanel-DQ76KyGU.js",
 "./assets/RoomPlan-DjWzr9mA.js",
 "./assets/RunSheets-CAnke3Wo.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CW5wr3WH.js",
 "./assets/SetUpCnc-CSicmM23.js",
 "./assets/ShapeCard-C-U53wzi.js",
 "./assets/ShapeMark-BMiCkfbD.js",
 "./assets/ShopDrawingsDialog-BtOQjdci.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-IzyRnlwI.js",
 "./assets/ShortcutSheet-Bjdi7fKn.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DrFg-tkw.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CU13VWf7.js",
 "./assets/TallDoorsDialog-BgNuTMzs.js",
 "./assets/WallEditor-Cl8a5KhB.js",
 "./assets/WallElevation-miKdVi0F.js",
 "./assets/WeekView-BzJ2qJPa.js",
 "./assets/WhatYouMake-CsNzdfaz.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BqXRWZk6.js",
 "./assets/backupRun-DgQyVFJu.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BaIYcmhq.js",
 "./assets/change-order-BgkYSNQV.js",
 "./assets/changelog-DqNIJG-e.js",
 "./assets/cnc-OmIlFtmA.js",
 "./assets/commands-CjVQRpx_.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DCVdUry8.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-HB4S5wKu.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-ButGy0Rq.js",
 "./assets/index-BjMeZvHj.js",
 "./assets/index-CvgHkwTt.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CpiSD0cX.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-B5H8uh25.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CRu5V---.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-Sf96zcUG.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B4MpJaRK.js",
 "./assets/price-book-3dsW_sTJ.js",
 "./assets/priceBookStore-BvT1W_xm.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CcLxCbP3.js",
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
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-ClEmXKSH.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BltEEZLQ.js",
 "./assets/syncRun-N0Bp1-II.js",
 "./assets/syncStatus-B99iTVUN.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BuQu-4w4.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-LWKuXP1I.js",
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
