// CabinetCAD 0.7.175: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.175-2a9c68c2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DcjcYINz.js",
 "./assets/AccessoryPicker-C51-GF_6.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BIE3g0by.js",
 "./assets/ArrangeTools-D8_MKsoT.js",
 "./assets/AssistantPanel-348FJ0ft.js",
 "./assets/BackupPlace-CP7AJedb.js",
 "./assets/BallparkDialog-YnVIcJAI.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BXCQQNx2.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CzCQYrBT.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-7vevOdf9.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C0flWMg8.js",
 "./assets/CabinetDrawing-D8DUO5Dr.js",
 "./assets/CabinetParts-B0XOCsXI.js",
 "./assets/CadImport-BRJ4Hm-E.js",
 "./assets/CarveDialog-BvF50Ape.js",
 "./assets/CheatSheet-dfSUFoT1.js",
 "./assets/CncPanel-BFhpi2X4.js",
 "./assets/CncQuoteDialog-Awj1a72z.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BxeVxaWV.js",
 "./assets/CommandBox-B9vk83Gz.js",
 "./assets/CommunityPanel-BpB52Ek9.js",
 "./assets/CutListView-Da-WAp1e.js",
 "./assets/CutViewer-CqSB-Nw6.js",
 "./assets/DrawerBoxPage-DXVNLYua.js",
 "./assets/DrawingSet-DM4Tzj8Q.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CMmgpmYw.js",
 "./assets/FeatureMenu-B2J0bWJx.js",
 "./assets/FitDialog-CGp1VS66.js",
 "./assets/FixtureCard-F-_-wLIR.js",
 "./assets/FridgePanelDialog-CQ-38sn1.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-MXCUwVhH.js",
 "./assets/HoodPage-C_Af9zAm.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DXP1OgbT.js",
 "./assets/InteriorEditor-CyHt5AsQ.js",
 "./assets/JobDetailsBox-CcZdywXi.js",
 "./assets/LabelSheets-YU1cKGZr.js",
 "./assets/MachineSetup-BM_K1iCu.js",
 "./assets/MatchOverlay-DjirYik_.js",
 "./assets/MaterialSwap-DWpP9K4T.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-t2M4FDXA.js",
 "./assets/Model3D-C6wJSNl3.js",
 "./assets/MoneyViews-CyFk99nk.js",
 "./assets/NotComplete-DaX6yVnf.js",
 "./assets/OrdersView-BjbmluY9.js",
 "./assets/PartPicture-DpUo5Q7F.js",
 "./assets/PatternDialog-cFDRpuaj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-M66KL9pf.js",
 "./assets/PurchasePanel-CWGkCiHZ.js",
 "./assets/QuoteDialog-CJPbN8BV.js",
 "./assets/ReportDialog-D12hm3Tt.js",
 "./assets/RevisionsPanel-B9Dz-oMw.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BcCCbbCb.js",
 "./assets/RoomPanel-B0cDm_yX.js",
 "./assets/RoomPlan-DIMhhkXD.js",
 "./assets/RunSheets-DPExAKQL.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DSori-Bx.js",
 "./assets/SetUpCnc-Z_XYBcT9.js",
 "./assets/ShapeCard-C9clIto_.js",
 "./assets/ShapeMark-OuSgFuUF.js",
 "./assets/ShopDrawingsDialog-BWU4ghT0.js",
 "./assets/ShopFloor-CXovqaP3.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CwpG1AiF.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-EXNriw-p.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DV65wgeQ.js",
 "./assets/TallDoorsDialog-r5s2lohA.js",
 "./assets/WallEditor-DjdXBgi5.js",
 "./assets/WallElevation-CihzzLEm.js",
 "./assets/WeekView-B1TFexkm.js",
 "./assets/WhatYouMake-B7DondeS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CUy54QgG.js",
 "./assets/backupRun-D2M01yQU.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-DKvDu-rw.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-an1ecCNl.js",
 "./assets/change-order-BQv6BwB7.js",
 "./assets/changelog-D9v8JF3z.js",
 "./assets/cnc-RhBDoMjL.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Beh9yXDS.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-EWIYaJ2E.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BLfQJPRH.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-t6iWK6Gz.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BVXFxwBJ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-n4xWohKG.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CslIbpIa.js",
 "./assets/outlinesOut-BbgkqdM9.js",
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
 "./assets/plugins-DbMiDYBT.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CmWK6vo-.js",
 "./assets/price-book-B2p2sBbA.js",
 "./assets/priceBookStore-CLnINQzE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BLR53hVh.js",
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
 "./assets/shopViews-yaOMaCuO.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BU_rKACp.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DA2JwWaF.js",
 "./assets/syncRun-DPmCpxH0.js",
 "./assets/syncStatus-DnoNRe6g.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DToR87D8.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-2UCNEbF-.js",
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
