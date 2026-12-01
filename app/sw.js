// CabinetCAD 0.6.83: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.83-0d408c9d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-ClpyepOZ.js",
 "./assets/AccountPlace-ws--vMXx.js",
 "./assets/ArrangeTools-DniQev0W.js",
 "./assets/AssistantPanel-qZ3jyGV0.js",
 "./assets/BackupPlace-Ccjwc3EL.js",
 "./assets/BallparkDialog-B5y-MfSP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BnIHkRxf.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DoSIwBLL.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-CPEE-gWi.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CHAJXNP7.js",
 "./assets/CabinetDrawing-V-NtXGeE.js",
 "./assets/CabinetParts-DxCeWaI0.js",
 "./assets/CadImport-UbCp235e.js",
 "./assets/CarveDialog-BZy-77vB.js",
 "./assets/CheatSheet-BQHW9ZvW.js",
 "./assets/CncPanel-Br0zLPDr.js",
 "./assets/CommandBox-CwFYyxku.js",
 "./assets/CommunityPanel-CdXaDPeS.js",
 "./assets/CutListView-CEHoWGCK.js",
 "./assets/CutViewer-Dhzz3lXt.js",
 "./assets/DrawerBoxPage-BTnisHT4.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-JEvhoU9n.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bl35iStw.js",
 "./assets/FeatureMenu-M5thXxhq.js",
 "./assets/FitDialog-C3LsRA4P.js",
 "./assets/FixtureCard-BHgUEzDB.js",
 "./assets/FridgePanelDialog-DH6dHmxz.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-ChudKdck.js",
 "./assets/HoodPage--wHXY7Zp.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cak7Gzfi.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C_fOurCJ.js",
 "./assets/JobDetailsBox-Cm4VMGaG.js",
 "./assets/LabelSheets-DcrvMfNm.js",
 "./assets/MachineSetup-D38q0qB5.js",
 "./assets/MatchOverlay-DGT3_n-1.js",
 "./assets/MaterialSwap-DfTGhqgg.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-r21RlbWJ.js",
 "./assets/MoneyViews-B0-wfTMK.js",
 "./assets/NotComplete-DHCo1gFz.js",
 "./assets/OrdersView-BsVps9K5.js",
 "./assets/PartPicture-CBJtIDGB.js",
 "./assets/PatternDialog-B-YsOhI6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DE_vgC7q.js",
 "./assets/PurchasePanel-DGe6kJiZ.js",
 "./assets/QuoteDialog-BWetNNCp.js",
 "./assets/ReportDialog-DQwy631F.js",
 "./assets/RevisionsPanel-8Cn1kw6t.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DqGUGksy.js",
 "./assets/RoomPanel-IdUIvV_G.js",
 "./assets/RoomPlan-DSynZKv_.js",
 "./assets/RunSheets-ChInvaK6.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DKqBc-h0.js",
 "./assets/SetUpCnc-DXhFLRPY.js",
 "./assets/ShapeCard-DJtVqk2J.js",
 "./assets/ShapeMark-CC-wNGPO.js",
 "./assets/ShopDrawingsDialog-Bzilm-_S.js",
 "./assets/ShopFloor-BNePZw10.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B9mBABpS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D8sXhFHb.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BaF6YSp-.js",
 "./assets/TallDoorsDialog-H-rCFRmY.js",
 "./assets/WallEditor-CO8SfclW.js",
 "./assets/WallElevation-D4eZuz0N.js",
 "./assets/WeekView-Bff83YnL.js",
 "./assets/WhatYouMake-D1ywoAu4.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BGEBFoiw.js",
 "./assets/backupRun-DpckHQkA.js",
 "./assets/bad-spots-S32ZHUPr.js",
 "./assets/brep-CPOQBCIv.js",
 "./assets/build-sheet-Dt-doiqS.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CunFjUbz.js",
 "./assets/change-order-Cxq1j806.js",
 "./assets/changelog-Ctt_7Jnw.js",
 "./assets/cnc-C6v2JZF2.js",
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
 "./assets/drawnStockNow-VivO7AcM.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-BcpbvhsK.js",
 "./assets/index-BBXNsgGl.js",
 "./assets/index-DFI0JJTE.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BZ247mtB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-9a1wzOy7.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CVJDGVTd.js",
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
 "./assets/plugins-uC35lh85.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DDIH8TIa.js",
 "./assets/price-book-DRSo0oI4.js",
 "./assets/priceBookStore-DSITOfId.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BDFmXtup.js",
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
 "./assets/shopViews-C-nW6unC.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Mt_Hy18X.js",
 "./assets/sketchExport-dz8z9oZn.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CspsCA9v.js",
 "./assets/syncRun-DZQovAxz.js",
 "./assets/syncStatus-CfDk38QB.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DdWGVsMp.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C5YFW6fk.js",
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
