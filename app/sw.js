// CabinetCAD 0.7.95: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.95-63c3a84f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C7Fw22Qi.js",
 "./assets/AccessoryPicker-BgB1TLHW.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bk0Ms7UY.js",
 "./assets/ArrangeTools-Cq1vHc8m.js",
 "./assets/AssistantPanel-BZ2SuXXE.js",
 "./assets/BackupPlace-BnzciGWh.js",
 "./assets/BallparkDialog-DRbKqRjY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-fsRsqbhP.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cqf42abE.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Be_pptd_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CvfaEyYB.js",
 "./assets/CabinetDrawing-CsPhdEcA.js",
 "./assets/CabinetParts-Bi4E-X-K.js",
 "./assets/CadImport-DKDfO7Bd.js",
 "./assets/CarveDialog-DaXJkBfl.js",
 "./assets/CheatSheet-BX3YAuTb.js",
 "./assets/CncPanel-BEqhYTSd.js",
 "./assets/CncQuoteDialog-CwKTHWmS.js",
 "./assets/CommandBox-CC2ZPo2I.js",
 "./assets/CommunityPanel-CgiGTHR_.js",
 "./assets/CutListView-CrqNStWV.js",
 "./assets/CutViewer-CGPLww_b.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-mmVeT2BV.js",
 "./assets/DrawingSet-xNjWQpr5.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DxLYXCbt.js",
 "./assets/FeatureMenu-CtYb2FXt.js",
 "./assets/FitDialog-CVn-v7hA.js",
 "./assets/FixtureCard-C54hWwhs.js",
 "./assets/FridgePanelDialog-CymDagfa.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D-lELVMO.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DB1x6OSs.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DNVjX0rW.js",
 "./assets/InteriorEditor-DEM22uRs.js",
 "./assets/JobDetailsBox-4Q8hFEcB.js",
 "./assets/LabelSheets-B-3iVWUu.js",
 "./assets/MachineSetup-CT1o-mXN.js",
 "./assets/MatchOverlay-B8VZrjMp.js",
 "./assets/MaterialSwap-XmqgM0JD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-hmGQBvHa.js",
 "./assets/Model3D-7qZ1O_bQ.js",
 "./assets/MoneyViews-DsrWGOdX.js",
 "./assets/NotComplete-DNyiVFx1.js",
 "./assets/OrdersView-Bij9-0Rk.js",
 "./assets/PartPicture-Crjk__bk.js",
 "./assets/PatternDialog-BLHtQaNj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BRrqBdsl.js",
 "./assets/PurchasePanel-C6WH0F_L.js",
 "./assets/QuoteDialog-D441JH29.js",
 "./assets/ReportDialog-ComgrmPt.js",
 "./assets/RevisionsPanel-CsMcUlsL.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-wmmqR1G4.js",
 "./assets/RoomPanel-BGd987HX.js",
 "./assets/RoomPlan-eAKotQpq.js",
 "./assets/RunSheets-CV80De4H.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C1Uh7C4n.js",
 "./assets/SetUpCnc-Bx0Hqyqk.js",
 "./assets/ShapeCard-BKTlIKiJ.js",
 "./assets/ShapeMark-BJ8ceY1m.js",
 "./assets/ShopDrawingsDialog-CDeJ5M3U.js",
 "./assets/ShopFloor-BOVpaGuA.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-D75WAVjJ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-XQhMgiBk.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BITaG5k6.js",
 "./assets/TallDoorsDialog-CpydCY0c.js",
 "./assets/WallEditor-C_TlxVby.js",
 "./assets/WallElevation-BT6SnpnV.js",
 "./assets/WeekView-BmYgt3DL.js",
 "./assets/WhatYouMake-BXB-uke5.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-eSBacsjk.js",
 "./assets/backupRun-Bny-_Bhl.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-FtYdZLrL.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Bk4LbT6S.js",
 "./assets/change-order-7HfFCBbe.js",
 "./assets/changelog-DHHRxxpW.js",
 "./assets/cnc-VIxG4jV_.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C435hTt6.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D1e08B6S.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D3M02-YM.js",
 "./assets/index-8edMIFRk.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DV52413l.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DeyFgbhc.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-2YPHUf8V.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DXSH8pS5.js",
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
 "./assets/plugins-B9Zh1ORy.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CNsGUI4-.js",
 "./assets/price-book-BiVDPbvQ.js",
 "./assets/priceBookStore-DBqEULso.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CzbHj2PQ.js",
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
 "./assets/shopViews-BPLPVbfg.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Ca-kg1mG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-_6zesUxf.js",
 "./assets/syncRun-DYnNoDIp.js",
 "./assets/syncStatus-DctpkjvG.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BwDoAN_z.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-pOhNHKZB.js",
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
