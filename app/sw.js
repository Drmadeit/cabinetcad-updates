// CabinetCAD 0.6.80: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.80-dc307239";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-BuXg8F36.js",
 "./assets/AccountPlace-DWjkeyNX.js",
 "./assets/AssistantPanel-DGYlQvq8.js",
 "./assets/BackupPlace-CbkTFzhe.js",
 "./assets/BallparkDialog-K9roos8n.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Y7fjv-3D.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DKo3aAKm.js",
 "./assets/BuilderShell--X_HqI8z.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-s5rCtXNk.js",
 "./assets/BuiltInDialog-Cmr_9Uk8.js",
 "./assets/CabinetDrawing-B2v2EGOO.js",
 "./assets/CabinetParts-D4lfjstV.js",
 "./assets/CadImport-lwycZ2rA.js",
 "./assets/CarveDialog-XP_hiEb6.js",
 "./assets/CheatSheet-CQyeU84k.js",
 "./assets/CncPanel-DuI0kH4v.js",
 "./assets/CommandBox-BxsQhnKF.js",
 "./assets/CommunityPanel-Cwn70X3j.js",
 "./assets/CutListView-vJPh5bDU.js",
 "./assets/CutViewer-DCGTP8d9.js",
 "./assets/DrawerBoxPage-CHDS7vGd.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CsoceecE.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BOECHwB3.js",
 "./assets/FeatureMenu-Df-JaSB0.js",
 "./assets/FitDialog-DqbnASde.js",
 "./assets/FixtureCard-Btd8clK2.js",
 "./assets/FridgePanelDialog-CyC-0e2n.js",
 "./assets/HardwarePicker-BRYqhIZ3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-A2Yen3UP.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-b73iUr3d.js",
 "./assets/InteriorEditor-BDkUk_aZ.js",
 "./assets/JobDetailsBox-B7bbG98N.js",
 "./assets/LabelSheets-C2R6hZpQ.js",
 "./assets/MachineSetup-W8UmOzmZ.js",
 "./assets/MatchOverlay-vskiRKh9.js",
 "./assets/MaterialSwap-B_bB3p-c.js",
 "./assets/MeasureRoom-CQfkt-nB.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-BiM860oW.js",
 "./assets/NotComplete-D9Nn42jj.js",
 "./assets/OrbitControls-L9hNTyn_.js",
 "./assets/OrdersView-rBIrTOly.js",
 "./assets/PartPicture-bysSgXWl.js",
 "./assets/PatternDialog-Dhac1q6Z.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-vg7KMB4_.js",
 "./assets/PurchasePanel-CGYUphiJ.js",
 "./assets/QuoteDialog--mydDCTO.js",
 "./assets/ReportDialog-nHbog6-d.js",
 "./assets/RevisionsPanel-DLVmwFq6.js",
 "./assets/Room3D-2wC7NmX0.js",
 "./assets/RoomPanel-CEKCNKQE.js",
 "./assets/RoomPlan-Dve87euq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-oNVrrJiP.js",
 "./assets/SawPlanView-DD3uSaIF.js",
 "./assets/SetUpCnc-DwTjLTli.js",
 "./assets/ShapeCard-CJIeYL4o.js",
 "./assets/ShapeMark-Cg6FKzjW.js",
 "./assets/ShopDrawingsDialog-tHLGtU8P.js",
 "./assets/ShopFloor-IP_1eMbg.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-IY2Pkc1P.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DZcmLWpo.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BKZK2x0l.js",
 "./assets/TallDoorsDialog-BmJ514oo.js",
 "./assets/WallEditor-CnUC3G0A.js",
 "./assets/WallElevation-CavqGxcn.js",
 "./assets/WeekView-CE2ZWQ5p.js",
 "./assets/WhatYouMake-BCrsiQR3.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-x03WaSnZ.js",
 "./assets/backupRun-C4aP8756.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-POEckrLa.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BxDH96bh.js",
 "./assets/change-order-CZwmIPPK.js",
 "./assets/changelog-Bn91cChr.js",
 "./assets/cnc-Yi5KBWWa.js",
 "./assets/commands-76T_ztsr.js",
 "./assets/commands-IQkzO8B-.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BXZzRzWE.js",
 "./assets/detail-D01tHflb.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BcnGq1yq.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-Dg6lfRqw.js",
 "./assets/index-B3ppTkhV.js",
 "./assets/index-CEvc1BvE.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BAam9Ck6.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-kTitq-ws.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DJcvSG_x.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-n6CSCFan.js",
 "./assets/pattern-IOHtuC3y.js",
 "./assets/photos-BB7UrEhG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BgoykvaQ.js",
 "./assets/plugins-BgSQccNM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CjtoIxVX.js",
 "./assets/price-book-qxnFJfTJ.js",
 "./assets/priceBookStore-BIk208ZI.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BV1WOYLG.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-u2GACT1-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Bftx7brx.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-C2RaviHS.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-DsDIHm1u.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DiwBuyg9.js",
 "./assets/syncRun-BU8kLlOG.js",
 "./assets/syncStatus-DUGyp0gu.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Cs2DswKg.js",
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
