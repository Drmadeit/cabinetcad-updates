// CabinetCAD 0.7.308: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.308-6fe5977d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-_M-yZc83.js",
 "./assets/AccessoryPicker-CjTRt1Ft.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-g8_tCJyd.js",
 "./assets/ArrangeTools-BCLwntYX.js",
 "./assets/AssistantPanel-CvDqTwZk.js",
 "./assets/BackupPlace-CzGIv7HB.js",
 "./assets/BallparkDialog-BumZcXkM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CX917Zsa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B62O-DBl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DPDsn9JM.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D00GUjQU.js",
 "./assets/CabinetDrawing-CXYVAnTu.js",
 "./assets/CabinetParts-aeXQY776.js",
 "./assets/CadImport-BScW0mP1.js",
 "./assets/CarveDialog-CSiJUmqX.js",
 "./assets/CheatSheet-DEbNk1QH.js",
 "./assets/CncPanel-CdWi33Pw.js",
 "./assets/CncQuoteDialog-CpuDRdvP.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DQO_za3p.js",
 "./assets/CommandBox-CaKd-yZf.js",
 "./assets/CommunityPanel-Bt6rF5_t.js",
 "./assets/CutListView-DsvlAvIz.js",
 "./assets/CutViewer-DYD2cnbF.js",
 "./assets/DrawerBoxPage-C-SqZ3rY.js",
 "./assets/DrawingSet-DtvbbQPv.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DOMrmvGV.js",
 "./assets/FeatureMenu-DU2h-aMQ.js",
 "./assets/FitDialog-C7a__eVH.js",
 "./assets/FixtureCard-C2Yi7BTL.js",
 "./assets/FridgePanelDialog-CjK292HE.js",
 "./assets/HardwarePicker-B6-lYKpZ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-DkQXGtX7.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DEJINBZ3.js",
 "./assets/InteriorEditor-D5B4LkDd.js",
 "./assets/IslandBack-BLMQ33t1.js",
 "./assets/JobDetailsBox-DXj-i-s9.js",
 "./assets/LabelSheets-JnYroP26.js",
 "./assets/MachineSetup-BCY416Qx.js",
 "./assets/MatchOverlay-DWXnplUl.js",
 "./assets/MaterialSwap-C_HJ33qt.js",
 "./assets/MeasureRoom-Bt_mdYCA.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Djr2faPg.js",
 "./assets/MoneyViews-MPpD79VS.js",
 "./assets/NotComplete-FYhyYdoY.js",
 "./assets/OrdersView-DredV8_n.js",
 "./assets/PartPicture-D4uW8ea8.js",
 "./assets/PatternDialog-CR3QSvZn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-lXmOiuWN.js",
 "./assets/PurchasePanel-BzOL3zTb.js",
 "./assets/QuoteDialog-ig85qpNa.js",
 "./assets/ReportDialog-DKnUjDNd.js",
 "./assets/RevisionsPanel-Dl1rDtqc.js",
 "./assets/Room3D-5eliNWfa.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-db_x5pKQ.js",
 "./assets/RoomPlan-rDAXEx8H.js",
 "./assets/RunSheets-C4BSwgo9.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CZH0_fzN.js",
 "./assets/SetUpCnc-DGMWWBA4.js",
 "./assets/ShapeCard-Bbzx_zLP.js",
 "./assets/ShapeMark-BR9mPygc.js",
 "./assets/ShopDrawingsDialog-LhniFVrH.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-sJRAkT8G.js",
 "./assets/ShortcutSheet-CCqfOIYV.js",
 "./assets/SignOffDialog-BvT23ju0.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-6zFyDZbl.js",
 "./assets/TallDoorsDialog-BxGJ71Kt.js",
 "./assets/WallEditor-WJHSkBSH.js",
 "./assets/WallElevation-BsWqPfaD.js",
 "./assets/WeekView-B_pFPJbu.js",
 "./assets/WhatYouMake-DJtrUG4W.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-v0z2Co7X.js",
 "./assets/backupRun-C6w1Z-cA.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CCHtnW23.js",
 "./assets/change-order-BjIemsLN.js",
 "./assets/changelog-DWjH1Z3v.js",
 "./assets/cnc-TnXHoGCc.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-f2O5elgE.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DY5KE_sg.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-vGNk_Ku3.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cr8uEQdo.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DbtbQlMb.js",
 "./assets/host-DxOO2N6K.js",
 "./assets/index-CPcJwnZS.css",
 "./assets/index-DHcxeBtx.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BrQ-j3Pd.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-Ddr0uJYT.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugins-CrC9ZXBe.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-BIu1Fudt.js",
 "./assets/price-cN65zH6O.js",
 "./assets/priceBookStore-D4Q8FpbK.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BXM9FfEn.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-C0QiWx90.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-COFZQPmr.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-rhTZaH02.js",
 "./assets/syncRun-HGFBK2av.js",
 "./assets/syncStatus-Jgi_FHDA.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BgwN9IKg.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CMF0nA_r.js",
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
