// CabinetCAD 0.7.152: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.152-2c61e5e3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BxVyUSVu.js",
 "./assets/AccessoryPicker-DlsGMrXC.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BTOweIZQ.js",
 "./assets/ArrangeTools-yT4eDd75.js",
 "./assets/AssistantPanel-B2HWPo2s.js",
 "./assets/BackupPlace-Bv-bcQwm.js",
 "./assets/BallparkDialog-Cy6foFkV.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Cp8hTHCA.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B5n_58C0.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CDlNW-UI.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BJnSmVL2.js",
 "./assets/CabinetDrawing-JQCiktqo.js",
 "./assets/CabinetParts-B90iJfW_.js",
 "./assets/CadImport-BPBJpKCI.js",
 "./assets/CarveDialog-WUyaPHM0.js",
 "./assets/CheatSheet-J2nRnKEf.js",
 "./assets/CncPanel-BS4TlpO5.js",
 "./assets/CncQuoteDialog-o0PpL90s.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-CPZ26DlZ.js",
 "./assets/CommandBox-CAsB1Vtq.js",
 "./assets/CommunityPanel-2mkyEuNm.js",
 "./assets/CutListView-BFFoHH3M.js",
 "./assets/CutViewer-BxyRvMsP.js",
 "./assets/DrawerBoxPage-3eUQIAXp.js",
 "./assets/DrawingSet-CtiI4EJq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CbV1rE7M.js",
 "./assets/FeatureMenu-Cs02oizR.js",
 "./assets/FitDialog-Br1DkyNt.js",
 "./assets/FixtureCard-CUYMEWJf.js",
 "./assets/FridgePanelDialog-YdG7Sg8h.js",
 "./assets/HardwarePicker-BT92yAi9.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DSo3FrUB.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-C9rxS8BJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-wcM9VSL6.js",
 "./assets/JobDetailsBox-CdK3-bAy.js",
 "./assets/LabelSheets-BxJbknz0.js",
 "./assets/MachineSetup-BGyu6DTj.js",
 "./assets/MatchOverlay-DbgiX2pP.js",
 "./assets/MaterialSwap-BC6u8CV0.js",
 "./assets/MeasureRoom-BEI3ECCj.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-VRccj5MG.js",
 "./assets/MoneyViews-Cvij_06_.js",
 "./assets/NotComplete-DO8oNvep.js",
 "./assets/OrdersView-Do9fc79B.js",
 "./assets/PartPicture-CU-xLxc9.js",
 "./assets/PatternDialog-2HyNS6sC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CIGV1uZp.js",
 "./assets/PurchasePanel-d2UXcDyX.js",
 "./assets/QuoteDialog-kXRXAHJU.js",
 "./assets/ReportDialog-BdXmWycz.js",
 "./assets/RevisionsPanel-Ccc_XHXj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CGGz4pBM.js",
 "./assets/RoomPanel-C7ol6Lpo.js",
 "./assets/RoomPlan-CMM_hmEK.js",
 "./assets/RunSheets-C4e0I6wJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D-GHQ_lm.js",
 "./assets/SetUpCnc-DoHRRTPK.js",
 "./assets/ShapeCard-ByyIcpIi.js",
 "./assets/ShapeMark-DYF5EvMS.js",
 "./assets/ShopDrawingsDialog-CrZDvvYf.js",
 "./assets/ShopFloor-C4kXrzsp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CxwgRptL.js",
 "./assets/SignOffDialog-Bm1Bt5qM.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CHdYBnco.js",
 "./assets/TallDoorsDialog-mvnln-C9.js",
 "./assets/WallEditor-DPCi9Eyw.js",
 "./assets/WallElevation-5VhtfWob.js",
 "./assets/WeekView-hNRlcII8.js",
 "./assets/WhatYouMake-Dm1Rjuyn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-4F7EjjmT.js",
 "./assets/backupRun-DK2VG--v.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Dw2syfG9.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-z-3jBAGS.js",
 "./assets/change-order-CkKkqJgV.js",
 "./assets/changelog-CwiE1kWB.js",
 "./assets/cnc-BjpxAHbn.js",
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
 "./assets/drawnStockNow-Buml7GHd.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DK1M1HIG.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DCXw1ZP1.js",
 "./assets/index-BV2RuevJ.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-6wf7Kr_B.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BVd-A4zr.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DLFmlhsk.js",
 "./assets/outlinesOut-D28CsSCL.js",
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
 "./assets/plugins-Chl-9_9Q.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C7VRuKd-.js",
 "./assets/price-book-HoMizHCb.js",
 "./assets/priceBookStore-CpgUx2-y.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Df8wlRFg.js",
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
 "./assets/shopViews-u-UFepXJ.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BXviIRkW.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DmENQm1s.js",
 "./assets/syncRun-DZwCT8Qw.js",
 "./assets/syncStatus-B8zFngnt.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-TO_VOa6N.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DZ_qZGdc.js",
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
