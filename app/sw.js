// CabinetCAD 0.7.300: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.300-a71d011f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DZ8NXIDl.js",
 "./assets/AccessoryPicker-Bj-DnCDZ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-vIJmq2Ar.js",
 "./assets/ArrangeTools-BmLm_vVu.js",
 "./assets/AssistantPanel-CppEOBf4.js",
 "./assets/BackupPlace-C3kc_pZL.js",
 "./assets/BallparkDialog-DarqrXFT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DvxZKH0-.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C0uYrdWl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-ukot_Q76.js",
 "./assets/BuiltInDialog-BilVQ80J.js",
 "./assets/CabinetDrawing-yeS-LYnH.js",
 "./assets/CabinetParts-B-PYsfty.js",
 "./assets/CadImport-Czi9HL9s.js",
 "./assets/CarveDialog-CS4cFw8N.js",
 "./assets/CheatSheet-DD8viTZ9.js",
 "./assets/CncPanel-ErvvUKbL.js",
 "./assets/CncQuoteDialog-BoFZ3uh6.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Belf12xZ.js",
 "./assets/CommandBox-BbX8FTZa.js",
 "./assets/CommunityPanel-BXZ7FY8x.js",
 "./assets/CutListView-CpSGygpX.js",
 "./assets/CutViewer-Y67sczZE.js",
 "./assets/DrawerBoxPage-TtBuRVsG.js",
 "./assets/DrawingSet-CTDXxjK4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DJaFRT9A.js",
 "./assets/FeatureMenu-kkDRA2Yu.js",
 "./assets/FitDialog-DWrn1OeI.js",
 "./assets/FixtureCard-3iuCtNPR.js",
 "./assets/FridgePanelDialog-BM3tT9BH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DAEqcHHV.js",
 "./assets/HoodPage-B0nwTWCD.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D-zS45cg.js",
 "./assets/InteriorEditor-__BcjDJr.js",
 "./assets/IslandBack-DOv-ovZg.js",
 "./assets/JobDetailsBox-Dtf9Ijzi.js",
 "./assets/LabelSheets-BexP22cG.js",
 "./assets/MachineSetup-C75I6PBc.js",
 "./assets/MatchOverlay--09QJabb.js",
 "./assets/MaterialSwap-D2XUFHM8.js",
 "./assets/MeasureRoom-D8sbd_AV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-QiCRyUxs.js",
 "./assets/MoneyViews-D2_Q_Iyj.js",
 "./assets/NotComplete-C7BzyC-W.js",
 "./assets/OrdersView-cRcQwBW5.js",
 "./assets/PartPicture-Cf-MGDoU.js",
 "./assets/PatternDialog-CbMRLfpN.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-h0NLUh00.js",
 "./assets/PurchasePanel-C-8UH2sN.js",
 "./assets/QuoteDialog-BVVxpmLx.js",
 "./assets/ReportDialog-0SV2b2of.js",
 "./assets/RevisionsPanel-Bf9NLeFt.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DmkP-om3.js",
 "./assets/RoomPanel-Bagfd1k2.js",
 "./assets/RoomPlan-IGciqqCm.js",
 "./assets/RunSheets-DExCzMqw.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B6FljiF4.js",
 "./assets/SetUpCnc-DgUCp7dx.js",
 "./assets/ShapeCard-CBVqV89r.js",
 "./assets/ShapeMark-KT8-bevm.js",
 "./assets/ShopDrawingsDialog-CLiNin6_.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CdmiN_EI.js",
 "./assets/ShortcutSheet-a4nRpIk5.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cs627fj1.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-96vxEtQV.js",
 "./assets/TallDoorsDialog-RrGjYbM1.js",
 "./assets/WallEditor-DLYuX_Ju.js",
 "./assets/WallElevation--VBl004-.js",
 "./assets/WeekView-BvmBlvmY.js",
 "./assets/WhatYouMake-BaKhMMPj.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BeCD2265.js",
 "./assets/back-side--QJUDEeB.js",
 "./assets/backupRun-B89GRYBN.js",
 "./assets/bad-spots-BYX8Sk7N.js",
 "./assets/bought-cabinets-DLYCiwRV.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-smfDH2Yw.js",
 "./assets/change-order-CRB1xeHn.js",
 "./assets/changelog-DA3K5dSk.js",
 "./assets/cnc-Cm9gp1g6.js",
 "./assets/commands-Bg18gYgA.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-XPloVZup.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-D_lEP_GW.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-COLhqU6l.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DRi8LsG-.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-zdNuF26M.js",
 "./assets/index-C5_79j5r.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-rKLL0-5u.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CfNAdU8_.js",
 "./assets/outlinesOut-s72uzh5I.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugins-Bdcme-d1.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-ByDAM42k.js",
 "./assets/price-book-Cb7fcskg.js",
 "./assets/priceBookStore-BB9kYj-Y.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CC69Zhw3.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-Cxe-2aaB.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CRURICX0.js",
 "./assets/syncRun-DKPtWkWk.js",
 "./assets/syncStatus-BaX7khkn.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Bs5mnLXA.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CRPygDsG.js",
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
