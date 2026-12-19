// CabinetCAD 0.7.267: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.267-63f61fe0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BVB_2Wwa.js",
 "./assets/AccessoryPicker-CWcgPyI4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DJtTy2rX.js",
 "./assets/ArrangeTools-Bl6H9MJL.js",
 "./assets/AssistantPanel-CXaNWpKs.js",
 "./assets/BackupPlace-Ct5hW_Qz.js",
 "./assets/BallparkDialog--5l0v5SY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DKp63nL0.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C5bRWnjO.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-w7Af7YY0.js",
 "./assets/BuiltInDialog-DFY5O-7Q.js",
 "./assets/CabinetDrawing-D04xGO6f.js",
 "./assets/CabinetParts-C9G2-ddH.js",
 "./assets/CadImport-CrdmyLL6.js",
 "./assets/CarveDialog-BKCiGGF8.js",
 "./assets/CheatSheet-DCDQzv9G.js",
 "./assets/CncPanel-yqWU7-nB.js",
 "./assets/CncQuoteDialog-DdMbxusc.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cx6aHE1h.js",
 "./assets/CommandBox-ftxQu9Di.js",
 "./assets/CommunityPanel-QXH86LIS.js",
 "./assets/CutListView-B5y1Zu1o.js",
 "./assets/CutViewer-3ExLIufK.js",
 "./assets/DrawerBoxPage-B7tjUbU5.js",
 "./assets/DrawingSet-Bc8oyzGn.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C1WC7TwK.js",
 "./assets/FeatureMenu-3I7-nQmd.js",
 "./assets/FitDialog-CGOuLS-n.js",
 "./assets/FixtureCard-BOpJekJA.js",
 "./assets/FridgePanelDialog-DZ9h0Nbn.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CS3jAVk9.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DNDxi8AA.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D5k22upa.js",
 "./assets/InteriorEditor-_Nb5Iwh1.js",
 "./assets/JobDetailsBox-DV9BC02J.js",
 "./assets/LabelSheets-HkOOa6Zh.js",
 "./assets/MachineSetup-gFNd8Yx4.js",
 "./assets/MatchOverlay-1By8Wqas.js",
 "./assets/MaterialSwap-BRFAlrep.js",
 "./assets/MeasureRoom-CXBAJPzv.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BGZdyi7M.js",
 "./assets/MoneyViews-8nkm_UVJ.js",
 "./assets/NotComplete-CRUFGYgs.js",
 "./assets/OrdersView-Bu-CfpYV.js",
 "./assets/PartPicture-BIBcPe1X.js",
 "./assets/PatternDialog-GljxzGn4.js",
 "./assets/Photos-2W-0L8Vf.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-IUJXq3Vm.js",
 "./assets/QuoteDialog-BWXqO7q2.js",
 "./assets/ReportDialog-Ci9shhyr.js",
 "./assets/RevisionsPanel-BTub4ICN.js",
 "./assets/Room3D-B21GscoO.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CkjwrIBY.js",
 "./assets/RoomPlan-C85yeryf.js",
 "./assets/RunSheets-B6UMAiEO.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DwXK4UbG.js",
 "./assets/SetUpCnc-DKBwABiy.js",
 "./assets/ShapeCard-8UyfUxoy.js",
 "./assets/ShapeMark-DAyWdrQI.js",
 "./assets/ShopDrawingsDialog-DPD7pKIg.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C_2uUX64.js",
 "./assets/ShortcutSheet-CvR84MhQ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-pInjd_pV.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-nryw5PKm.js",
 "./assets/TallDoorsDialog-Cu4vLIlg.js",
 "./assets/WallEditor-DHnryqOw.js",
 "./assets/WallElevation-C2tsGtI-.js",
 "./assets/WeekView-D2hLtpYb.js",
 "./assets/WhatYouMake-DFmRqP31.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-B_G2h2gi.js",
 "./assets/backupRun-DI-0g5Hb.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-q-tpsqk5.js",
 "./assets/change-order-D9oPT0mz.js",
 "./assets/changelog-meSZJxkG.js",
 "./assets/cnc-DJn0kxln.js",
 "./assets/commands-CJy6pniI.js",
 "./assets/commands-Co1dOQIK.js",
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
 "./assets/drawnStockNow-DkrN5_ZU.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bmcz18ch.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cxgecnq3.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-wAQdRhfK.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D5deQ4c3.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CsGLR7tI.js",
 "./assets/outlinesOut-BJzOALkU.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-B7uku6xo.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book--349nOMR.js",
 "./assets/price-yWjJPMes.js",
 "./assets/priceBookStore-CHzTpygC.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BG4LKW4O.js",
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
 "./assets/sketchExport-CKP_Ar1U.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BSqKsBem.js",
 "./assets/syncRun-B-h2doN3.js",
 "./assets/syncStatus-D9pO0knz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Zksbxd6h.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BIMeqV9N.js",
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
