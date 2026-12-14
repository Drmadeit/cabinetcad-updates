// CabinetCAD 0.7.205: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.205-49b264b9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BIAIVZP2.js",
 "./assets/AccessoryPicker-GgjE3eGV.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-MDbS-GiL.js",
 "./assets/ArrangeTools-BGFnxMzx.js",
 "./assets/AssistantPanel-ClTPRq2i.js",
 "./assets/BackupPlace-DohDcMDY.js",
 "./assets/BallparkDialog-q5Uia2mh.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CutNeAiR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DLWJwAaA.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BBZLyUZf.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dd495pj_.js",
 "./assets/CabinetDrawing-COwy6771.js",
 "./assets/CabinetParts-D9Ia7oTK.js",
 "./assets/CadImport-bX3MQxCm.js",
 "./assets/CarveDialog-BFXJzAxF.js",
 "./assets/CheatSheet-r-IFbUy4.js",
 "./assets/CncPanel-CvhV-4ZU.js",
 "./assets/CncQuoteDialog-CoISNfsM.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bxetsv86.js",
 "./assets/CommandBox-Dana5Z58.js",
 "./assets/CommunityPanel-D11AfwRa.js",
 "./assets/CutListView-BJ2U56xA.js",
 "./assets/CutViewer-CJL8vw2r.js",
 "./assets/DrawerBoxPage-BQ7DWh1y.js",
 "./assets/DrawingSet-BMaR83-H.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BGIS5syh.js",
 "./assets/FeatureMenu-DfsVqV-H.js",
 "./assets/FitDialog-hSg63Y2U.js",
 "./assets/FixtureCard-DNcRSpRc.js",
 "./assets/FridgePanelDialog-B0ka8pha.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DdSDGIIz.js",
 "./assets/HoodPage-B_DWNryT.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-pjv8rnlj.js",
 "./assets/InteriorEditor-CE3cArmx.js",
 "./assets/JobDetailsBox-dRI4SGch.js",
 "./assets/LabelSheets-BE21Pnns.js",
 "./assets/MachineSetup-DZFzFSsh.js",
 "./assets/MatchOverlay-BBYvY_bX.js",
 "./assets/MaterialSwap-BFkvg_Rr.js",
 "./assets/MeasureRoom-BFDsnS2a.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-AjrMmtik.js",
 "./assets/MoneyViews-qOquvSXy.js",
 "./assets/NotComplete-DkO7MoBs.js",
 "./assets/OrdersView-6sb51jt9.js",
 "./assets/PartPicture-CS-PAvY1.js",
 "./assets/PatternDialog-pT5J0hB_.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dsy-jt1u.js",
 "./assets/PurchasePanel-CYud5Xme.js",
 "./assets/QuoteDialog-CJm9FIHc.js",
 "./assets/ReportDialog-C5FIJmH_.js",
 "./assets/RevisionsPanel-6UwMjbYl.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Crstdrxd.js",
 "./assets/RoomPanel-POw8Fgu-.js",
 "./assets/RoomPlan-B7Wwwfge.js",
 "./assets/RunSheets-CqONif0S.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bhi6GJvK.js",
 "./assets/SetUpCnc-B55xdFDM.js",
 "./assets/ShapeCard-C8KtoPjk.js",
 "./assets/ShapeMark-CSFsyTo9.js",
 "./assets/ShopDrawingsDialog-y-YEa3PJ.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C23Up4tl.js",
 "./assets/ShortcutSheet-C9cd4sKR.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DyAShzFX.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DsszV-88.js",
 "./assets/TallDoorsDialog-CuUFYLjm.js",
 "./assets/WallEditor-1Vk5SO1W.js",
 "./assets/WallElevation-BsQa0wLW.js",
 "./assets/WeekView-C-b1t2fc.js",
 "./assets/WhatYouMake-I0SzYhAn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BcBvwBNu.js",
 "./assets/backupRun-B1GpIxqG.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-790su5lG.js",
 "./assets/change-order-ClHpM02_.js",
 "./assets/changelog-DSFO1ynY.js",
 "./assets/cnc-B_0FISF4.js",
 "./assets/commands-DGsZHBOR.js",
 "./assets/commands-DgOJsQOG.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-fStHml3J.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-D0wUGZco.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DudLnTeJ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CObGQ3hg.js",
 "./assets/index-CCvFqqcn.js",
 "./assets/index-ReGTfbNp.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-dpOFLKKV.js",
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
 "./assets/node.browser-BqC3CNhe.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-P4-Qb3B3.js",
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
 "./assets/plugins-Dec5tyhj.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-9RyRZHCs.js",
 "./assets/price-book-CgmSKD8u.js",
 "./assets/priceBookStore-DwqKqHOr.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CRnhwFo9.js",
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
 "./assets/sketchExport-F16nTOUP.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D6kiYwt-.js",
 "./assets/syncRun-DH632tro.js",
 "./assets/syncStatus-CdvVh_HW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C29AOctD.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-jR6zviLn.js",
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
