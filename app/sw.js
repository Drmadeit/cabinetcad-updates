// CabinetCAD 0.7.85: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.85-34923a51";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D5vhuQ-k.js",
 "./assets/AccessoryPicker-CX0hSsxn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-AK_wDS6r.js",
 "./assets/ArrangeTools-BRYGhp_p.js",
 "./assets/AssistantPanel-priRp4zk.js",
 "./assets/BackupPlace-CxXKQ-sH.js",
 "./assets/BallparkDialog-DBwJTgHk.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D9gCqMkg.js",
 "./assets/BuildSheets-2iX0jDls.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CBdXW6TS.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CbhpK8Ic.js",
 "./assets/CabinetDrawing-DM8wlZKo.js",
 "./assets/CabinetParts-CiGvryHI.js",
 "./assets/CadImport-D0UeZ6DC.js",
 "./assets/CarveDialog-COwQicUJ.js",
 "./assets/CheatSheet-DIw7DGBH.js",
 "./assets/CncPanel-B0wV6pht.js",
 "./assets/CncQuoteDialog-DCm-YWiQ.js",
 "./assets/CommandBox-BgdCjkQw.js",
 "./assets/CommunityPanel-BXa9vtuG.js",
 "./assets/CutListView-DT1P-X5u.js",
 "./assets/CutViewer-qWC9K-y6.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-J9OTviM6.js",
 "./assets/DrawingSet-DmpC1hAk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CKZcpRf2.js",
 "./assets/FeatureMenu-C96RqTQX.js",
 "./assets/FitDialog-B6Ti5KpZ.js",
 "./assets/FixtureCard-8aRz5vSF.js",
 "./assets/FridgePanelDialog-Cutmfgy6.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DvtIE52g.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Dyp3juO1.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-B1RjiN3S.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-rHHMtJJo.js",
 "./assets/JobDetailsBox-DAza9N14.js",
 "./assets/LabelSheets-D3wR3Oil.js",
 "./assets/MachineSetup-Bhbd2k12.js",
 "./assets/MatchOverlay-i8Qp8a4X.js",
 "./assets/MaterialSwap-Dn1LE-__.js",
 "./assets/MeasureRoom-Df-OSO9O.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C2dlszER.js",
 "./assets/MoneyViews-DQrQ66Gm.js",
 "./assets/NotComplete-Dptd59-g.js",
 "./assets/OrdersView-BgjzJwTV.js",
 "./assets/PartPicture-Ck6v1a7V.js",
 "./assets/PatternDialog-BK_TnMGr.js",
 "./assets/Photos-1JGeudaf.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Cm7x8fwl.js",
 "./assets/QuoteDialog-MK7iNvTU.js",
 "./assets/ReportDialog-B97iXJ-f.js",
 "./assets/RevisionsPanel-CHBd0CfD.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CbZ-myBk.js",
 "./assets/RoomPanel-BYmbT2SS.js",
 "./assets/RoomPlan-BRfwW6qF.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-k4SP1fJO.js",
 "./assets/SawPlanView-B52x42sJ.js",
 "./assets/SetUpCnc-CUgSfHrZ.js",
 "./assets/ShapeCard-Di5zO9Eh.js",
 "./assets/ShapeMark-DKc8o9K7.js",
 "./assets/ShopDrawingsDialog-7WzrIFl4.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-rMJEvxoy.js",
 "./assets/ShortcutSheet-VNj8DfUc.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D75yFu4J.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D-JzTO53.js",
 "./assets/TallDoorsDialog-hZf3pQko.js",
 "./assets/WallEditor-CEdC2Smw.js",
 "./assets/WallElevation-DFBZFIsu.js",
 "./assets/WeekView-BqKCoopQ.js",
 "./assets/WhatYouMake-C3mH4-Eb.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BE0G8RWP.js",
 "./assets/backupRun-9Tbsly__.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CsKTuCHb.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DqGYM1Rf.js",
 "./assets/change-order-CAAS4yLN.js",
 "./assets/changelog-VxqMXlvW.js",
 "./assets/cnc-Ba9Oi581.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C-6UjRGk.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BSMeNOt9.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-D-X5ssb_.js",
 "./assets/index-CQjaevoe.css",
 "./assets/index-CfY6IGNZ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DGsg5FTW.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-cGmxB3VR.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CCrwNQe4.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D2jTUPSP.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DjuMm6P-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-D7Ujb-KX.js",
 "./assets/price-uDQwn0gS.js",
 "./assets/priceBookStore-BcGEWkyf.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DZAA_SlP.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DWV-bID3.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-BU7240oy.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Co3Ye8BY.js",
 "./assets/syncRun-DTlWhOCh.js",
 "./assets/syncStatus-0fd7JdYm.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-JnbUevR_.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CTeBiy5A.js",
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
