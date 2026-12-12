// CabinetCAD 0.7.153: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.153-c05a4a14";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CQwQMRIr.js",
 "./assets/AccessoryPicker-CpufNmFf.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CK3zKW0d.js",
 "./assets/ArrangeTools-FPcSpmJP.js",
 "./assets/AssistantPanel-DD5txA9M.js",
 "./assets/BackupPlace-pmy0MsgK.js",
 "./assets/BallparkDialog-D11XyrIw.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-NW7_Ujcy.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BvzUVGRM.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BLb78VyS.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Da-25tIC.js",
 "./assets/CabinetDrawing-vWsUR_eQ.js",
 "./assets/CabinetParts-DNbfGodh.js",
 "./assets/CadImport-B3YEM1pT.js",
 "./assets/CarveDialog-DkF9qC3_.js",
 "./assets/CheatSheet-CovjaSbU.js",
 "./assets/CncPanel-ClhXVMTn.js",
 "./assets/CncQuoteDialog-CJvxoHxN.js",
 "./assets/CncZonePage-Cg4q38h9.css",
 "./assets/CncZonePage-D0ibmwJs.js",
 "./assets/CommandBox-DoFVa3qB.js",
 "./assets/CommunityPanel-3kOf1ULC.js",
 "./assets/CutListView-BIjxs0Qi.js",
 "./assets/CutViewer-bUV9wHgc.js",
 "./assets/DrawerBoxPage-B0jV1vIP.js",
 "./assets/DrawingSet-z3n-9zt8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C1TOf7KR.js",
 "./assets/FeatureMenu-C4xB91hW.js",
 "./assets/FitDialog-SbioQL38.js",
 "./assets/FixtureCard-Bhbjf5NJ.js",
 "./assets/FridgePanelDialog-DTNBvbN0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-OJTinAaf.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CvBOwu-c.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DnPkYuYI.js",
 "./assets/InteriorEditor-Cwj_D9Y0.js",
 "./assets/JobDetailsBox-Saz5z_eq.js",
 "./assets/LabelSheets-CMd4R-KM.js",
 "./assets/MachineSetup-BYlvFmIR.js",
 "./assets/MatchOverlay-_s_jdcSL.js",
 "./assets/MaterialSwap-B6ECtURO.js",
 "./assets/MeasureRoom-CXnulpnm.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BfR88yN5.js",
 "./assets/MoneyViews-DxRx12rY.js",
 "./assets/NotComplete-DnTk3EM9.js",
 "./assets/OrdersView-D5rfJBET.js",
 "./assets/PartPicture-CNqZCjSW.js",
 "./assets/PatternDialog-BtQHJE5L.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-_WMGkr2Q.js",
 "./assets/PurchasePanel-B3oV3H9E.js",
 "./assets/QuoteDialog-C_TTybPB.js",
 "./assets/ReportDialog-BXOynvD-.js",
 "./assets/RevisionsPanel-D45Y5lxu.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BRB9V9qN.js",
 "./assets/RoomPanel-BB_oU9O5.js",
 "./assets/RoomPlan-Bvff1-XW.js",
 "./assets/RunSheets-CmFx6Ykl.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-cCDK4D0t.js",
 "./assets/SetUpCnc-hLWMJgiv.js",
 "./assets/ShapeCard-BRWQ_UdN.js",
 "./assets/ShapeMark-BmJ8xXoJ.js",
 "./assets/ShopDrawingsDialog-DWkXeoTH.js",
 "./assets/ShopFloor-DQr-VjuP.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CNnGzn5_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DwysfBI0.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CPB4U_a1.js",
 "./assets/TallDoorsDialog-Daywh0Q3.js",
 "./assets/WallEditor-C1ugirCZ.js",
 "./assets/WallElevation-DD_R7CRn.js",
 "./assets/WeekView-CC3dHFDA.js",
 "./assets/WhatYouMake-DCKw4uLD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BEG34w3z.js",
 "./assets/backupRun-Bv97mXLr.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BopJMRiO.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BFiyJY5v.js",
 "./assets/change-order-DqbPY9Ls.js",
 "./assets/changelog-BHfCRRGx.js",
 "./assets/cnc-BeFx2RGE.js",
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
 "./assets/drawnStockNow-B-cuLupG.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D-0waOD6.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DJrnzN1k.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DfJzJwgU.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DvXl2dyD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Rm_Cafng.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BwvbV1b5.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CjqSVOU4.js",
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
 "./assets/plugins-DBBpgpgg.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-3o0pPRiF.js",
 "./assets/price-book-Fo_wxM24.js",
 "./assets/priceBookStore-DUAC7Edf.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CwXI50db.js",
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
 "./assets/shopViews-Dde2WsR2.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BxdHLyGB.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BimMvmIy.js",
 "./assets/syncRun-CrczlVXD.js",
 "./assets/syncStatus-irVk34F2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-lG0hci67.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B0-BO3gD.js",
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
