// CabinetCAD 0.7.239: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.239-f161e67b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DWceXhN-.js",
 "./assets/AccessoryPicker-C6kRwvm0.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DRS4BFMh.js",
 "./assets/ArrangeTools-B4cf7BAI.js",
 "./assets/AssistantPanel-BLzzPR0N.js",
 "./assets/BackupPlace-DL78Pu1z.js",
 "./assets/BallparkDialog-BJEzlg_o.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CHW1BeC7.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BHNRpvLf.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Bc_XK45P.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ZBbr1Ohr.js",
 "./assets/CabinetDrawing-irNiXPtU.js",
 "./assets/CabinetParts-C_CKsRhg.js",
 "./assets/CadImport-N1JaRD5O.js",
 "./assets/CarveDialog-CatOHAFg.js",
 "./assets/CheatSheet-Cl6xIQKz.js",
 "./assets/CncPanel-YL3XA_KW.js",
 "./assets/CncQuoteDialog-DrshCFXz.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cspnh8zB.js",
 "./assets/CommandBox-CoVYvrfd.js",
 "./assets/CommunityPanel-BoQq7agC.js",
 "./assets/CutListView-DXybXWu0.js",
 "./assets/CutViewer-NJNgQiXF.js",
 "./assets/DrawerBoxPage-C6GxyTMt.js",
 "./assets/DrawingSet-BDp1rtbC.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BSXX-_uC.js",
 "./assets/FeatureMenu-CM6IiLIf.js",
 "./assets/FitDialog-CL5ItObT.js",
 "./assets/FixtureCard-DAN4CDzi.js",
 "./assets/FridgePanelDialog-CI-pSMF5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DseUjxJZ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-IeUmrlYz.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BaSPVKw9.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DjOAitgg.js",
 "./assets/JobDetailsBox-7Ahdkesq.js",
 "./assets/LabelSheets-BKF-IyD2.js",
 "./assets/MachineSetup-DYLT7Gzb.js",
 "./assets/MatchOverlay-Kv9FmkwC.js",
 "./assets/MaterialSwap-0htEXo19.js",
 "./assets/MeasureRoom-CJw2Jxe5.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-no0LY1e7.js",
 "./assets/MoneyViews-BQYF79Zu.js",
 "./assets/NotComplete-DwnL86O7.js",
 "./assets/OrdersView-BJhvP50P.js",
 "./assets/PartPicture-BTT9RxDN.js",
 "./assets/PatternDialog-BsO9rbTD.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DSpvBhuJ.js",
 "./assets/PurchasePanel-CkZjckjy.js",
 "./assets/QuoteDialog-CH8O2qsG.js",
 "./assets/ReportDialog-BjsyI_UD.js",
 "./assets/RevisionsPanel-jjUsuosg.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DVdLtriX.js",
 "./assets/RoomPanel-CH5eNW_v.js",
 "./assets/RoomPlan-iXTent3y.js",
 "./assets/RunSheets-C-Kv-Emp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DZLXi0Si.js",
 "./assets/SetUpCnc-CrPkSD2C.js",
 "./assets/ShapeCard-CIAMGPq4.js",
 "./assets/ShapeMark-BLFaFLY3.js",
 "./assets/ShopDrawingsDialog-D42wRBbX.js",
 "./assets/ShopFloor--bemxXsY.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-HQasLRRp.js",
 "./assets/SignOffDialog-C-O7dBzT.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DQB7qnWH.js",
 "./assets/TallDoorsDialog-AAkHBIjz.js",
 "./assets/WallEditor-BRfqRYPc.js",
 "./assets/WallElevation-D8ENodkf.js",
 "./assets/WeekView-Dgi0SjpC.js",
 "./assets/WhatYouMake-zKhv7-kl.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-jVFtxrfy.js",
 "./assets/backupRun-BYR4ocKB.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DtqGaw52.js",
 "./assets/change-order-Bz2SKVip.js",
 "./assets/changelog-C5uI8Lw4.js",
 "./assets/cnc-0deQF5rC.js",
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
 "./assets/drawnStockNow-BgtRV0g7.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DoHN6ADj.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DoUn-F8j.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-DxxJDHIu.js",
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
 "./assets/node.browser-dNs2qIok.js",
 "./assets/outlinesOut-DOndRJ7c.js",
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
 "./assets/plugins-Br83a9ZU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CRObHSP_.js",
 "./assets/price-book-joZJGIgB.js",
 "./assets/priceBookStore-8BHald6T.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ClMaTogj.js",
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
 "./assets/sketchExport-NeQmML3z.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BmNb70KI.js",
 "./assets/syncRun-CodfsSbq.js",
 "./assets/syncStatus-DxEDkteN.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C1ZzGMnm.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BGylOFrP.js",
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
