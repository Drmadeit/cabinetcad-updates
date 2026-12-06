// CabinetCAD 0.7.37: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.37-51a93f7a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CFCeFytd.js",
 "./assets/AccessoryPicker-BCsywjIT.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CtD4plDi.js",
 "./assets/ArrangeTools-CK22EIEE.js",
 "./assets/AssistantPanel-05leh6xq.js",
 "./assets/BackupPlace-DeLJqnXj.js",
 "./assets/BallparkDialog-Bg7MoqS7.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Cw1j1h7w.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-IdUR_mCL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CXVYAhzv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DBx0fY7m.js",
 "./assets/CabinetDrawing-D_lNT7Oi.js",
 "./assets/CabinetParts-DplYglPM.js",
 "./assets/CadImport-BZSOx31m.js",
 "./assets/CarveDialog-DDwVw6Kd.js",
 "./assets/CheatSheet-Bh0jQp5C.js",
 "./assets/CncPanel-B4R3gL1d.js",
 "./assets/CncQuoteDialog-BKWMziEp.js",
 "./assets/CommandBox-DIO7HTMC.js",
 "./assets/CommunityPanel-Yl2v5u0P.js",
 "./assets/CutListView-E3WzAI7I.js",
 "./assets/CutViewer-CojP9NyJ.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-GkAzNmmk.js",
 "./assets/DrawingSet-B7VEnOSk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DHVG7F0a.js",
 "./assets/FeatureMenu-C5eJqpJh.js",
 "./assets/FitDialog-BlbYfyms.js",
 "./assets/FixtureCard-DqDNBvr6.js",
 "./assets/FridgePanelDialog-b2XRxMH6.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-kB7JU2nI.js",
 "./assets/HoodPage-B1An8yyN.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-CbFm6ByQ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-3S_1r_sD.js",
 "./assets/JobDetailsBox-CMT5hfSL.js",
 "./assets/LabelSheets-DVbhEmo_.js",
 "./assets/MachineSetup-D9Ki-YLb.js",
 "./assets/MatchOverlay-Ci23ITrQ.js",
 "./assets/MaterialSwap-265X_CqL.js",
 "./assets/MeasureRoom-BqHb8mcO.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C1q9evGb.js",
 "./assets/MoneyViews-yaKA4HN_.js",
 "./assets/NotComplete-Iz-0RfDQ.js",
 "./assets/OrdersView-X_JVoH8W.js",
 "./assets/PartPicture-DLzNlaLN.js",
 "./assets/PatternDialog-x-y3S_An.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CpByj6Ik.js",
 "./assets/PurchasePanel-l-saVzjV.js",
 "./assets/QuoteDialog-CQYPfSyw.js",
 "./assets/ReportDialog-DEeeRcge.js",
 "./assets/RevisionsPanel-Wd61qrWC.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C9OiBb_z.js",
 "./assets/RoomPanel-CwUDw7HZ.js",
 "./assets/RoomPlan-Cc48opPq.js",
 "./assets/RunSheets-CqWt0l0o.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BSmTMwCB.js",
 "./assets/SetUpCnc-jLENB5Nz.js",
 "./assets/ShapeCard-DoIIg_CE.js",
 "./assets/ShapeMark-D9pxnkhq.js",
 "./assets/ShopDrawingsDialog-DlL_oBzM.js",
 "./assets/ShopFloor-CLkQS6lU.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-D8l1UNJH.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-vnPWUSKC.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CRRo9KVO.js",
 "./assets/TallDoorsDialog-BNCLvjCz.js",
 "./assets/WallEditor-UWIlF3UZ.js",
 "./assets/WallElevation-CihdO9-y.js",
 "./assets/WeekView-BBfeEDjG.js",
 "./assets/WhatYouMake-BnQcnVHh.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Bfp5eT5n.js",
 "./assets/backupRun-CTGAqD9k.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CxvTCzDW.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-mxqhrxvp.js",
 "./assets/change-order-CQe4CiJG.js",
 "./assets/changelog-CAZtP8kb.js",
 "./assets/cnc-BgCjuWlg.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CZM_4GeE.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DmRR7fjO.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BWYsvKh4.js",
 "./assets/index-CEfnGGeD.js",
 "./assets/index-CnsU26oS.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-W5bsrHSv.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BIcQ4Osf.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D0FEuLAA.js",
 "./assets/outlinesOut-BBZbvZtN.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-OPUATV9_.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B04q-MU6.js",
 "./assets/price-book-BS1gJuSl.js",
 "./assets/priceBookStore-Ce8aDacE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CypUc9Vd.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DAkxB2Er.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-Bts5DUhO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-IJFW54iC.js",
 "./assets/syncRun-BtiGSNJs.js",
 "./assets/syncStatus-CfIQnVnE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Br2AzaND.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CohYTwSx.js",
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
