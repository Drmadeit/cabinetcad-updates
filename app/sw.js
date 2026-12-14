// CabinetCAD 0.7.194: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.194-55f5ecfc";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BWZf2zNi.js",
 "./assets/AccessoryPicker-CTt0lXW8.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CMIOJ_vj.js",
 "./assets/ArrangeTools-6pCOr3XX.js",
 "./assets/AssistantPanel-D0Mu3tQ4.js",
 "./assets/BackupPlace-CXu8QnOz.js",
 "./assets/BallparkDialog-C8FnusmP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-E4E44ksx.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CHeuzKp0.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BfUxMAVG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B-1lkBAw.js",
 "./assets/CabinetDrawing-sIvoU3gJ.js",
 "./assets/CabinetParts-BtaLQA_S.js",
 "./assets/CadImport-dDt-m9PO.js",
 "./assets/CarveDialog-CX5wNdDC.js",
 "./assets/CheatSheet-D6i4RlgO.js",
 "./assets/CncPanel-Cwh5qpKG.js",
 "./assets/CncQuoteDialog-BndgSeJ6.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D6VqBSYg.js",
 "./assets/CommandBox-6rtEgEUH.js",
 "./assets/CommunityPanel-BNbHnP7J.js",
 "./assets/CutListView-jay7qrcz.js",
 "./assets/CutViewer-YupDq6e-.js",
 "./assets/DrawerBoxPage-Dt0WzStx.js",
 "./assets/DrawingSet-BVNgG3nZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-3Y6rwHms.js",
 "./assets/FeatureMenu-DXH0sEMa.js",
 "./assets/FitDialog-D3-nNt-5.js",
 "./assets/FixtureCard-wvG8fXOp.js",
 "./assets/FridgePanelDialog-BPjQqNYP.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DIgqdDdG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DOfHJJX0.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CGYschvY.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Clt-Ntcd.js",
 "./assets/JobDetailsBox-DUAGDy7Z.js",
 "./assets/LabelSheets-C986HVJ-.js",
 "./assets/MachineSetup-Bj-CWVJ9.js",
 "./assets/MatchOverlay-BhflLple.js",
 "./assets/MaterialSwap-CDJdT0tx.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-y2MWgouj.js",
 "./assets/Model3D-xzHVRn5v.js",
 "./assets/MoneyViews-B2VjIa2A.js",
 "./assets/NotComplete-DmkghMxB.js",
 "./assets/OrdersView-9ikKB5Uv.js",
 "./assets/PartPicture-CtVNrcq0.js",
 "./assets/PatternDialog-DQJWE5Nn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C_p27Onk.js",
 "./assets/PurchasePanel-Bmw1rhUb.js",
 "./assets/QuoteDialog-CjcHuo8o.js",
 "./assets/ReportDialog-dsGVHKtl.js",
 "./assets/RevisionsPanel-CbudhouM.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-v-62vjIC.js",
 "./assets/RoomPanel-W4L7qzrs.js",
 "./assets/RoomPlan-B-KfZhXt.js",
 "./assets/RunSheets-2f-3ZE44.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C-3yeFYu.js",
 "./assets/SetUpCnc-KfpRM7r3.js",
 "./assets/ShapeCard-mNLh4BKp.js",
 "./assets/ShapeMark-B-XJOg4k.js",
 "./assets/ShopDrawingsDialog-BqdDDk3f.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-bEVbLodq.js",
 "./assets/ShortcutSheet-Crg_C1Xf.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DHGjTfYo.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CO4nXmLK.js",
 "./assets/TallDoorsDialog-B6QP9Hb2.js",
 "./assets/WallEditor-CM6N9wqv.js",
 "./assets/WallElevation-Ilj6fZhK.js",
 "./assets/WeekView-C0mxfIgl.js",
 "./assets/WhatYouMake-BNJQfq9P.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BEuLIm0X.js",
 "./assets/backupRun-D0AuULdM.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DMj-NII5.js",
 "./assets/change-order-B1Zh6KJY.js",
 "./assets/changelog-CbjslHQ-.js",
 "./assets/cnc-Ba1wo5js.js",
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
 "./assets/drawnStockNow-DEmt85yT.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-LiDKgDrc.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-AKs6aGYo.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-DujIyBNV.js",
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
 "./assets/node.browser-CgMWqDs5.js",
 "./assets/outlinesOut-gUiYFBqm.js",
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
 "./assets/plugins-BliWTBZl.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CUoqpRWM.js",
 "./assets/price-book-CI105olj.js",
 "./assets/priceBookStore-C1nEbULi.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DsN6iUfb.js",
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
 "./assets/sketchExport-CCZJZ5mM.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CUg9cmCm.js",
 "./assets/syncRun-BtNwh0Vd.js",
 "./assets/syncStatus-DafYzW2V.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DKRteevC.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Co_OfYxD.js",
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
