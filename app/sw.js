// CabinetCAD 0.7.264: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.264-7a8bc968";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CL_mukLs.js",
 "./assets/AccessoryPicker-CnNFH2xd.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DkhVcOeZ.js",
 "./assets/ArrangeTools-CjNEM6XW.js",
 "./assets/AssistantPanel-CcocyR3P.js",
 "./assets/BackupPlace-DVL3_Eq3.js",
 "./assets/BallparkDialog-BcbXmqlX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CjQurjth.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D-p9ZjwR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CC6nvR2a.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DYIR4gLy.js",
 "./assets/CabinetDrawing-vvV2o2TL.js",
 "./assets/CabinetParts-DvXEOI6e.js",
 "./assets/CadImport-B_en3Jhe.js",
 "./assets/CarveDialog-Bq79EGYk.js",
 "./assets/CheatSheet-ai5q1kPF.js",
 "./assets/CncPanel-BWJy7q6D.js",
 "./assets/CncQuoteDialog-gzIi6ndE.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BGCI8EJl.js",
 "./assets/CommandBox-BUOcVWgh.js",
 "./assets/CommunityPanel-GmFVZJVH.js",
 "./assets/CutListView-CgpJEN-1.js",
 "./assets/CutViewer-BqbGXXMs.js",
 "./assets/DrawerBoxPage-CHdXxdSS.js",
 "./assets/DrawingSet-ChLcNpre.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CvRY9PG9.js",
 "./assets/FeatureMenu-BX89-Mme.js",
 "./assets/FitDialog-DRl4oUwK.js",
 "./assets/FixtureCard-B6p-YvKB.js",
 "./assets/FridgePanelDialog--ut5jFLM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cd0-LwO8.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-LBJakvkE.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DrklgVOh.js",
 "./assets/InteriorEditor-DSqViu9w.js",
 "./assets/JobDetailsBox-D9txSNoX.js",
 "./assets/LabelSheets-LdGVcrGm.js",
 "./assets/MachineSetup-BzoC1CZ3.js",
 "./assets/MatchOverlay-CUJcNuGK.js",
 "./assets/MaterialSwap-CfoVNU5Y.js",
 "./assets/MeasureRoom-2uf0RjiZ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-H6Xewz5t.js",
 "./assets/MoneyViews-B0rKU6qN.js",
 "./assets/NotComplete-CEUceuSa.js",
 "./assets/OrdersView-TWLF3YI6.js",
 "./assets/PartPicture-BjKApNV2.js",
 "./assets/PatternDialog-Soq-MCHL.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bp8KdUMl.js",
 "./assets/PurchasePanel-B3iYKr7s.js",
 "./assets/QuoteDialog-DsWt_3wv.js",
 "./assets/ReportDialog-B3vYZV43.js",
 "./assets/RevisionsPanel-BgfYSKjm.js",
 "./assets/Room3D-BMHASclb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-m_0qlTms.js",
 "./assets/RoomPlan-DebI-NNQ.js",
 "./assets/RunSheets-CxxdIjcJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-QYGDne2Z.js",
 "./assets/SetUpCnc-eqiJm2pN.js",
 "./assets/ShapeCard-oERtkTC-.js",
 "./assets/ShapeMark-UxSQ7O5j.js",
 "./assets/ShopDrawingsDialog-CXT5iOi3.js",
 "./assets/ShopFloor-7fRiXYbj.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-RkXGEw5F.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DT_IFfMb.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-VzQj05Wa.js",
 "./assets/TallDoorsDialog-DChAVxMX.js",
 "./assets/WallEditor-CGvXmm0W.js",
 "./assets/WallElevation-BL96fuYO.js",
 "./assets/WeekView-BHpovpFw.js",
 "./assets/WhatYouMake-D97McMe0.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-IMj1vSUj.js",
 "./assets/backupRun-DZTNDyWi.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dlr2Rnnv.js",
 "./assets/change-order-SBtHPnbK.js",
 "./assets/changelog-DKJID25d.js",
 "./assets/cnc-DH3wb4ri.js",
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
 "./assets/drawnStockNow-CNx7Ep6v.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Coij59l8.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-YCNz_o6F.js",
 "./assets/index-BBr1geiN.js",
 "./assets/index-CP_h3-xh.css",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Di14ad31.js",
 "./assets/outlinesOut-BjMSb_0t.js",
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
 "./assets/plugins-Brx7zSKA.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CMJ8coiz.js",
 "./assets/price-book-Crk50u3C.js",
 "./assets/priceBookStore-xNp434ZS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B48mU9Il.js",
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
 "./assets/sketchExport-J9fbQNNO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-dKpuqdkw.js",
 "./assets/syncRun-3Z6qiR1-.js",
 "./assets/syncStatus-CYJlXk0h.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-0snigqYs.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-ByQZPZbu.js",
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
