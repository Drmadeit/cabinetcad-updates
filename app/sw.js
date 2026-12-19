// CabinetCAD 0.7.279: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.279-14865281";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-ChGZJFSl.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-z2jzLlfr.js",
 "./assets/AccountPlace-Sh898lhI.js",
 "./assets/ArrangeTools-URHgOXvL.js",
 "./assets/AssistantPanel-BpuKNZoN.js",
 "./assets/BackupPlace-l4ftcKAz.js",
 "./assets/BallparkDialog-Dq0rCzLr.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DX4wKJ_A.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BcB3_sZe.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CdtBitka.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CeP4ufqm.js",
 "./assets/CabinetDrawing-Rr4f_IE5.js",
 "./assets/CabinetParts-BK52ziyG.js",
 "./assets/CadImport-DIQYSNY8.js",
 "./assets/CarveDialog-nWNwLRvV.js",
 "./assets/CheatSheet-Dqy5snrR.js",
 "./assets/CncPanel-qulRQxBp.js",
 "./assets/CncQuoteDialog-B8eVuqVQ.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DVAj8Wip.js",
 "./assets/CommandBox-C2arY4KL.js",
 "./assets/CommunityPanel-BtTknMGO.js",
 "./assets/CutListView-CD59zpyX.js",
 "./assets/CutViewer-Dvjgl26z.js",
 "./assets/DrawerBoxPage-Bl0aN4kJ.js",
 "./assets/DrawingSet-zGg7EF4D.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-qNE2GOP3.js",
 "./assets/FeatureMenu-145dVyvy.js",
 "./assets/FitDialog-C0j0Nh9z.js",
 "./assets/FixtureCard-Cpc5t7He.js",
 "./assets/FridgePanelDialog-CCfXxJPq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D89H3jZR.js",
 "./assets/HoodPage-C35Xx0ta.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-C59MDVx5.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bf7dMojs.js",
 "./assets/JobDetailsBox-CE-BLVZo.js",
 "./assets/LabelSheets-BkHINX05.js",
 "./assets/MachineSetup-DK4vuslb.js",
 "./assets/MatchOverlay-rAiD78Mh.js",
 "./assets/MaterialSwap-Cd-JqPIQ.js",
 "./assets/MeasureRoom-B5PpnYp5.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CI0eX6Iq.js",
 "./assets/MoneyViews-Bs_6rV9e.js",
 "./assets/NotComplete-CfGGfO3R.js",
 "./assets/OrdersView-qn80Lhwh.js",
 "./assets/PartPicture-Bwl7FpNV.js",
 "./assets/PatternDialog-IhTd-opF.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-VHeFEf8E.js",
 "./assets/PurchasePanel-CmowMvRs.js",
 "./assets/QuoteDialog-Bg2od1QG.js",
 "./assets/ReportDialog-D1kRoBBq.js",
 "./assets/RevisionsPanel-v1qvB10J.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CGSqfTTJ.js",
 "./assets/RoomPanel-B9Yd3UFk.js",
 "./assets/RoomPlan-Ooc04kLO.js",
 "./assets/RunSheets-BCeB6JiG.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DzP6jVSX.js",
 "./assets/SetUpCnc-D1WGwzGx.js",
 "./assets/ShapeCard-BIJO1aHD.js",
 "./assets/ShapeMark-DNPvIuLD.js",
 "./assets/ShopDrawingsDialog-CE42yznz.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DKPkBZgu.js",
 "./assets/ShortcutSheet-rY4pZxwT.js",
 "./assets/SignOffDialog-C6DEQUeX.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cq79k9lt.js",
 "./assets/TallDoorsDialog-C_g3oQ3J.js",
 "./assets/WallEditor-D17DqBki.js",
 "./assets/WallElevation-BzIqakaf.js",
 "./assets/WeekView-CIYnMRkL.js",
 "./assets/WhatYouMake-Ct4H3iPo.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-pYE-Or2Y.js",
 "./assets/backupRun-DnT5Ua8j.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ODnPHRIM.js",
 "./assets/change-order-DFQszYlX.js",
 "./assets/changelog-E57cBeok.js",
 "./assets/cnc-CJXtosk4.js",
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
 "./assets/drawnStockNow-B05HCYeA.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-XZiMdcLi.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-D3VXnoOm.js",
 "./assets/index-DB8XEts4.css",
 "./assets/index-Dufj4KXb.js",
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
 "./assets/node.browser-OXcc1LcP.js",
 "./assets/outlinesOut-BRlX3r3D.js",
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
 "./assets/plugins-D8SC2HST.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C3ACUl0A.js",
 "./assets/price-book-B-r8NpfY.js",
 "./assets/priceBookStore-CG0R3uaF.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C4jI3Nv-.js",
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
 "./assets/sketchExport-D-MmUvng.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive--zF-P4-s.js",
 "./assets/syncRun-DJ0XozpL.js",
 "./assets/syncStatus-BWkvllbK.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Co4IqDAS.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Ckx7Y4kS.js",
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
