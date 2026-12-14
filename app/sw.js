// CabinetCAD 0.7.190: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.190-ff1ace78";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Cnv_s1zY.js",
 "./assets/AccessoryPicker-8wz-yiDw.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CUsjCbL1.js",
 "./assets/ArrangeTools-DNBBR_2i.js",
 "./assets/AssistantPanel-DuouXOci.js",
 "./assets/BackupPlace-COZXKLJi.js",
 "./assets/BallparkDialog-C9eflFjb.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CfEfev93.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B9z4WVf_.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Dj2vwQHA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BYvicGsz.js",
 "./assets/CabinetDrawing-DE8537YA.js",
 "./assets/CabinetParts-DHi1sKgU.js",
 "./assets/CadImport-C8kplvMc.js",
 "./assets/CarveDialog-B9KgDijv.js",
 "./assets/CheatSheet-ByCSqRX1.js",
 "./assets/CncPanel-B8UXvr9y.js",
 "./assets/CncQuoteDialog-DzFKPq_G.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BIjzpw-Q.js",
 "./assets/CommandBox-B-E2Kfyy.js",
 "./assets/CommunityPanel-BuKrLRR7.js",
 "./assets/CutListView-Hl6naOFJ.js",
 "./assets/CutViewer-LEVLGxrb.js",
 "./assets/DrawerBoxPage-BSXSVgn9.js",
 "./assets/DrawingSet-CT1cHXbQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CCk0laxW.js",
 "./assets/FeatureMenu-BI7x2Pfw.js",
 "./assets/FitDialog-SVwtWryX.js",
 "./assets/FixtureCard-Df0zd97N.js",
 "./assets/FridgePanelDialog-BwI2qXgs.js",
 "./assets/HardwarePicker-BSlBqFf6.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Dmm2DZCr.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D9KSExlF.js",
 "./assets/InteriorEditor-BbeQgNiA.js",
 "./assets/JobDetailsBox-Dske6nx5.js",
 "./assets/LabelSheets-BvWoUtig.js",
 "./assets/MachineSetup-DoJXrVKO.js",
 "./assets/MatchOverlay-D7cS-Wf2.js",
 "./assets/MaterialSwap-hzPBnERB.js",
 "./assets/MeasureRoom-Dhpw5A2Y.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D1Y8HQlr.js",
 "./assets/MoneyViews-Cb-AC8Xl.js",
 "./assets/NotComplete-5cagRwfv.js",
 "./assets/OrdersView-CGUm8LvW.js",
 "./assets/PartPicture-ChkuzfFg.js",
 "./assets/PatternDialog-eTT1Rezm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-xjg8GMLA.js",
 "./assets/PurchasePanel-D-S1uZbo.js",
 "./assets/QuoteDialog-nTUAfmLV.js",
 "./assets/ReportDialog-xk0wYYhR.js",
 "./assets/RevisionsPanel-DTwlyD9f.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dx90HVh1.js",
 "./assets/RoomPanel-Dpl-C1Ma.js",
 "./assets/RoomPlan-B60HznYx.js",
 "./assets/RunSheets-Uf5M8Taj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cc7AwcYu.js",
 "./assets/SetUpCnc-CB95awhg.js",
 "./assets/ShapeCard-Cs3-iaZu.js",
 "./assets/ShapeMark-DdsAq5ib.js",
 "./assets/ShopDrawingsDialog-DnhSsgJv.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DJ1zlBCX.js",
 "./assets/ShortcutSheet-51JQW-wg.js",
 "./assets/SignOffDialog-C3E6K1Ea.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DqowAjOO.js",
 "./assets/TallDoorsDialog-CwNNYjUg.js",
 "./assets/WallEditor-9vwQgxRp.js",
 "./assets/WallElevation-B6s62hjO.js",
 "./assets/WeekView-CO53dX4a.js",
 "./assets/WhatYouMake-_0Z1T9Gv.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DUBCmzCY.js",
 "./assets/backupRun-Fjdarfi9.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DEMMisGq.js",
 "./assets/change-order-DKCDBc5o.js",
 "./assets/changelog-BxL8LjNK.js",
 "./assets/cnc-BDKhjO1N.js",
 "./assets/commands-BJq_dWtL.js",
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
 "./assets/drawnStockNow-Cqzlhl57.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CKXSs1C5.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BM46xHWe.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-BuXn9Ax4.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-W_uXzw9o.js",
 "./assets/outlinesOut-BZQhqHJ3.js",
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
 "./assets/plugins-6QueNtMi.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DpZE-t6I.js",
 "./assets/price-book-B3-OauAm.js",
 "./assets/priceBookStore-CUD4sgjt.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DU8Yc-aI.js",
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
 "./assets/sketchExport-DeC1timk.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BPwfAW4q.js",
 "./assets/syncRun-CxWrMOG-.js",
 "./assets/syncStatus-BnIYdWh5.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DdlE2l7z.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DbPQBrU3.js",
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
