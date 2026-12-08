// CabinetCAD 0.7.82: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.82-a21911d6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BLvko-Tv.js",
 "./assets/AccessoryPicker-FNwisJXF.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CRN9C5lb.js",
 "./assets/ArrangeTools-BAUw-pe6.js",
 "./assets/AssistantPanel-BIzfWh_M.js",
 "./assets/BackupPlace-CoVYaZbS.js",
 "./assets/BallparkDialog-DSZrLu6k.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dw6GpGaR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-oW-ZGdla.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BWAnWrmG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BAWt2GVb.js",
 "./assets/CabinetDrawing-Bt7FXMOT.js",
 "./assets/CabinetParts-DRVKpUkj.js",
 "./assets/CadImport-BN556mVt.js",
 "./assets/CarveDialog-DtQr46Rl.js",
 "./assets/CheatSheet-CR6XI3sZ.js",
 "./assets/CncPanel-D5gPhlac.js",
 "./assets/CncQuoteDialog-CAQ6KH5v.js",
 "./assets/CommandBox--Vw6Xf8b.js",
 "./assets/CommunityPanel-DEXpi5Q-.js",
 "./assets/CutListView-BwwwM19G.js",
 "./assets/CutViewer-DdaQx90R.js",
 "./assets/DrawerBoxPage-CIdLRuj_.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CQIX-MD3.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-FuwOj3s9.js",
 "./assets/FeatureMenu-VzTH52wX.js",
 "./assets/FitDialog-BUpPuYT7.js",
 "./assets/FixtureCard-B4LUaM8V.js",
 "./assets/FridgePanelDialog-B56rKg-U.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dlgs2U0_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CjWas2hA.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-CNgLTZo-.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CyATUhRV.js",
 "./assets/JobDetailsBox-H_TLjMee.js",
 "./assets/LabelSheets-D4I6ob3P.js",
 "./assets/MachineSetup-BOvanJXm.js",
 "./assets/MatchOverlay-BrQTrTQc.js",
 "./assets/MaterialSwap-CsjBriqT.js",
 "./assets/MeasureRoom-C0C7mLUw.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Da2FJElh.js",
 "./assets/MoneyViews-BqA_phqc.js",
 "./assets/NotComplete-CCYVbQdv.js",
 "./assets/OrdersView-CNJjeldq.js",
 "./assets/PartPicture-BFyRBNQw.js",
 "./assets/PatternDialog-DTXZ44IX.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C0dya_63.js",
 "./assets/PurchasePanel-3dhTIXA5.js",
 "./assets/QuoteDialog-BFJDUAZK.js",
 "./assets/ReportDialog-tCaxhxNy.js",
 "./assets/RevisionsPanel-D_VPolQd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CDMUY8gD.js",
 "./assets/RoomPanel-DdLkvr9D.js",
 "./assets/RoomPlan-y82uGnLD.js",
 "./assets/RunSheets-DPLrHvlF.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DItrkyTJ.js",
 "./assets/SetUpCnc-B7Qap7LI.js",
 "./assets/ShapeCard-BO9xHykO.js",
 "./assets/ShapeMark-_22Oc1Or.js",
 "./assets/ShopDrawingsDialog-6W7o3aTQ.js",
 "./assets/ShopFloor-BCwB8Uur.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DBVGp7kx.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-fczcK3zg.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BVFsWUyO.js",
 "./assets/TallDoorsDialog-C4_r001k.js",
 "./assets/WallEditor-Bs9l89V5.js",
 "./assets/WallElevation-BGNe-6JO.js",
 "./assets/WeekView-C12k2paK.js",
 "./assets/WhatYouMake-BETQAEWL.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CChe_DjG.js",
 "./assets/backupRun-CE_UtTVv.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CqkNf-Tf.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-G6LwvbOz.js",
 "./assets/change-order-BxLFW0_V.js",
 "./assets/changelog-B48OQn7y.js",
 "./assets/cnc-B3MWbNMz.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Tam9vX0q.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dlpm1C8g.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-Dck6b558.js",
 "./assets/index-CH_y3JSl.js",
 "./assets/index-nkcUn684.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-sJMtR1px.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DYoFX9eQ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DjLrTssj.js",
 "./assets/outlinesOut-BkMOf4KR.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-G_mN9hsn.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-C-zJKvK9.js",
 "./assets/price-rhjPU4VX.js",
 "./assets/priceBookStore-B0iKxAw9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DZUBWRp9.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BJuxKl2e.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DB2LATIg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive--VVzSgpn.js",
 "./assets/syncRun-IcxmD_xM.js",
 "./assets/syncStatus-CkqIcVP2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DwgLyrlW.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-JBJYx_7h.js",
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
