// CabinetCAD 0.7.369: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.369-20994cdd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DGkj2BaJ.js",
 "./assets/AccessoryPicker-DavpafHw.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D6y6hZZA.js",
 "./assets/ArrangeTools-DhUeZZ05.js",
 "./assets/AssistantPanel-DKVKKLxa.js",
 "./assets/BackupPlace-CvdD_gMT.js",
 "./assets/BallparkDialog-W_23l8C-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D69AjVJz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DdDQanWf.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-h_TQ0U0N.js",
 "./assets/BuiltInDialog-BZAyUiBk.js",
 "./assets/CabinetDrawing-_hhRQgVZ.js",
 "./assets/CabinetParts-BSehsotQ.js",
 "./assets/CadImport-C_D6msAK.js",
 "./assets/CarveDialog-Bjnkc15K.js",
 "./assets/CheatSheet-DjLCrLJ4.js",
 "./assets/CncPanel-CWHLJfG8.js",
 "./assets/CncQuoteDialog-6CMK0xhc.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BvFSV_5E.js",
 "./assets/CommandBox-9pppReW6.js",
 "./assets/CommunityPanel-M79eYYbY.js",
 "./assets/CutListView-DrkE19cH.js",
 "./assets/CutViewer-Dsv5BaS3.js",
 "./assets/DrawerBoxPage-BTpiciKR.js",
 "./assets/DrawingSet-Cluf-TUF.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D4prvGGu.js",
 "./assets/FeatureMenu-BT1uXmEr.js",
 "./assets/FitDialog-TzeLbggE.js",
 "./assets/FixtureCard-DE0Fi1aW.js",
 "./assets/FridgePanelDialog-DkpJCDjD.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D-KhuxEU.js",
 "./assets/HoodPage-CS16dkok.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DEhmRHBm.js",
 "./assets/InteriorEditor-trbu7QM7.js",
 "./assets/IslandBack-Be5TcxbN.js",
 "./assets/JobDetailsBox-CDnZg2sQ.js",
 "./assets/LabelSheets-Cyb7bZRw.js",
 "./assets/MachineSetup-Be_fp3tK.js",
 "./assets/MatchOverlay-aB1TpEtn.js",
 "./assets/MaterialSwap-BGARfExv.js",
 "./assets/MeasureRoom-SGkrI_S4.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BPsIjjFM.js",
 "./assets/MoneyViews-lkQO8BoP.js",
 "./assets/NotComplete-DjSDVs1u.js",
 "./assets/OrdersView-CG8ttAN4.js",
 "./assets/PartPicture-BgqQYZfP.js",
 "./assets/PatternDialog-C91Ka05q.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bf8TrBDP.js",
 "./assets/PurchasePanel-BHNbD-Mb.js",
 "./assets/QuoteDialog-CJbxwT5V.js",
 "./assets/ReportDialog-DIITBQT8.js",
 "./assets/RevisionsPanel-CS_0lPmB.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CAAf1u02.js",
 "./assets/RoomPanel-OT1k5ewJ.js",
 "./assets/RoomPlan-Dy9uqoTK.js",
 "./assets/RunSheets-DGakxrY1.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B3uHLF_k.js",
 "./assets/SetUpCnc-Dny8OIOt.js",
 "./assets/ShapeCard-mmh4GUll.js",
 "./assets/ShapeMark-DkH4iROM.js",
 "./assets/ShopDrawingsDialog-CZDbpxvj.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Z9QawknZ.js",
 "./assets/ShortcutSheet-CVDheuhR.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DLYdfrBa.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DL0Yq9B3.js",
 "./assets/TallDoorsDialog-moEdOP_9.js",
 "./assets/WallEditor-Dq2ugBAV.js",
 "./assets/WallElevation-Dc_qGxRW.js",
 "./assets/WeekView-C8tksWPk.js",
 "./assets/WhatYouMake-CfrgOR8Y.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BXi66OM2.js",
 "./assets/assistant-ZG1dcvhe.js",
 "./assets/backupRun-Dl7bFo5N.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DFN26ruY.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C7J-F2oX.js",
 "./assets/change-order-P0j2p4IC.js",
 "./assets/changelog-3QJcBi75.js",
 "./assets/cnc-Bt5rl3-d.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-DpDYUhFI.js",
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
 "./assets/drawnStockNow-DtA0J-kT.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DMcTNgbM.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bn3i_CyM.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-CkZfZkER.js",
 "./assets/host-B6ifhRZX.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DTh8CHrd.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-B2tPLo15.js",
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
 "./assets/node.browser-Bux2UB3o.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-MGADw7ZX.js",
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
 "./assets/plugin-Djuuv7m8.js",
 "./assets/plugins-xsuT55MF.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DI0Tp4kN.js",
 "./assets/price-book-BsDbTfQd.js",
 "./assets/priceBookStore-BnaEoD4k.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Dm-xUl4A.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cb-ggVRm.js",
 "./assets/quote-record-FCze6XsM.js",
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
 "./assets/sheets-CJVx4CJv.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-RTNmNbPA.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-D7u8xtF4.js",
 "./assets/syncRun-BGGLskJL.js",
 "./assets/syncStatus-Bgec1v_8.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-D-r1lhe1.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-4UtVcxEE.js",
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
