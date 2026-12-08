// CabinetCAD 0.7.89: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.89-c1df13b4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-By2YsdkQ.js",
 "./assets/AccessoryPicker-B7jQh_OQ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CAQ6XpMD.js",
 "./assets/ArrangeTools-Buc6Y4JG.js",
 "./assets/AssistantPanel-gIDlS5ux.js",
 "./assets/BackupPlace-6W3lbALR.js",
 "./assets/BallparkDialog-CC1u6Fgx.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CyN1mjJO.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DfYjVx8G.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BBmyBfW4.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BkIprYID.js",
 "./assets/CabinetDrawing-ZYEaRKCQ.js",
 "./assets/CabinetParts-DKMA_LMO.js",
 "./assets/CadImport-BLhOGSMm.js",
 "./assets/CarveDialog-n_NCQ1Gw.js",
 "./assets/CheatSheet-DDTbuA-3.js",
 "./assets/CncPanel-FqL9pbWr.js",
 "./assets/CncQuoteDialog-DZAVMBwp.js",
 "./assets/CommandBox-dWo6c_MB.js",
 "./assets/CommunityPanel-CLDWLttc.js",
 "./assets/CutListView-DJeYlgw-.js",
 "./assets/CutViewer-C1hJCOrG.js",
 "./assets/DrawerBoxPage-BSzJNDIq.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-Cp9PJm5e.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CfZd6MVP.js",
 "./assets/FeatureMenu-uC4T750f.js",
 "./assets/FitDialog-D50NNwdr.js",
 "./assets/FixtureCard-B-Xts6sp.js",
 "./assets/FridgePanelDialog-DFFiA54D.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DN3934UJ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DtmkSJSw.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CrJUdrEn.js",
 "./assets/InteriorEditor-Cf0Afl0M.js",
 "./assets/JobDetailsBox-DCOdM5Zt.js",
 "./assets/LabelSheets-C182Us6D.js",
 "./assets/MachineSetup-NMyi_YR7.js",
 "./assets/MatchOverlay-CCPnR2bn.js",
 "./assets/MaterialSwap-BSVt22vX.js",
 "./assets/MeasureRoom-CKE-b1wm.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-xSsx9FMb.js",
 "./assets/MoneyViews-BpVI-WTd.js",
 "./assets/NotComplete-HvQtQHG9.js",
 "./assets/OrdersView-BOeERytO.js",
 "./assets/PartPicture-CSChqKuT.js",
 "./assets/PatternDialog-RYzjem4w.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D4n1b_aW.js",
 "./assets/PurchasePanel-C4iMU3f1.js",
 "./assets/QuoteDialog-OCMQ6P7Y.js",
 "./assets/ReportDialog-BUMXZYti.js",
 "./assets/RevisionsPanel-D2XthYnF.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bs9_hJyi.js",
 "./assets/RoomPanel-DzKCwkfP.js",
 "./assets/RoomPlan-mJ0iEYsG.js",
 "./assets/RunSheets-C9gIPZ8n.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView--sUW03TT.js",
 "./assets/SetUpCnc-BEuHOchn.js",
 "./assets/ShapeCard-CGtBmLai.js",
 "./assets/ShapeMark-BySodwIt.js",
 "./assets/ShopDrawingsDialog-FoiWIPXQ.js",
 "./assets/ShopFloor-Cgfbr0ag.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CboXYFUH.js",
 "./assets/SignOffDialog-5gcoF7Im.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DgobXGHd.js",
 "./assets/TallDoorsDialog-Dc0HEH5-.js",
 "./assets/WallEditor-BRNwQGrr.js",
 "./assets/WallElevation-DsA_TSi3.js",
 "./assets/WeekView-B5lHTrb0.js",
 "./assets/WhatYouMake-EcLZanum.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DrJYM3rd.js",
 "./assets/backupRun-aexp9JcS.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-DrTfbhJN.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DV7_xKBD.js",
 "./assets/change-order-BFUY5bpX.js",
 "./assets/changelog-DA8fWNzw.js",
 "./assets/cnc-D5NlkpDm.js",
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
 "./assets/drawnStockNow-DMlL8o2L.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D5Ste9c8.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-CawlwTHV.js",
 "./assets/index-C7S4jstT.js",
 "./assets/index-duPOP23_.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BJvHNHlP.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DUTBJEwO.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-f_2rQ63a.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CbLmhfqb.js",
 "./assets/outlinesOut-B2yU2tg8.js",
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
 "./assets/plugins-DpDCkCGp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Cx-y2gg-.js",
 "./assets/price-book-eVFFZiuJ.js",
 "./assets/priceBookStore-XNmFU65C.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-SlvNs2ET.js",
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
 "./assets/shopViews-C1ZtRLBk.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DyKHXXYF.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DqjRU03H.js",
 "./assets/syncRun-DjIgnlUh.js",
 "./assets/syncStatus-DNBUhFzb.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BpThDsx_.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BfPIs5Pu.js",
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
