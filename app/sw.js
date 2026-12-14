// CabinetCAD 0.7.195: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.195-e51ebf5d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BF8UEUmD.js",
 "./assets/AccessoryPicker-BMBrHw95.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DtCBnwyM.js",
 "./assets/ArrangeTools-DDtEheDl.js",
 "./assets/AssistantPanel-B2wAn8Fd.js",
 "./assets/BackupPlace-Dew0fjQa.js",
 "./assets/BallparkDialog-Cq7OcADX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C3R-fPc2.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BlQlBH3C.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C70muq2q.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DR8fHFSH.js",
 "./assets/CabinetDrawing-BbqAm8bj.js",
 "./assets/CabinetParts-08g0uv9Y.js",
 "./assets/CadImport-esra4Nf8.js",
 "./assets/CarveDialog-DHr1d0S6.js",
 "./assets/CheatSheet-BwKS5j5-.js",
 "./assets/CncPanel--mfyS20y.js",
 "./assets/CncQuoteDialog-CrjxGvgx.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D-xQ6zxH.js",
 "./assets/CommandBox-BHit4y2k.js",
 "./assets/CommunityPanel-DKLWryd4.js",
 "./assets/CutListView-DiMOu6p5.js",
 "./assets/CutViewer-DcWwWYxR.js",
 "./assets/DrawerBoxPage-nbcswp4g.js",
 "./assets/DrawingSet-ButLdiN-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dry-2Tay.js",
 "./assets/FeatureMenu-D9f2zdaB.js",
 "./assets/FitDialog-CY9ZQkcA.js",
 "./assets/FixtureCard-BPc5Tw86.js",
 "./assets/FridgePanelDialog-xHcYHfY9.js",
 "./assets/HardwarePicker-B2uKq-iK.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-rG74s3rp.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CQqXQIiY.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D9wkXs8R.js",
 "./assets/JobDetailsBox-CTGowuzo.js",
 "./assets/LabelSheets-wl3fdQq3.js",
 "./assets/MachineSetup-D7HG3rof.js",
 "./assets/MatchOverlay-BI4Iv1X2.js",
 "./assets/MaterialSwap-DMLVjmIB.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-TKC7ptuW.js",
 "./assets/Model3D-CSKyVL1G.js",
 "./assets/MoneyViews-C6SEJBgw.js",
 "./assets/NotComplete-1u6Tic5m.js",
 "./assets/OrdersView-C5WFpcHF.js",
 "./assets/PartPicture-DrOEDW-x.js",
 "./assets/PatternDialog-BAarUjzc.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BIRDWd6q.js",
 "./assets/PurchasePanel-BLQbZ181.js",
 "./assets/QuoteDialog-B6dAYZRi.js",
 "./assets/ReportDialog-DJhF6KUH.js",
 "./assets/RevisionsPanel-MTZY7ZRv.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BlaJjWBo.js",
 "./assets/RoomPanel-DDN2u5Eb.js",
 "./assets/RoomPlan-D8sV4fr0.js",
 "./assets/RunSheets-DDmECLBv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DgTNKKwQ.js",
 "./assets/SetUpCnc-3IIfVwXb.js",
 "./assets/ShapeCard-BPdunl8i.js",
 "./assets/ShapeMark-_q4iweNL.js",
 "./assets/ShopDrawingsDialog-BpP6qRWC.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-s3q2lJV0.js",
 "./assets/ShortcutSheet-BVceGg2O.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CmU8fVRx.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BSdqc2qw.js",
 "./assets/TallDoorsDialog-B7EL9Gyh.js",
 "./assets/WallEditor-CQeMcn9I.js",
 "./assets/WallElevation-DicbZtYS.js",
 "./assets/WeekView-DVV0s4nq.js",
 "./assets/WhatYouMake-BmMePNYA.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BDxYwBnF.js",
 "./assets/backupRun-D49xnNF1.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-JX8jwiKV.js",
 "./assets/change-order-cR1890Gn.js",
 "./assets/changelog-D6ef4P2o.js",
 "./assets/cnc-B8eR-vWE.js",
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
 "./assets/drawnStockNow-DiTrEuKu.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BmYO6rJD.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-jcTGps33.js",
 "./assets/index-BDljuH1h.css",
 "./assets/index-DJ-XttLh.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DiBVfq5d.js",
 "./assets/outlinesOut-Cbv-8X_y.js",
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
 "./assets/plugins-C5Zzwvtr.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B7i_IqCF.js",
 "./assets/price-book-F3rzXvTk.js",
 "./assets/priceBookStore-B3R00w-D.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DsxcaAYC.js",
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
 "./assets/sketchExport-Cmp6eFz5.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-5JmX-5Xl.js",
 "./assets/syncRun-5pTXA0b5.js",
 "./assets/syncStatus-lNDs4Vhq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C4kpAj4t.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CLmcT9z9.js",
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
