// CabinetCAD 0.7.160: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.160-4a507699";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-9otPtfwP.js",
 "./assets/AccessoryPicker-Dk8zzwtL.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CVk4zifk.js",
 "./assets/ArrangeTools-Dpcv9ZQj.js",
 "./assets/AssistantPanel-CIfNZIPW.js",
 "./assets/BackupPlace-DImZOgT6.js",
 "./assets/BallparkDialog-03gzyppW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-JMftaIXu.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BRyAaoP4.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Dkqm0sRA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-0srkmcy5.js",
 "./assets/CabinetDrawing-C_E4cd-0.js",
 "./assets/CabinetParts-Cg9-Inx4.js",
 "./assets/CadImport-BpV3PViq.js",
 "./assets/CarveDialog-C5MdpAS3.js",
 "./assets/CheatSheet-Buvj45VW.js",
 "./assets/CncPanel-B6bwgCj7.js",
 "./assets/CncQuoteDialog-CXU4ZUlY.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-BGg91JkK.js",
 "./assets/CommandBox-BomBgNxO.js",
 "./assets/CommunityPanel-CzNTlHcs.js",
 "./assets/CutListView-DR0Ggjgs.js",
 "./assets/CutViewer-AinvgPFX.js",
 "./assets/DrawerBoxPage-JdQKQnu7.js",
 "./assets/DrawingSet-V5chni7r.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cp7uwGYt.js",
 "./assets/FeatureMenu-BkXXbQAL.js",
 "./assets/FitDialog-DR0O_lCL.js",
 "./assets/FixtureCard-Hj_3DiOr.js",
 "./assets/FridgePanelDialog-Cj27-2sl.js",
 "./assets/HardwarePicker-B3ppSfCE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-_vbDtnBs.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CH-UETL5.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CZ6umg5c.js",
 "./assets/JobDetailsBox-DzdBJRud.js",
 "./assets/LabelSheets-CJIidjPh.js",
 "./assets/MachineSetup-BaeQGqt6.js",
 "./assets/MatchOverlay-Cc-wUerM.js",
 "./assets/MaterialSwap-CGKjKGW2.js",
 "./assets/MeasureRoom-CviV0uv8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C0H4RrzZ.js",
 "./assets/MoneyViews-CJ_4OKmh.js",
 "./assets/NotComplete-DE-JI5sg.js",
 "./assets/OrdersView-B73DRmrq.js",
 "./assets/PartPicture-CADrOzmY.js",
 "./assets/PatternDialog-DST0L3Ah.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CpvdcBHN.js",
 "./assets/PurchasePanel-ytE-2WN0.js",
 "./assets/QuoteDialog-B0UuSFdT.js",
 "./assets/ReportDialog-U73fag7A.js",
 "./assets/RevisionsPanel-DgsN5Fn1.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C0rNdR_N.js",
 "./assets/RoomPanel-DUzOYBKp.js",
 "./assets/RoomPlan-CWUv2lzR.js",
 "./assets/RunSheets-BnBFnvpM.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BIAiqmtz.js",
 "./assets/SetUpCnc-BBd5yn9N.js",
 "./assets/ShapeCard-CWeckZD-.js",
 "./assets/ShapeMark-dcEnmLTM.js",
 "./assets/ShopDrawingsDialog-Cvay6cOA.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-d5OHO-Ri.js",
 "./assets/ShortcutSheet-Ci-yqT40.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-LgxbfyaS.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B1uxCvBV.js",
 "./assets/TallDoorsDialog-ByiZI622.js",
 "./assets/WallEditor-BJobvk41.js",
 "./assets/WallElevation-DhSNA0wh.js",
 "./assets/WeekView-CbtIAioE.js",
 "./assets/WhatYouMake-CrIUPgbW.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DiRbz6ix.js",
 "./assets/backupRun-Y4LqQk6S.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CzmYKSc2.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dbm-pIPd.js",
 "./assets/change-order-Bg-DpilG.js",
 "./assets/changelog-DIJAvxCy.js",
 "./assets/cnc-ByMOownF.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C3ginzGB.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bpnhogpo.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-B1ew7bFN.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DsFy74oM.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Bfm-uxd9.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DStmUDzk.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Dg0mR2WB.js",
 "./assets/outlinesOut-CH9VeBrL.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-Ccr31zUj.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DIrm-plm.js",
 "./assets/price-book-GpoqfJnQ.js",
 "./assets/priceBookStore-ChIU1vKB.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CXet9MoT.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D_As8V8j.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BFB6UUcB.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CCO2s9Jv.js",
 "./assets/syncRun-Cv5VvYyj.js",
 "./assets/syncStatus-dbxp73dF.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DBpF1-NG.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BZODWiuA.js",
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
