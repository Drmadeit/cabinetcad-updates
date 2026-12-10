// CabinetCAD 0.7.126: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.126-1afb45f1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-KC0Hh6PG.js",
 "./assets/AccessoryPicker-BV5OqdB8.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D4mynE9b.js",
 "./assets/ArrangeTools-B4FhiAFZ.js",
 "./assets/AssistantPanel-3cg5RjNI.js",
 "./assets/BackupPlace-C3-ZHt8h.js",
 "./assets/BallparkDialog-B3W7f8yf.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D_BIoB3G.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DfINNEQU.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C579Z2Au.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-De4QYVgV.js",
 "./assets/CabinetDrawing-B_d-51An.js",
 "./assets/CabinetParts-CpQstInl.js",
 "./assets/CadImport-CQpaonVH.js",
 "./assets/CarveDialog-CyQYIaUk.js",
 "./assets/CheatSheet-ToBYj-3i.js",
 "./assets/CncPanel-DGGwfemL.js",
 "./assets/CncQuoteDialog-bmQSUNUU.js",
 "./assets/CommandBox-DxVDOrfO.js",
 "./assets/CommunityPanel-BbDy1RD4.js",
 "./assets/CutListView-DOV1nXAw.js",
 "./assets/CutViewer-Dn-98MZN.js",
 "./assets/DrawerBoxPage-B-AYWUr0.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CNFsiPJc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dxe_Uz6u.js",
 "./assets/FeatureMenu-uX_H169O.js",
 "./assets/FitDialog-CG8OWBpe.js",
 "./assets/FixtureCard-DcA7-ONc.js",
 "./assets/FridgePanelDialog-w5m51-NR.js",
 "./assets/HardwarePicker-9VJCUCRJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-OEA7moCs.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-axC90DeZ.js",
 "./assets/InteriorEditor-BmlgH79u.js",
 "./assets/JobDetailsBox-DaYSRPwm.js",
 "./assets/LabelSheets-CDujJCQO.js",
 "./assets/MachineSetup-CHTKc1bc.js",
 "./assets/MatchOverlay-apGLYREN.js",
 "./assets/MaterialSwap-Ca-VDwFp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-Xv4AqG2D.js",
 "./assets/Model3D-BDtbJkXM.js",
 "./assets/MoneyViews-D9ICvrk-.js",
 "./assets/NotComplete-5fTDSmKo.js",
 "./assets/OrdersView-LkoaSaum.js",
 "./assets/PartPicture-bFNFGWN1.js",
 "./assets/PatternDialog-B_w_cfhS.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DIkjjFWH.js",
 "./assets/PurchasePanel-BFfKE2hS.js",
 "./assets/QuoteDialog-DzvHT-Rk.js",
 "./assets/ReportDialog-BwA8HH2k.js",
 "./assets/RevisionsPanel-CICUnG2Q.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C8Lf9hvc.js",
 "./assets/RoomPanel-IPGI4An2.js",
 "./assets/RoomPlan-CAi3QzAt.js",
 "./assets/RunSheets-VBBY1Bw6.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-4cN1y3f8.js",
 "./assets/SetUpCnc-BRS-USUL.js",
 "./assets/ShapeCard-DD4elUpY.js",
 "./assets/ShapeMark-DjD90EIz.js",
 "./assets/ShopDrawingsDialog-BsusmM7C.js",
 "./assets/ShopFloor-Bsljp956.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DJEgmUtQ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CFkRLZNb.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-6oZUBIml.js",
 "./assets/TallDoorsDialog-Kjm3cSVL.js",
 "./assets/WallEditor-DU-JrhXb.js",
 "./assets/WallElevation-CsJqko2l.js",
 "./assets/WeekView-uqj-e-VB.js",
 "./assets/WhatYouMake-1JgT6Bdq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-xolIv0Eo.js",
 "./assets/backupRun-ZCKAwMos.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-D9_43ash.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BVnwMGgM.js",
 "./assets/change-order-CcuC9uXx.js",
 "./assets/changelog-CiFwqeD9.js",
 "./assets/cnc-DbrEb-8O.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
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
 "./assets/drawnStockNow-BzfEoCF6.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CTeeSk8Y.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BaH2lVcS.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-UAVM78Tz.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C0dtcHT6.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-C_q0ZpC5.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-RzCojuGJ.js",
 "./assets/outlinesOut-DxEf_0lU.js",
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
 "./assets/plugins-C2Wpb6Ou.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D0bV0u91.js",
 "./assets/price-book-CLXjf5m6.js",
 "./assets/priceBookStore-mQpf_VEB.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B108gKvY.js",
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
 "./assets/shopViews-BV0XSEti.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Br4L8iRr.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BEHd6M7U.js",
 "./assets/syncRun-9Z2mQW1j.js",
 "./assets/syncStatus-B3ypnTG_.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BO1VCjv4.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages--TO1LqIN.js",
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
