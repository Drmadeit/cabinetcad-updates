// CabinetCAD 0.7.261: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.261-b7ac4a68";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-6JP8KVMG.js",
 "./assets/AccessoryPicker-CB4o2DMT.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BEIbec9e.js",
 "./assets/ArrangeTools-BnksnJkN.js",
 "./assets/AssistantPanel-BR9P80IC.js",
 "./assets/BackupPlace-DHGsolPm.js",
 "./assets/BallparkDialog-BML19PGO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-tEtFiBMa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DXvFHNaD.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BMlBHvBT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CSPh_m5O.js",
 "./assets/CabinetDrawing-BdWBJ_rx.js",
 "./assets/CabinetParts-Bv8YXubF.js",
 "./assets/CadImport-CGzSazCN.js",
 "./assets/CarveDialog-CJmMDt73.js",
 "./assets/CheatSheet-CBiTmxz-.js",
 "./assets/CncPanel-7h6L_4ab.js",
 "./assets/CncQuoteDialog-BPEehVn-.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DPQEHRCN.js",
 "./assets/CommandBox-DvAuReuP.js",
 "./assets/CommunityPanel-ELfe0hqV.js",
 "./assets/CutListView-CWJXPo61.js",
 "./assets/CutViewer-CN8RQlqX.js",
 "./assets/DrawerBoxPage-BaqArI07.js",
 "./assets/DrawingSet-ClhRtLEo.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BRCzCNDh.js",
 "./assets/FeatureMenu-DvWs7BaS.js",
 "./assets/FitDialog-D21odYVV.js",
 "./assets/FixtureCard-w5neSTlb.js",
 "./assets/FridgePanelDialog-DLz9E_CB.js",
 "./assets/HardwarePicker-B8iZ90t5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-Bvjf5sCz.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Ck5aoYZz.js",
 "./assets/InteriorEditor-DviUQS1d.js",
 "./assets/JobDetailsBox-CdvcH_Vv.js",
 "./assets/LabelSheets-CcFroRhx.js",
 "./assets/MachineSetup-Dlr2r-rM.js",
 "./assets/MatchOverlay-CmXfKv4D.js",
 "./assets/MaterialSwap-DV1hluGO.js",
 "./assets/MeasureRoom-DULR_tHJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DyK2dL9e.js",
 "./assets/MoneyViews-DuY7HH8s.js",
 "./assets/NotComplete-BQobgh41.js",
 "./assets/OrdersView-c0XX__z3.js",
 "./assets/PartPicture-B_3TsDgS.js",
 "./assets/PatternDialog-67CwaFII.js",
 "./assets/Photos-8cwT3qIO.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CCtdHuwU.js",
 "./assets/QuoteDialog-DTbAFDUj.js",
 "./assets/ReportDialog-DG8gXxAA.js",
 "./assets/RevisionsPanel-DNYM4DHB.js",
 "./assets/Room3D-B7e5PFbB.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BOkwoF6B.js",
 "./assets/RoomPlan-B7RNcEwd.js",
 "./assets/RunSheets-DQSmcGk3.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-COiEURRU.js",
 "./assets/SetUpCnc-C6ibRHUa.js",
 "./assets/ShapeCard-DGONA5lS.js",
 "./assets/ShapeMark-DuCt1SX3.js",
 "./assets/ShopDrawingsDialog-BUh0exPL.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Xqg-d3Ki.js",
 "./assets/ShortcutSheet-dyLBfXBF.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-COY1VRf7.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CwwepPbs.js",
 "./assets/TallDoorsDialog-BbV6gtum.js",
 "./assets/WallEditor-C6JnWOfT.js",
 "./assets/WallElevation-C4xybcbd.js",
 "./assets/WeekView-BLnEPJog.js",
 "./assets/WhatYouMake-BwpvGDoZ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-f29Fycp4.js",
 "./assets/backupRun-R7dGZCwp.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ATyI_L2M.js",
 "./assets/change-order-BzOrBBTb.js",
 "./assets/changelog-toG-cftN.js",
 "./assets/cnc-D38kkZ82.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-0LDm1M1u.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CMywXhD0.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BJbfrw67.js",
 "./assets/index-BKPkPpQQ.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-i3UrwFhH.js",
 "./assets/outlinesOut-ftyEz0z1.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-V8RpiOEJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DpAhKo2X.js",
 "./assets/price-book-DdDMI3Du.js",
 "./assets/priceBookStore-DneP09Si.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B-bLk31r.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-yzw_fbEx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B0E6gq2I.js",
 "./assets/syncRun-C9wCYzE4.js",
 "./assets/syncStatus-DmvUKN_m.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DIENaK2P.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BVBDeXoZ.js",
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
