// CabinetCAD 0.7.108: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.108-200cdb08";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DgTwHPJO.js",
 "./assets/AccessoryPicker-C6FIXzpA.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Djo5UgZs.js",
 "./assets/ArrangeTools-DOxTHHVf.js",
 "./assets/AssistantPanel-BtF5Mzqg.js",
 "./assets/BackupPlace-LRqvwWd-.js",
 "./assets/BallparkDialog-gDoPND5I.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BngcitQ9.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DV0G9omc.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-B7MSatgy.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BcowY1TZ.js",
 "./assets/CabinetDrawing-CYPqMuFR.js",
 "./assets/CabinetParts-8arLi9tj.js",
 "./assets/CadImport-k9pvA1U1.js",
 "./assets/CarveDialog-C5YTT8-X.js",
 "./assets/CheatSheet-CrYuhJHZ.js",
 "./assets/CncPanel-B-7HKBvr.js",
 "./assets/CncQuoteDialog-YL1ynF3I.js",
 "./assets/CommandBox-DBw0TYtB.js",
 "./assets/CommunityPanel-BLiZOgbD.js",
 "./assets/CutListView-CAEZzYE2.js",
 "./assets/CutViewer-Ca2viFXT.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-SfvxGPCl.js",
 "./assets/DrawingSet-N_fvP9cq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-r_Kfgfnu.js",
 "./assets/FeatureMenu-nUMhcY_Z.js",
 "./assets/FitDialog-CEqAnxT7.js",
 "./assets/FixtureCard-BI0XhmLv.js",
 "./assets/FridgePanelDialog-DWybHxjf.js",
 "./assets/HardwarePicker-BMuWHvc3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-ClAs8m_p.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BrE6zq4N.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-bnDQOHSS.js",
 "./assets/JobDetailsBox-DwMjNTsJ.js",
 "./assets/LabelSheets-DkzBIhbV.js",
 "./assets/MachineSetup-Psuhy39z.js",
 "./assets/MatchOverlay-AsLVbLG_.js",
 "./assets/MaterialSwap-mPNV18FW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-xFtqKjuI.js",
 "./assets/Model3D-CIVB97hV.js",
 "./assets/MoneyViews-DSWM1Frn.js",
 "./assets/NotComplete-BrkaNXAg.js",
 "./assets/OrdersView-Biro2C7w.js",
 "./assets/PartPicture-Ba5v8D9c.js",
 "./assets/PatternDialog-B4O5fv9t.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DVOjM2vW.js",
 "./assets/PurchasePanel-CsIcQjng.js",
 "./assets/QuoteDialog-DQBTxyTS.js",
 "./assets/ReportDialog-GfoxgHQD.js",
 "./assets/RevisionsPanel-Bp7kZbgj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BbDw-BVK.js",
 "./assets/RoomPanel-B7k7PALT.js",
 "./assets/RoomPlan-Do3N5vUK.js",
 "./assets/RunSheets-BxWzbRiw.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-NRdW2Kug.js",
 "./assets/SetUpCnc-te5XaLRH.js",
 "./assets/ShapeCard-ouJCMuwv.js",
 "./assets/ShapeMark-C2YMac2k.js",
 "./assets/ShopDrawingsDialog-BaN8eHsN.js",
 "./assets/ShopFloor-Duj2xE5X.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Z4_UwElk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C6qAMAPG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-QI1f09vk.js",
 "./assets/TallDoorsDialog-CqXBjDwc.js",
 "./assets/WallEditor-Dho37Q2k.js",
 "./assets/WallElevation-CNQMzvMK.js",
 "./assets/WeekView-Bq5HsBMq.js",
 "./assets/WhatYouMake-C_sdTn-e.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Bc03l2LC.js",
 "./assets/backupRun-Bkp6yrn1.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Co7lMK0O.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DJBxJl0J.js",
 "./assets/change-order-BYmt-FQl.js",
 "./assets/changelog-B0pldZmB.js",
 "./assets/cnc-CRvZpt-T.js",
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
 "./assets/drawnStockNow-BvTkA76C.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DYK3e8IQ.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Cx9NTJs5.js",
 "./assets/index-BJkDdC49.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-eDZMluER.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-C98E528f.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DdVSe5TY.js",
 "./assets/outlinesOut-CW7BkQ15.js",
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
 "./assets/plugins-K4pyU8Pm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DPFlp4no.js",
 "./assets/price-book-_5VMEZVy.js",
 "./assets/priceBookStore-xB2ih2Fi.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CBHCHOFs.js",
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
 "./assets/shopViews-Bs-tc3bJ.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BEOuUgKM.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DltathLu.js",
 "./assets/syncRun-C7_cGMlZ.js",
 "./assets/syncStatus-CxxS6nnv.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BMaQPHM2.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-ehHkVWAo.js",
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
