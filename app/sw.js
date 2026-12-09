// CabinetCAD 0.7.111: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.111-1c218a60";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-HtwyPTIR.js",
 "./assets/AccessoryPicker-CoHG3RQg.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B1x5NgOq.js",
 "./assets/ArrangeTools-nQZbLU6t.js",
 "./assets/AssistantPanel-BOhJRkqe.js",
 "./assets/BackupPlace-Dwcbe24x.js",
 "./assets/BallparkDialog-DgqRXro5.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-xAZk7WwI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-sczHsPOW.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DTUsifht.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B6PD6DN0.js",
 "./assets/CabinetDrawing-C4Mz4jx-.js",
 "./assets/CabinetParts-CP2lxUuD.js",
 "./assets/CadImport-DIZPtObo.js",
 "./assets/CarveDialog-CigsKAkC.js",
 "./assets/CheatSheet-CMQ34NgP.js",
 "./assets/CncPanel-DsEswhT3.js",
 "./assets/CncQuoteDialog-C9yjTn8j.js",
 "./assets/CommandBox-TJT2gyaQ.js",
 "./assets/CommunityPanel-B1H37hHR.js",
 "./assets/CutListView-zB3n0ITB.js",
 "./assets/CutViewer-Cpn_OvUa.js",
 "./assets/DrawerBoxPage-B8T5vhMI.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-7gqy4ou-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Clg_R0yD.js",
 "./assets/FeatureMenu-4hUxyT80.js",
 "./assets/FitDialog-Y6jeBuZy.js",
 "./assets/FixtureCard-CYt3AXqy.js",
 "./assets/FridgePanelDialog-BEfT0eUh.js",
 "./assets/HardwarePicker-1YaEbFjx.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CAosWvVB.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-U5c-ICpw.js",
 "./assets/InteriorEditor-DaOMS625.js",
 "./assets/JobDetailsBox-k1B70NiS.js",
 "./assets/LabelSheets-CwlwpnmB.js",
 "./assets/MachineSetup-_IQmuzhN.js",
 "./assets/MatchOverlay-BCKdf7jg.js",
 "./assets/MaterialSwap-DWyXRb8w.js",
 "./assets/MeasureRoom-B17mGQAJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DIKkvhWI.js",
 "./assets/MoneyViews-ZPjsSIpQ.js",
 "./assets/NotComplete-C0PL-cNR.js",
 "./assets/OrdersView-DslyPU1s.js",
 "./assets/PartPicture-Dx-fSYVa.js",
 "./assets/PatternDialog-AAIgYLbg.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Do1b0bb2.js",
 "./assets/PurchasePanel-D6U1wLPt.js",
 "./assets/QuoteDialog-Cy3r4KA4.js",
 "./assets/ReportDialog-0E_hpYfq.js",
 "./assets/RevisionsPanel-CSQXuOTK.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D2CR33rk.js",
 "./assets/RoomPanel-D63Tybdl.js",
 "./assets/RoomPlan-D1q16DeV.js",
 "./assets/RunSheets-BR1BewiA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BZKvPu8B.js",
 "./assets/SetUpCnc-BkD6pUfl.js",
 "./assets/ShapeCard-Cx7LODtk.js",
 "./assets/ShapeMark-CV763ans.js",
 "./assets/ShopDrawingsDialog-PLkr8Rkf.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-r12IZjgj.js",
 "./assets/ShortcutSheet-CHuQJOH3.js",
 "./assets/SignOffDialog-BKSQ-dUv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-RemIPsf3.js",
 "./assets/TallDoorsDialog-CSrplrSf.js",
 "./assets/WallEditor-TrUsCLht.js",
 "./assets/WallElevation-D2YhUpb4.js",
 "./assets/WeekView-CON-DZgF.js",
 "./assets/WhatYouMake-DkokIbYB.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-wzIav4_O.js",
 "./assets/backupRun-CFENgR2U.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Bi17wX6b.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-aMWbKgmI.js",
 "./assets/change-order-BQwH5s9V.js",
 "./assets/changelog-BAUDsvvP.js",
 "./assets/cnc-BBhopm-D.js",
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
 "./assets/drawnStockNow-D3yE35wV.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BLqVubPO.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Crz2oh24.js",
 "./assets/index-HK_09wPx.css",
 "./assets/index-xN4WK-LP.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BNjB37-U.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Bi3zsYZ4.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DLEanTBK.js",
 "./assets/outlinesOut-BRwfBfVR.js",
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
 "./assets/plugins-DONwuU2j.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D-3N4RlO.js",
 "./assets/price-book-D_tDcIXl.js",
 "./assets/priceBookStore-CHPprL4x.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-QhW6D5gZ.js",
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
 "./assets/shopViews-CHL8EbDm.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BX855trk.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-0CflptAm.js",
 "./assets/syncRun-ozs5L0a2.js",
 "./assets/syncStatus-L5WvXdQU.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DA_xmbEg.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BGVPclG9.js",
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
