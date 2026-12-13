// CabinetCAD 0.7.179: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.179-b7eee199";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DmuFnioE.js",
 "./assets/AccessoryPicker-CbGOJ2q5.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-5rKW6HUQ.js",
 "./assets/ArrangeTools-B0qzsuB3.js",
 "./assets/AssistantPanel-CRgLcRaG.js",
 "./assets/BackupPlace-DUJGam8_.js",
 "./assets/BallparkDialog-BrRP1hCY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-6aRo3XdA.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dg0PkCuz.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CH_ODPTN.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ffg9dFMK.js",
 "./assets/CabinetDrawing-FjeRz_Fd.js",
 "./assets/CabinetParts-C6u8B_OE.js",
 "./assets/CadImport-K0GopcsZ.js",
 "./assets/CarveDialog-DHxima7y.js",
 "./assets/CheatSheet-BZpdb5R2.js",
 "./assets/CncPanel-mZ3w3lWV.js",
 "./assets/CncQuoteDialog-CYYmbpIi.js",
 "./assets/CncZonePage-BCedn7gR.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-BKzw8lAR.js",
 "./assets/CommunityPanel-d7bfsYbX.js",
 "./assets/CutListView-LnHtWRY0.js",
 "./assets/CutViewer-w1sN05jb.js",
 "./assets/DrawerBoxPage-nwTSuYLN.js",
 "./assets/DrawingSet-DmgzZrV0.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CmTgVrt9.js",
 "./assets/FeatureMenu-a1uWVuS7.js",
 "./assets/FitDialog-LSa3cOy7.js",
 "./assets/FixtureCard-e_z0Xoxr.js",
 "./assets/FridgePanelDialog-CiiQTFI0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D-qB7R9H.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D8TkiM24.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-enOxvgV0.js",
 "./assets/InteriorEditor-d_kfOJL5.js",
 "./assets/JobDetailsBox-2Z-GMkOB.js",
 "./assets/LabelSheets-BHPKaRpj.js",
 "./assets/MachineSetup-DZnXW-15.js",
 "./assets/MatchOverlay-DURVm8j1.js",
 "./assets/MaterialSwap-BEx8XKD-.js",
 "./assets/MeasureRoom-DaUneW0M.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CsMJ-DRB.js",
 "./assets/MoneyViews-Dt0xXkug.js",
 "./assets/NotComplete-C5dnIzPl.js",
 "./assets/OrdersView-CI0Ipyc4.js",
 "./assets/PartPicture-CUaxn1DB.js",
 "./assets/PatternDialog-CU8cybfU.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-HhZHXyHq.js",
 "./assets/PurchasePanel-BKB2wzqA.js",
 "./assets/QuoteDialog-BN00caCQ.js",
 "./assets/ReportDialog-CDzvIm5y.js",
 "./assets/RevisionsPanel-CPln4hMx.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Hjl8WUSb.js",
 "./assets/RoomPanel-DnxQC4Jp.js",
 "./assets/RoomPlan-B4NaGxEB.js",
 "./assets/RunSheets-BDRcchn3.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C_Z8uJ7U.js",
 "./assets/SetUpCnc-BgWIcDlD.js",
 "./assets/ShapeCard-DHDTvNQx.js",
 "./assets/ShapeMark-BM2xC-rl.js",
 "./assets/ShopDrawingsDialog-CJ83qxr9.js",
 "./assets/ShopFloor-BSbHkWqd.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-ICWUsL61.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D0xJIvck.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DXml9BEj.js",
 "./assets/TallDoorsDialog-CQ3RZPGk.js",
 "./assets/WallEditor-B3GIuS8M.js",
 "./assets/WallElevation-DZp2d4Gj.js",
 "./assets/WeekView-ntP2jDIC.js",
 "./assets/WhatYouMake-DrG-vUam.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DpiKGnI5.js",
 "./assets/backupRun-DTiLVaAl.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-CHwjRrf0.js",
 "./assets/cadWorker-DJSykBKs.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-7DvKA_HQ.js",
 "./assets/change-order-BNHa9yYV.js",
 "./assets/changelog-CocTJWzU.js",
 "./assets/cnc-BVpEFUEo.js",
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
 "./assets/drawnStockNow-D-tuVeK6.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DbrJNgwJ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Dp3bG7GO.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-Bs-7PhhC.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-9CUP1GJM.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-Ce4qKPXW.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-hcuQNF7F.js",
 "./assets/outlinesOut-DngY5yfY.js",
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
 "./assets/plugins-Ccse2EKE.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DIcaLEqI.js",
 "./assets/price-book-DlxqXOOM.js",
 "./assets/priceBookStore-DRn7Mmnr.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BCumck5E.js",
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
 "./assets/shopViews-C8nXvl0A.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BopUvbYh.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-wfclL8un.js",
 "./assets/syncRun-g1jO1-dl.js",
 "./assets/syncStatus-ysKls5FQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-htMVVYl3.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CICdOP8J.js",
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
