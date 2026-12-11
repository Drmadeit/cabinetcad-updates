// CabinetCAD 0.7.138: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.138-938d6e34";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BqcE4C-n.js",
 "./assets/AccessoryPicker-aPfbEI4A.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-9l7FyrYi.js",
 "./assets/ArrangeTools-NrdfSTxC.js",
 "./assets/AssistantPanel-BUWCfGTh.js",
 "./assets/BackupPlace-urYdxK88.js",
 "./assets/BallparkDialog-BRVeZypt.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ChlWbhaL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DXi1JXhy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-HEKueHML.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BtdrWpO2.js",
 "./assets/CabinetDrawing-DWrlcGvz.js",
 "./assets/CabinetParts-BsZgMqkg.js",
 "./assets/CadImport-CLzqrRem.js",
 "./assets/CarveDialog-BJQt7jnX.js",
 "./assets/CheatSheet-CO2wTDtu.js",
 "./assets/CncPanel-whkucA1l.js",
 "./assets/CncQuoteDialog-AIKV6aaX.js",
 "./assets/CommandBox-CmMofj7x.js",
 "./assets/CommunityPanel-CNkP4V7p.js",
 "./assets/CutListView-dg5HVPXV.js",
 "./assets/CutViewer-CDtTtu3C.js",
 "./assets/DrawerBoxPage-BLvp_Kwa.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CtjE3c_i.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CFuXNrrE.js",
 "./assets/FeatureMenu-CVCTzeUk.js",
 "./assets/FitDialog-CkmilP8Y.js",
 "./assets/FixtureCard-DD77mSe3.js",
 "./assets/FridgePanelDialog-BkbOo249.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-t2gVo5w6.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DMNi3OFH.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DAa4_7vz.js",
 "./assets/InteriorEditor-BQGKiO40.js",
 "./assets/JobDetailsBox-7hFJ6ZtC.js",
 "./assets/LabelSheets-DPcEQN2S.js",
 "./assets/MachineSetup-1OnwjpnO.js",
 "./assets/MatchOverlay-FxsLW3ud.js",
 "./assets/MaterialSwap-BrpIg8bw.js",
 "./assets/MeasureRoom-CN9HAMf1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C9DF28Q8.js",
 "./assets/MoneyViews-Dvit5Wwa.js",
 "./assets/NotComplete-XgXJAPVt.js",
 "./assets/OrdersView-B7Ohuyt2.js",
 "./assets/PartPicture-LvdhP4dE.js",
 "./assets/PatternDialog-DJFnFrV7.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-fyMTmxRh.js",
 "./assets/PurchasePanel-De4JADac.js",
 "./assets/QuoteDialog-BLLvb_nr.js",
 "./assets/ReportDialog-C4q9pbl7.js",
 "./assets/RevisionsPanel-DUEe5789.js",
 "./assets/Room3D-BJTG5l9q.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BbU_nLJq.js",
 "./assets/RoomPlan-BZS3fHRG.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-vTi80ajk.js",
 "./assets/SawPlanView-BdpRdmc_.js",
 "./assets/SetUpCnc-CA0PKjLY.js",
 "./assets/ShapeCard-Chhx1iqK.js",
 "./assets/ShapeMark-DpQto0i3.js",
 "./assets/ShopDrawingsDialog-mRXiG5LW.js",
 "./assets/ShopFloor-CuPy_KHQ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BzwJx54r.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-adJjMb5B.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DcSS2kVE.js",
 "./assets/TallDoorsDialog-CnwJ-lDs.js",
 "./assets/WallEditor-C1l8Gv7c.js",
 "./assets/WallElevation-DHi-YO9n.js",
 "./assets/WeekView-9e5n-GsK.js",
 "./assets/WhatYouMake-GyIcfnQu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-NVST6WuC.js",
 "./assets/backupRun-sg3AsbR4.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BTPMs_q9.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Ds9qjsr1.js",
 "./assets/change-order-6BvgwDEf.js",
 "./assets/changelog-VtAfXfzi.js",
 "./assets/cnc-DR6brS5j.js",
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
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DF0c7QWl.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CBgJ15tN.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CbRSOdrJ.js",
 "./assets/index-Bn7dP-4R.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CtXm2vLS.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-g82YTs5Y.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-hNEPBf3e.js",
 "./assets/outlinesOut-C1Ep_wG4.js",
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
 "./assets/plugins-YilR1D_Z.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BR0xr9Iw.js",
 "./assets/price-book-CX5qOr4T.js",
 "./assets/priceBookStore-BIuPVYLH.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-sHbTlQ8M.js",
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
 "./assets/shopViews-CTWMFA3X.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-77JDHhET.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BORfa_tU.js",
 "./assets/syncRun-JCfE1PHp.js",
 "./assets/syncStatus-BJ0xLdyt.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DpXkB1lc.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BIeump_7.js",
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
