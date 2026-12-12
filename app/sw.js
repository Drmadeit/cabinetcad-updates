// CabinetCAD 0.7.164: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.164-93b56c3a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DzyPRSih.js",
 "./assets/AccessoryPicker-67Ea1XrS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-VLmg8jqB.js",
 "./assets/ArrangeTools-5KibxyZ-.js",
 "./assets/AssistantPanel-dMK99muq.js",
 "./assets/BackupPlace-XYfeV-aN.js",
 "./assets/BallparkDialog-DdDRYCRp.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C5s7zysE.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BXABOXPL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C4e2Uc4F.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DGsynE1k.js",
 "./assets/CabinetDrawing-DKtUjihC.js",
 "./assets/CabinetParts-BK_6ogsg.js",
 "./assets/CadImport-CVUgQrQL.js",
 "./assets/CarveDialog-Cz0ew8lz.js",
 "./assets/CheatSheet-Cy9ehVCT.js",
 "./assets/CncPanel-UenH5Qc-.js",
 "./assets/CncQuoteDialog-aL8yT2zc.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-pMJzRINC.js",
 "./assets/CommandBox-B_zu-jPz.js",
 "./assets/CommunityPanel-VdeKjPk8.js",
 "./assets/CutListView-BIk_UWoM.js",
 "./assets/CutViewer-Jxe7vp5A.js",
 "./assets/DrawerBoxPage-CAZEjkq1.js",
 "./assets/DrawingSet-DWpnw27P.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CHBi7iqa.js",
 "./assets/FeatureMenu-BFysgd0U.js",
 "./assets/FitDialog-BiF5M7_2.js",
 "./assets/FixtureCard-BFpdSGM-.js",
 "./assets/FridgePanelDialog-DUnnbHGi.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_A-a1Vg.js",
 "./assets/HoodPage-B59NWlHZ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-EfOWBcRe.js",
 "./assets/InteriorEditor-D1YuDq8w.js",
 "./assets/JobDetailsBox-CwP994pW.js",
 "./assets/LabelSheets-U3k_7Zfh.js",
 "./assets/MachineSetup-D0ygl4YI.js",
 "./assets/MatchOverlay-Dw0MDVsa.js",
 "./assets/MaterialSwap-0I3d0IbG.js",
 "./assets/MeasureRoom-D7c1vGxH.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CdVeTuxz.js",
 "./assets/MoneyViews-Bxfb7J2Q.js",
 "./assets/NotComplete-rcJkly_0.js",
 "./assets/OrdersView-BU4VG8NI.js",
 "./assets/PartPicture-PUudT-sx.js",
 "./assets/PatternDialog-D3QNc5QM.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-_PmBJvdg.js",
 "./assets/PurchasePanel-Dh4U50Sc.js",
 "./assets/QuoteDialog-DQwxfHSZ.js",
 "./assets/ReportDialog-DgYY_C8-.js",
 "./assets/RevisionsPanel-CBr-sMvH.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CzOuZdOw.js",
 "./assets/RoomPanel-CVFafwBE.js",
 "./assets/RoomPlan-WnoKaeZl.js",
 "./assets/RunSheets-DsJlVzri.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cx9Pd7xd.js",
 "./assets/SetUpCnc-uy55EDTd.js",
 "./assets/ShapeCard-zOyNBPm4.js",
 "./assets/ShapeMark-BSa5quSz.js",
 "./assets/ShopDrawingsDialog-BdaBNuKb.js",
 "./assets/ShopFloor-DukpzGua.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-gSpxKrXP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CTLdiZrG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CQzkzXGF.js",
 "./assets/TallDoorsDialog-C5MW8vnG.js",
 "./assets/WallEditor-Ugj_TjzL.js",
 "./assets/WallElevation-DIzsFHEA.js",
 "./assets/WeekView-DnmaXu6A.js",
 "./assets/WhatYouMake-J5IA2D46.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-J68qnif0.js",
 "./assets/backupRun-vMN4TGP2.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DP0S_m7r.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BiwLWrV8.js",
 "./assets/change-order-Bqjq4eTB.js",
 "./assets/changelog-DdsPQVk9.js",
 "./assets/cnc-DnIDjn6G.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CLHrKQAO.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bf0qCwiX.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DyhjNZN1.js",
 "./assets/index-BHV1QlnZ.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BdBgWkhM.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-IN9NV9O9.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CWhoKQDw.js",
 "./assets/outlinesOut-HKuD_r99.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-FerLhaUS.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dofc24b_.js",
 "./assets/price-book-GRfpChXE.js",
 "./assets/priceBookStore-DSFx6T7c.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CMluEFco.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CMp8DwsP.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-aE44KD2q.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BUYV3b__.js",
 "./assets/syncRun-BI5Bc_WD.js",
 "./assets/syncStatus-BtBYVjLU.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B6kysskL.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CHoPnxy8.js",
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
