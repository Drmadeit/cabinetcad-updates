// CabinetCAD 0.7.225: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.225-5b672ad4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CvxLQf5D.js",
 "./assets/AccessoryPicker-DDsUs8On.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D0PrOynk.js",
 "./assets/ArrangeTools-BY0KSExi.js",
 "./assets/AssistantPanel-B0KNkaV5.js",
 "./assets/BackupPlace-EQKd_q4e.js",
 "./assets/BallparkDialog-Ctt4jWhE.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DeLvpbZC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-KDN4B33o.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DcC6RENk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-mChRMLTR.js",
 "./assets/CabinetDrawing-EHtcVDRf.js",
 "./assets/CabinetParts-Dkl-1_E6.js",
 "./assets/CadImport-7NZ0j-K4.js",
 "./assets/CarveDialog-Bxl_fJDE.js",
 "./assets/CheatSheet-D1lfwUkF.js",
 "./assets/CncPanel-D5n3RVIU.js",
 "./assets/CncQuoteDialog-CmVGjhZG.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BeKAY__J.js",
 "./assets/CommandBox-CUNtHVON.js",
 "./assets/CommunityPanel-CrjCgevk.js",
 "./assets/CutListView-CRSLLldw.js",
 "./assets/CutViewer-CSHXbOo-.js",
 "./assets/DrawerBoxPage-Bu7xlzJu.js",
 "./assets/DrawingSet-CdKNwqDU.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cyd9z5fD.js",
 "./assets/FeatureMenu-VSyGk4tW.js",
 "./assets/FitDialog-Cw0l6HFC.js",
 "./assets/FixtureCard-CFMRv_8R.js",
 "./assets/FridgePanelDialog-DQhNkY_F.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-jm5qooY7.js",
 "./assets/HoodPage-1w_nutWR.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C9ZuazBn.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DYgSWDqi.js",
 "./assets/JobDetailsBox-BBZV8LvY.js",
 "./assets/LabelSheets-B_xCBRg5.js",
 "./assets/MachineSetup-DWjDml7w.js",
 "./assets/MatchOverlay-C-fRkMGs.js",
 "./assets/MaterialSwap-UzK986qf.js",
 "./assets/MeasureRoom-B-p824aj.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CrR_5PIe.js",
 "./assets/MoneyViews-DbTTftWV.js",
 "./assets/NotComplete-ChfU4vQB.js",
 "./assets/OrdersView-DXBNWX7u.js",
 "./assets/PartPicture-CBqW2mOe.js",
 "./assets/PatternDialog-D7kRZIG4.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BaX0M1tV.js",
 "./assets/PurchasePanel-CxLnsb91.js",
 "./assets/QuoteDialog-DM3iqQ_y.js",
 "./assets/ReportDialog-DJ-d0H_i.js",
 "./assets/RevisionsPanel-CxGjRtzM.js",
 "./assets/Room3D-BPvRDUVF.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BsEi7zOo.js",
 "./assets/RoomPlan-1WdH-8bK.js",
 "./assets/RunSheets-DY8vL_L9.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CEw1TNZO.js",
 "./assets/SetUpCnc-Md2JFg_H.js",
 "./assets/ShapeCard-bUxgS31A.js",
 "./assets/ShapeMark-DAtk2b4M.js",
 "./assets/ShopDrawingsDialog-BX1TwUfG.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CJ0JjyGt.js",
 "./assets/ShortcutSheet-Dsiz_QOU.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DEae_Xyf.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DFBdYBNV.js",
 "./assets/TallDoorsDialog-Da8pWnUg.js",
 "./assets/WallEditor-DmAgkha5.js",
 "./assets/WallElevation-CLD1vqyL.js",
 "./assets/WeekView-UQZ8xTq8.js",
 "./assets/WhatYouMake-CaRRTl-1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DjhDKzux.js",
 "./assets/backupRun-BEHo3nAN.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B9PS4-99.js",
 "./assets/change-order-QdPYMN5H.js",
 "./assets/changelog-B4tfNX5r.js",
 "./assets/cnc-DPmvOYJA.js",
 "./assets/commands-D1o3Q_Hz.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CO_w1kGG.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DSxleW--.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-CG5wwuZz.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C6DPw1h5.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CIZai-n5.js",
 "./assets/index-BzamJFPz.js",
 "./assets/index-DqWB2rRb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CQLC8Px6.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CE3_GNh3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bponan0N.js",
 "./assets/model-HkkueOjt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BZCkBjWu.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B7cZe-nS.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-B5qh3RPk.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DeT1TO_f.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DzFT8F6S.js",
 "./assets/plugins-BlGHEDF2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-SZf0fdJK.js",
 "./assets/price-book-CffYwU1x.js",
 "./assets/priceBookStore-De2xC5lJ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bjd_rUic.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CstF-ub8.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Dn2WYSux.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-5kDHV0gY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C6keTSeM.js",
 "./assets/sketchExport-C9RExzLj.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B_MTsX8l.js",
 "./assets/syncRun-C6thFbiB.js",
 "./assets/syncStatus-BVxqKgtA.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Bni3JmbZ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D047JLuO.js",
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
