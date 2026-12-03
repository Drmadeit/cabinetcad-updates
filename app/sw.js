// CabinetCAD 0.7.17: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.17-f2b6e25d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BU2wEgin.js",
 "./assets/AccessoryPicker-CQR0-B04.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B8b8NsOQ.js",
 "./assets/ArrangeTools-COSrqQj3.js",
 "./assets/AssistantPanel-cbHhEMg4.js",
 "./assets/BackupPlace-CTuuavSK.js",
 "./assets/BallparkDialog-BOCY3CUL.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BaxC478B.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BZJyzltt.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DLZHgmIx.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DXkfhHrO.js",
 "./assets/CabinetDrawing-CMhp0SXR.js",
 "./assets/CabinetParts-CYr1IC6_.js",
 "./assets/CadImport-AyXonuqV.js",
 "./assets/CarveDialog-DS_tR89b.js",
 "./assets/CheatSheet-DXFr0RLB.js",
 "./assets/CncPanel-Lor-3ZjG.js",
 "./assets/CncQuoteDialog-CIOEMnUd.js",
 "./assets/CommandBox-CV4OpqXT.js",
 "./assets/CommunityPanel-vZAshovg.js",
 "./assets/CutListView-Cs8fDmCm.js",
 "./assets/CutViewer-lplvJ2H-.js",
 "./assets/DrawerBoxPage-CIo0FWG8.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-grJdibLj.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BMvWtDjv.js",
 "./assets/FeatureMenu-Bl6_ehTq.js",
 "./assets/FitDialog-BYa_567e.js",
 "./assets/FixtureCard-BsFtMJiR.js",
 "./assets/FridgePanelDialog-BOBvCG5Y.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CRaFt-TM.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CtP2rbTn.js",
 "./assets/HoodShapes-BFHregpX.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-uduV3UiZ.js",
 "./assets/InteriorEditor-DqFZOod4.js",
 "./assets/JobDetailsBox-C3g-chEY.js",
 "./assets/LabelSheets-CsxbBjNa.js",
 "./assets/MachineSetup-DBprvKyE.js",
 "./assets/MatchOverlay-D9GsvCUI.js",
 "./assets/MaterialSwap-BzfW05y1.js",
 "./assets/MeasureRoom-PSAtLOdQ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Bptz3u2H.js",
 "./assets/MoneyViews-Bn1LFK5C.js",
 "./assets/NotComplete-BWdP_o1u.js",
 "./assets/OrdersView-2NC1rrTR.js",
 "./assets/PartPicture-BG5iadIT.js",
 "./assets/PatternDialog-DcNoo7y0.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cl0JzW4I.js",
 "./assets/PurchasePanel-C9fA_H98.js",
 "./assets/QuoteDialog-BF1aSVl7.js",
 "./assets/ReportDialog-CMp7hhAj.js",
 "./assets/RevisionsPanel-NCUNwq8R.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-_6A4P8bY.js",
 "./assets/RoomPanel-DUqnK89V.js",
 "./assets/RoomPlan-1zoW9Y5T.js",
 "./assets/RunSheets-D4HKnOz5.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D1VwMf0q.js",
 "./assets/SetUpCnc-S_6ifWYX.js",
 "./assets/ShapeCard-Bc8LmTcv.js",
 "./assets/ShapeMark-BF_U7nZi.js",
 "./assets/ShopDrawingsDialog-BjEChs2Z.js",
 "./assets/ShopFloor-C_XUEF2m.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DVE3fDYs.js",
 "./assets/SignOffDialog-BdNK7GQ8.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CABjvsXd.js",
 "./assets/TallDoorsDialog-C9xR9-08.js",
 "./assets/WallEditor-BCZT_cva.js",
 "./assets/WallElevation-GVooIhzo.js",
 "./assets/WeekView-ZqDyMimG.js",
 "./assets/WhatYouMake-CGu2_UZt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DG64Ys9C.js",
 "./assets/backupRun-H6boikgY.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-BboM_mJK.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BDvOT3Tx.js",
 "./assets/change-order-C1OWQm8B.js",
 "./assets/changelog-BuFwhtne.js",
 "./assets/cnc-B55I1v7g.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-Bp5b3WxN.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DEm9Fr-i.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CUkh_5JC.js",
 "./assets/hood-builder-iUY3MgYC.js",
 "./assets/hoodParts-CJR69KM4.js",
 "./assets/index-Blhfq-t_.css",
 "./assets/index-CNXxdD_R.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-P8dS6u2M.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-C2I5-vVK.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DKgPvpDx.js",
 "./assets/outlinesOut-x5Td0P2k.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CoYd4xQ2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CPZk70ez.js",
 "./assets/price-book-D1IFfLlA.js",
 "./assets/priceBookStore-Bz2Ok9cU.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C0_6BNjc.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BF5pttSu.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BOub7ijf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-1Qd9E-jl.js",
 "./assets/syncRun-BOJqefZJ.js",
 "./assets/syncStatus-CX8px1az.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-EQs9rKkG.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Btu-Ywzf.js",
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
