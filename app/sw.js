// CabinetCAD 0.7.250: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.250-10a8830e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-XbisLPpA.js",
 "./assets/AccessoryPicker-ElBbUzRL.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bh0TCnGR.js",
 "./assets/ArrangeTools-CvF1B9vo.js",
 "./assets/AssistantPanel-Dib3z31b.js",
 "./assets/BackupPlace-DqtiLkC7.js",
 "./assets/BallparkDialog-DtKTNEGe.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CYdSuqZT.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-TeilR44h.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-keFC0Rdg.js",
 "./assets/BuiltInDialog-BiH3HPI1.js",
 "./assets/CabinetDrawing-BpgYqzYq.js",
 "./assets/CabinetParts-D2kN0GHv.js",
 "./assets/CadImport-hqFGm5jq.js",
 "./assets/CarveDialog-BDDvNbg4.js",
 "./assets/CheatSheet-Cwqyn-Ig.js",
 "./assets/CncPanel-Bn8aKss5.js",
 "./assets/CncQuoteDialog-Bkbl7WVO.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CUxC7U6a.js",
 "./assets/CommandBox-DrueH-eu.js",
 "./assets/CommunityPanel-swslo5Ze.js",
 "./assets/CutListView-CHXtwvS8.js",
 "./assets/CutViewer-DYHAGDwT.js",
 "./assets/DrawerBoxPage-UmeeVZnK.js",
 "./assets/DrawingSet-CYT6k8Yv.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DwaL8NJY.js",
 "./assets/FeatureMenu-Dtnr7jSa.js",
 "./assets/FitDialog-B8f_2t2o.js",
 "./assets/FixtureCard-Dp0UzA29.js",
 "./assets/FridgePanelDialog-DDsdOJou.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-hUyDt5Zb.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DVqHDk6W.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BfAXzqpX.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CtN_xqPW.js",
 "./assets/JobDetailsBox-54DXLj4Z.js",
 "./assets/LabelSheets-D_kHCft5.js",
 "./assets/MachineSetup-_Jdy8GNw.js",
 "./assets/MatchOverlay-WG9YkGuD.js",
 "./assets/MaterialSwap-BjyWawsx.js",
 "./assets/MeasureRoom-Dcn0Xpfn.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BMmDpRRi.js",
 "./assets/MoneyViews-5s-m5JZW.js",
 "./assets/NotComplete-BhJphDBA.js",
 "./assets/OrdersView-5bi0m4aw.js",
 "./assets/PartPicture-DAH_yvqK.js",
 "./assets/PatternDialog-D6ZT5vKR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-NjX_K7Be.js",
 "./assets/PurchasePanel-tZttVOcH.js",
 "./assets/QuoteDialog-ygYaGV7w.js",
 "./assets/ReportDialog-DudQvD4v.js",
 "./assets/RevisionsPanel-uS8jg-tj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-eH56Fs8W.js",
 "./assets/RoomPanel-7XeZbZW-.js",
 "./assets/RoomPlan-BupEbVcG.js",
 "./assets/RunSheets-CasHryU_.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Duo0Uvdq.js",
 "./assets/SetUpCnc-Dq3lMBlf.js",
 "./assets/ShapeCard-DdT3ea0L.js",
 "./assets/ShapeMark-CyL2yaLA.js",
 "./assets/ShopDrawingsDialog-BkLR5CBt.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-y5nvHu_l.js",
 "./assets/ShortcutSheet-C-zAPjZ1.js",
 "./assets/SignOffDialog-Bmd3ukKi.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet--t5EJXh7.js",
 "./assets/TallDoorsDialog-B85uCB7M.js",
 "./assets/WallEditor-Bj9bLnWG.js",
 "./assets/WallElevation-CNd5S2Gi.js",
 "./assets/WeekView-VZhgEuih.js",
 "./assets/WhatYouMake-DZb2RZdY.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cu0x-BoX.js",
 "./assets/backupRun-BHkHB6IT.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BUPdMP_G.js",
 "./assets/change-order-DhwqHMxC.js",
 "./assets/changelog-CHeyuu9k.js",
 "./assets/cnc-DGUopkdc.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B0AsLbnb.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BexSnXOK.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DM1AyATN.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-CRvtMlAl.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BCqlsCN0.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DAy49Mgf.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CcGrdUgM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BJxemuoe.js",
 "./assets/price-book-DqDDn1Dk.js",
 "./assets/priceBookStore-CiYmwF9W.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D2CNx73f.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-DL4eZ-hf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B_U120zS.js",
 "./assets/syncRun-j1Zof52A.js",
 "./assets/syncStatus-CsstmkDJ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DmYwKPAc.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-COTvyNb5.js",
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
