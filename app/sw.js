// CabinetCAD 0.7.174: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.174-6a97bce8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Y6I89sa6.js",
 "./assets/AccessoryPicker-DtHvHOZd.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Ce9h3maw.js",
 "./assets/ArrangeTools-BOhc0jkv.js",
 "./assets/AssistantPanel-eHWMI4RN.js",
 "./assets/BackupPlace-DYy6_-lB.js",
 "./assets/BallparkDialog-3rzMM_fW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DONAXi3E.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BIJXk0rS.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BhQQyMwq.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CjYmscRS.js",
 "./assets/CabinetDrawing-BWAm4zn_.js",
 "./assets/CabinetParts-CcpT7nfR.js",
 "./assets/CadImport-BJhb4UkD.js",
 "./assets/CarveDialog-CQ7GKbeL.js",
 "./assets/CheatSheet-B15cuXwR.js",
 "./assets/CncPanel-pGrAa40M.js",
 "./assets/CncQuoteDialog-DRpSa-rV.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-C98bclN4.js",
 "./assets/CommandBox-AymmOIAm.js",
 "./assets/CommunityPanel-BMks7bNy.js",
 "./assets/CutListView-BWGm7lhZ.js",
 "./assets/CutViewer-C6n7ro4o.js",
 "./assets/DrawerBoxPage-CaGZvUAU.js",
 "./assets/DrawingSet--AYkD9-l.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DVIHpXZt.js",
 "./assets/FeatureMenu-NS38nzFu.js",
 "./assets/FitDialog-CgpHMXKj.js",
 "./assets/FixtureCard-BG2mdaq0.js",
 "./assets/FridgePanelDialog-BA8CfDI6.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-wR127DqY.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DsMpx_UL.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dss-p0zj.js",
 "./assets/InteriorEditor-BGAmv60a.js",
 "./assets/JobDetailsBox-BDLmlL4c.js",
 "./assets/LabelSheets-ClGDPT4Z.js",
 "./assets/MachineSetup-CtTi6BZN.js",
 "./assets/MatchOverlay-Cm__ru4p.js",
 "./assets/MaterialSwap-DPLMeL8K.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-sNmConpX.js",
 "./assets/Model3D-Bar0xv3b.js",
 "./assets/MoneyViews-DgYfzweI.js",
 "./assets/NotComplete-BfbCKIJS.js",
 "./assets/OrdersView-D1geUN5U.js",
 "./assets/PartPicture-h2iePFBG.js",
 "./assets/PatternDialog-DvcR8kbG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BLXoxZzZ.js",
 "./assets/PurchasePanel-C54_qIsT.js",
 "./assets/QuoteDialog-DkonzAJo.js",
 "./assets/ReportDialog-BOKiQW-l.js",
 "./assets/RevisionsPanel-CN1hM1_7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-B_OcC63t.js",
 "./assets/RoomPanel-vBbaSVoz.js",
 "./assets/RoomPlan-DcTC8fyu.js",
 "./assets/RunSheets-Bv2QEqUq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DFq9NydR.js",
 "./assets/SetUpCnc-B2KIc7fE.js",
 "./assets/ShapeCard-B-RrDaQ2.js",
 "./assets/ShapeMark-Banb4k7k.js",
 "./assets/ShopDrawingsDialog-DEFBAQ6p.js",
 "./assets/ShopFloor-12Qb-MWW.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CAkhG2fO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-hAF40vkN.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-NNDSURiC.js",
 "./assets/TallDoorsDialog-B8c0dG7-.js",
 "./assets/WallEditor-8va0Yu94.js",
 "./assets/WallElevation-Cpg5JU_a.js",
 "./assets/WeekView-C_XrusNk.js",
 "./assets/WhatYouMake-BUHTx5ee.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-kycWjFTy.js",
 "./assets/backupRun-Dk5LiMqO.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-CKAQqWTY.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BM5mmxEn.js",
 "./assets/change-order-Dj9BNDM0.js",
 "./assets/changelog-BQyqc_9o.js",
 "./assets/cnc-Bpd9-Guk.js",
 "./assets/commands-B_WcGZa3.js",
 "./assets/commands-Bcbrl-oX.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DIZLsUML.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C80P5OYo.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BvJTKgUJ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Nm3RdbdW.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-UUp32DY-.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BaL2Ey5r.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C4uZ39Nq.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-CmXvoubc.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BNNvzGGS.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D-WzfNom.js",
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
 "./assets/plugins-BcZO_PcU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BmedfPm5.js",
 "./assets/price-book-Aid09q83.js",
 "./assets/priceBookStore-DLBTJF95.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ECZuJgZu.js",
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
 "./assets/shopViews--VzeA_zd.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-CGw7FRVI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DkyHZsGO.js",
 "./assets/syncRun-Dpruef-L.js",
 "./assets/syncStatus-lztnbWM0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B4_E771b.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-MdmRp0Lo.js",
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
