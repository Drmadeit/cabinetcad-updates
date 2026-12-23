// CabinetCAD 0.7.367: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.367-096c8cc1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BXHNGDvL.js",
 "./assets/AccessoryPicker-BqjrvvMJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BAOobNLy.js",
 "./assets/ArrangeTools-B0v4Y0Vl.js",
 "./assets/AssistantPanel-C-BD_SEB.js",
 "./assets/BackupPlace-G28u25nZ.js",
 "./assets/BallparkDialog-b5nV_afR.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BuB2S9AM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DDgoB3ya.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Wpw7WDnN.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DBh14bOs.js",
 "./assets/CabinetDrawing-BFLYN0j3.js",
 "./assets/CabinetParts-DarlwC-k.js",
 "./assets/CadImport-Bwpr7zU1.js",
 "./assets/CarveDialog-CLDUO49D.js",
 "./assets/CheatSheet-1YUemzXj.js",
 "./assets/CncPanel-CAbOlIxv.js",
 "./assets/CncQuoteDialog-CDAK0ziI.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DG4iFc6T.js",
 "./assets/CommandBox-DxmjxEJp.js",
 "./assets/CommunityPanel-DvIW0xhn.js",
 "./assets/CutListView-B4-kY2VQ.js",
 "./assets/CutViewer-BPk9ghu-.js",
 "./assets/DrawerBoxPage-BwV5RPtX.js",
 "./assets/DrawingSet-xR3YaZn9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CuDmiVtO.js",
 "./assets/FeatureMenu-CHI0O-Mt.js",
 "./assets/FitDialog-BIAS194A.js",
 "./assets/FixtureCard-CzF9cGIy.js",
 "./assets/FridgePanelDialog-CJmffzeS.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-jLjlgOpg.js",
 "./assets/HoodPage-BoDfStig.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-N51p03Y7.js",
 "./assets/InteriorEditor-BpBWbGw2.js",
 "./assets/IslandBack-DorViHhl.js",
 "./assets/JobDetailsBox-DUKlUsGq.js",
 "./assets/LabelSheets-CNmBrfxc.js",
 "./assets/MachineSetup-BTnvWJRz.js",
 "./assets/MatchOverlay-GNYtHJEE.js",
 "./assets/MaterialSwap-irKABmY_.js",
 "./assets/MeasureRoom-OBCgAF9n.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Br5e3qth.js",
 "./assets/MoneyViews-DfRFY0OG.js",
 "./assets/NotComplete-Bp6COLJG.js",
 "./assets/OrdersView-5_uTbMmt.js",
 "./assets/PartPicture-Da1AYn2Y.js",
 "./assets/PatternDialog-uiOo-yjK.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CdzKKkHD.js",
 "./assets/PurchasePanel-DRWXttHc.js",
 "./assets/QuoteDialog-CqA5drr9.js",
 "./assets/ReportDialog-CoJPPkwg.js",
 "./assets/RevisionsPanel-Cx8rxP3b.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DQ93I3-b.js",
 "./assets/RoomPanel-CTO70OpX.js",
 "./assets/RoomPlan-CRtj72-R.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-b3GRqMER.js",
 "./assets/SawPlanView-DYo8cYGE.js",
 "./assets/SetUpCnc-Rm6zUcrA.js",
 "./assets/ShapeCard-Ddfjumos.js",
 "./assets/ShapeMark-BmdwI3zQ.js",
 "./assets/ShopDrawingsDialog-BFp9rk5C.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ButXNQWS.js",
 "./assets/ShortcutSheet-BYvXUU8e.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-qO8sqt1C.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C_oW_qG6.js",
 "./assets/TallDoorsDialog-C7OZV5IT.js",
 "./assets/WallEditor-DUo6Ny8H.js",
 "./assets/WallElevation-V73adfo_.js",
 "./assets/WeekView-CyrIk0Dm.js",
 "./assets/WhatYouMake-mGKI51iS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CxHxCoik.js",
 "./assets/assistant-CwP4xZBw.js",
 "./assets/backupRun-CO0CFp-8.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-vILhxx7i.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-YyNky3hI.js",
 "./assets/change-order-Pv8vqq6Q.js",
 "./assets/changelog-XGtu5ulR.js",
 "./assets/cnc-S-1l1Mda.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-DnaSiqwo.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C4-Iks-v.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BoOWzXzN.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DGXORGMq.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DV43eU2_.js",
 "./assets/host-BTdMyNgI.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BGahxvEU.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-ClGLcs_1.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Degy7r3A.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-Br33kv6V.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-DnoHYiMT.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-vFuWALgE.js",
 "./assets/plugins-KUC1sYZ_.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-als3rPoC.js",
 "./assets/price-book-CjX8qbKQ.js",
 "./assets/priceBookStore-prAc6hzs.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-EddAIl2w.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/quote-rnKlOSrB.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CWW7Men0.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-CbZlFQC3.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-B5iv5BKh.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Ey2-lAmR.js",
 "./assets/syncRun-CCxUTAsq.js",
 "./assets/syncStatus-C7Pd2qFL.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Bm11WTDg.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-3RmGDrJz.js",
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
