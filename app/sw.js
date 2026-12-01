// CabinetCAD 0.6.73: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.73-15ad117a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-LHS6UMFx.js",
 "./assets/AccountPlace-k3HFVzTy.js",
 "./assets/AssistantPanel-BftBiUmr.js",
 "./assets/BackupPlace-CZ_kxlFS.js",
 "./assets/BallparkDialog-bJbZXHW7.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dm6eKNYu.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dgbg9fwn.js",
 "./assets/BuilderShell-DB2QIsxW.js",
 "./assets/BuilderShell-DtGPKepX.css",
 "./assets/BuildersPage-CNbuTFtL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C1UvOTTk.js",
 "./assets/CabinetDrawing-VKTD2b2o.js",
 "./assets/CabinetParts-BjsaAcGc.js",
 "./assets/CadImport-BT4OP2Ka.js",
 "./assets/CarveDialog-zfG0L5bJ.js",
 "./assets/CheatSheet-BuqiQ099.js",
 "./assets/CncPanel-DJCyw2RU.js",
 "./assets/CommandBox-DokNejLv.js",
 "./assets/CommunityPanel-BYB2-ZSw.js",
 "./assets/CutListView-BjJJn-xL.js",
 "./assets/CutViewer-BnJA6N8M.js",
 "./assets/DrawerBoxPage-BmTsXpp3.js",
 "./assets/DrawerBoxPage-DEWi7r_A.css",
 "./assets/DrawingSet-Cq65ni8z.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CF8hXhVC.js",
 "./assets/FeatureMenu-x-EQ1NLV.js",
 "./assets/FitDialog-BdQT5sfO.js",
 "./assets/FixtureCard-DbTShWPn.js",
 "./assets/FridgePanelDialog-BzE-sI7m.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_wfga2p.js",
 "./assets/HoodPage-BT3JAgRP.css",
 "./assets/HoodPage-DfMV7dZO.js",
 "./assets/HoodShapes-D_3QJ_Ma.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DLgMVCGK.js",
 "./assets/InteriorEditor-Dj-1eYoo.js",
 "./assets/JobDetailsBox-DmWEF5ko.js",
 "./assets/LabelSheets-Cv7DLrK1.js",
 "./assets/MachineSetup-aVHgnx1b.js",
 "./assets/MatchOverlay-GtgEzsK-.js",
 "./assets/MaterialSwap-rwDPfB2e.js",
 "./assets/MeasureRoom-CuR6TSAo.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-B-n45U0d.js",
 "./assets/NotComplete-DNCKrxfV.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-J--E8upS.js",
 "./assets/PartPicture-D9ZXbjyE.js",
 "./assets/PatternDialog-DfcHh07W.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CA8HTYmv.js",
 "./assets/PurchasePanel-CkNGNFvo.js",
 "./assets/QuoteDialog-CSxvG_QA.js",
 "./assets/ReportDialog-Biy-JXd9.js",
 "./assets/RevisionsPanel-Z0GKKjmP.js",
 "./assets/Room3D-BcnbG4a7.js",
 "./assets/RoomPanel-BgHF7Dwn.js",
 "./assets/RoomPlan-BuF9s8gG.js",
 "./assets/RunSheets-DmmZ-Jh0.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DHK1TDsA.js",
 "./assets/SetUpCnc-GPX43Kqu.js",
 "./assets/ShapeCard-CLBqdT07.js",
 "./assets/ShapeMark-B2B7iXDH.js",
 "./assets/ShopDrawingsDialog-DrlIUrEQ.js",
 "./assets/ShopFloor-B3CGWWmZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B-xjy-dU.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CwXSM4So.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BKe5ggDX.js",
 "./assets/TallDoorsDialog-C6OvC24z.js",
 "./assets/WallEditor-DSAfJKLJ.js",
 "./assets/WallElevation-BMleg9k7.js",
 "./assets/WeekView-BkKfCvG5.js",
 "./assets/WhatYouMake-CCnJu0Tg.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-HJUYPNzo.js",
 "./assets/backupRun-DGg4C404.js",
 "./assets/bad-spots-DrvGQDAn.js",
 "./assets/brep-NzivP4uk.js",
 "./assets/build-sheet-DTQ-EaCg.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BgxiquIG.js",
 "./assets/change-order-Bh1FtxxP.js",
 "./assets/changelog-Bz1fxTOG.js",
 "./assets/cnc-DTHDmvIz.js",
 "./assets/commands-DiaAAavf.js",
 "./assets/commands-Vi9NTIgR.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-CAcIzXGI.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DSgoojKc.js",
 "./assets/engine-C3RbHff6.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-D7387L8H.js",
 "./assets/gaps-CLgRyn2z.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-B71W3Ea6.js",
 "./assets/hoodParts-CL3AoGxN.js",
 "./assets/index-Bs4rax65.js",
 "./assets/index-CjegUHqb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Da1bsVPI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Y_rwk_Pm.js",
 "./assets/model-WXZMI0W8.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-B1LbQXJJ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-DvfLi1MH.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-DXEGqNQ5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DAFATi1F.js",
 "./assets/plugins-B6vkVSSq.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DLOdTJci.js",
 "./assets/price-book-CuZtcPYR.js",
 "./assets/priceBookStore-BEEkcTYZ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DEW6MUHW.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-Q0FK4uAa.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BKsgsfMh.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CtuZbm05.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DBxGE9ii.js",
 "./assets/sketchExport-DyPYK2GK.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BAo1ktmd.js",
 "./assets/syncRun-CJhV8MMN.js",
 "./assets/syncStatus-RPtrAH3E.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CghxGun_.js",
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
