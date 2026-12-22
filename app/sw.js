// CabinetCAD 0.7.345: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.345-58cb51cd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-agPsoh8H.js",
 "./assets/AccessoryPicker-CZMliutO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DNpXrcYD.js",
 "./assets/ArrangeTools-SEsLR6U_.js",
 "./assets/AssistantPanel-B5OutRed.js",
 "./assets/BackupPlace-DacnUjte.js",
 "./assets/BallparkDialog-B2YesEOq.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-aKUuMzk6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CfXRYwPA.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BNKZmUnC.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BIVvBjc1.js",
 "./assets/CabinetDrawing-C4WaIsI6.js",
 "./assets/CabinetParts-D4VS-3Dj.js",
 "./assets/CadImport-Bytt8vRH.js",
 "./assets/CarveDialog-_A1J0apK.js",
 "./assets/CheatSheet-rFIdJmP7.js",
 "./assets/CncPanel-BjuHDQqY.js",
 "./assets/CncQuoteDialog-BQ34hv6G.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CMIs_pCX.js",
 "./assets/CommandBox-GnkUpHDr.js",
 "./assets/CommunityPanel-CHYibCre.js",
 "./assets/CutListView-DMjf5a_t.js",
 "./assets/CutViewer-XRDx0k-C.js",
 "./assets/DrawerBoxPage-Bw-KvpeC.js",
 "./assets/DrawingSet-ByaBy1as.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CXn5e_iZ.js",
 "./assets/FeatureMenu-D55ml2rs.js",
 "./assets/FitDialog-Bzho6ShP.js",
 "./assets/FixtureCard-Cof82ARt.js",
 "./assets/FridgePanelDialog-DuWWtcHa.js",
 "./assets/HardwarePicker-BBccXPI5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-Bs-naqdf.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DzktvpfP.js",
 "./assets/InteriorEditor-Cn65EKK3.js",
 "./assets/IslandBack-BG3JvE2o.js",
 "./assets/JobDetailsBox-D_cRU4ZV.js",
 "./assets/LabelSheets-CvAclvhP.js",
 "./assets/MachineSetup-c3cg1XcZ.js",
 "./assets/MatchOverlay-ouXA-8Ji.js",
 "./assets/MaterialSwap-Bmy7dBTc.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-f4IwE1QG.js",
 "./assets/Model3D-BDGYdaMj.js",
 "./assets/MoneyViews-B3sHv_W4.js",
 "./assets/NotComplete-6r8DDEkV.js",
 "./assets/OrdersView-CIXDQLa7.js",
 "./assets/PartPicture-iOf1I1gS.js",
 "./assets/PatternDialog-B4srASxa.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D6t38jey.js",
 "./assets/PurchasePanel-TA3mttTy.js",
 "./assets/QuoteDialog-EaZCYXZd.js",
 "./assets/ReportDialog-CBvmtGFP.js",
 "./assets/RevisionsPanel-CC1zQMIF.js",
 "./assets/Room3D-BF0OwHMQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DQ613GNE.js",
 "./assets/RoomPlan-vn7YNSHs.js",
 "./assets/RunSheets-DadKOsLH.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B96-f1sx.js",
 "./assets/SetUpCnc-DSsR7NPO.js",
 "./assets/ShapeCard-MIbmmOtU.js",
 "./assets/ShapeMark-COXsiEg-.js",
 "./assets/ShopDrawingsDialog-BS5waNY9.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-x5Huox3C.js",
 "./assets/ShortcutSheet-CBR4ROCm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D6hnRuxC.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Huzlmy-G.js",
 "./assets/TallDoorsDialog-BAHWR4sr.js",
 "./assets/WallEditor-Bi3Tj9hs.js",
 "./assets/WallElevation-DOjE9Pqh.js",
 "./assets/WeekView-CApDZwK-.js",
 "./assets/WhatYouMake-BRCJhNa4.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-qLwrvfhD.js",
 "./assets/assistant-DN5qUqCj.js",
 "./assets/backupRun-CVZEhp9h.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DCkrTPeL.js",
 "./assets/bought-cabinets-CpgoMXJp.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C52ocCYO.js",
 "./assets/change-order-CGRKIKL9.js",
 "./assets/changelog-Dzo74--M.js",
 "./assets/cnc-DxRb64Cs.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-CXczc5_d.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BJzUF--y.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DLhBh2Al.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CUVDOpg1.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CPeKjo1N.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-DG7n4yL5.js",
 "./assets/host-D39q7rPz.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BXa07XIB.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CQjlFDEz.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BXOCZARu.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CuBXGezz.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmDxm5pr.js",
 "./assets/model-DBWG33kV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DKjbsure.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-CHT_VxgG.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bhxt7sAb.js",
 "./assets/photos-BbyE-hr2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DbfadBTX.js",
 "./assets/plugin-iusI3awe.js",
 "./assets/plugins-U8bsZBcS.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-CYS-rWAo.js",
 "./assets/price-bvwH9MXW.js",
 "./assets/priceBookStore-BsSmVxQ4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BSolKr7W.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DYyxI_c2.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-RoBwW8fs.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CNBmpMCW.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DRxkS8gU.js",
 "./assets/sheets-DfkXt626.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-DxcvgJv6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D39pZSn_.js",
 "./assets/syncRun-BZv1ChOA.js",
 "./assets/syncStatus-6qlE1KFi.js",
 "./assets/template-CJIamaxl.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CefKjPjR.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C3J2fEJf.js",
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
