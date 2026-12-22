// CabinetCAD 0.7.347: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.347-75fac3f6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D7-B6P-n.js",
 "./assets/AccessoryPicker-BoAS4gAi.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-XSXmFdZ8.js",
 "./assets/ArrangeTools-BxzOnJN6.js",
 "./assets/AssistantPanel-8wepODYa.js",
 "./assets/BackupPlace-LXlPCZjT.js",
 "./assets/BallparkDialog-Dpn2x42U.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-yhAtgULe.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CGiMAzVG.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-nUZrSlcM.js",
 "./assets/BuiltInDialog-fot0huDH.js",
 "./assets/CabinetDrawing-DLfIcn0g.js",
 "./assets/CabinetParts-BYNUsxEJ.js",
 "./assets/CadImport-S9tiGBGP.js",
 "./assets/CarveDialog-BVXRG3Da.js",
 "./assets/CheatSheet-DEHnPpDl.js",
 "./assets/CncPanel-0U8HuG3a.js",
 "./assets/CncQuoteDialog-vBt4K3cG.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-uY0-JV7Z.js",
 "./assets/CommandBox-BHa6-lS7.js",
 "./assets/CommunityPanel-CjDkvROm.js",
 "./assets/CutListView-Dglvj9D_.js",
 "./assets/CutViewer-hjfnDUVd.js",
 "./assets/DrawerBoxPage-BbcgnMmN.js",
 "./assets/DrawingSet-DlHGifwx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-GUMmHYPs.js",
 "./assets/FeatureMenu-Dq8nhW3m.js",
 "./assets/FitDialog-CeyP3sNl.js",
 "./assets/FixtureCard-C8CSGOmj.js",
 "./assets/FridgePanelDialog-DO1ztJjL.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DWsgWAad.js",
 "./assets/HoodPage-DaZERrGn.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-BJ2L6Ypw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-_ne8cKyy.js",
 "./assets/IslandBack-Ccqmu1hi.js",
 "./assets/JobDetailsBox-DYZma5sm.js",
 "./assets/LabelSheets-Co1BzFZj.js",
 "./assets/MachineSetup-D_kz1_88.js",
 "./assets/MatchOverlay-S992Kn1b.js",
 "./assets/MaterialSwap-BAvcVbTh.js",
 "./assets/MeasureRoom-Bc4w3_mr.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ewEdoTe6.js",
 "./assets/MoneyViews-Sygif3K-.js",
 "./assets/NotComplete-DC-9rSAx.js",
 "./assets/OrdersView-yAR78YtI.js",
 "./assets/PartPicture-U1vQQFXB.js",
 "./assets/PatternDialog-D3dLuNHz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-FTJEzTE3.js",
 "./assets/PurchasePanel-GBhrMzgY.js",
 "./assets/QuoteDialog-TEktTcXs.js",
 "./assets/ReportDialog-BX5Q5IFl.js",
 "./assets/RevisionsPanel-BVy1n4Kp.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CS_A11di.js",
 "./assets/RoomPanel-C_BgkeBv.js",
 "./assets/RoomPlan-8sFmw4bf.js",
 "./assets/RunSheets-DNhmMZ4w.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-7a3j1L8V.js",
 "./assets/SetUpCnc-659wFs22.js",
 "./assets/ShapeCard-CCMt20zR.js",
 "./assets/ShapeMark-C4x4aD1p.js",
 "./assets/ShopDrawingsDialog-DeJTWQs6.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CoIEzfub.js",
 "./assets/ShortcutSheet-BZ89OH0R.js",
 "./assets/SignOffDialog-BAqkphz4.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-iPfuWsPs.js",
 "./assets/TallDoorsDialog-DDnnJBDa.js",
 "./assets/WallEditor-DSYSVCXp.js",
 "./assets/WallElevation-CBgJ-Gt9.js",
 "./assets/WeekView-CqUw5Qkx.js",
 "./assets/WhatYouMake-Kdt4HDe7.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DlHyvZQ6.js",
 "./assets/assistant-DEWXLTbn.js",
 "./assets/backupRun-DmN6AdSJ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Cyo0GEo0.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CvNyI1m5.js",
 "./assets/change-order-CmFjahiL.js",
 "./assets/changelog-roaxw8ON.js",
 "./assets/cnc-BLLOlFoj.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-QTFRdT0I.js",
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
 "./assets/drawnStockNow-CCDqz597.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-Bx18UX8V.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-QGGeQaF8.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-OQLzXGq_.js",
 "./assets/host-B2YNA2zm.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CS4d_JTs.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CVCDgus3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ce1f-l7r.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CO5h2Cwg.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-DE53TvjG.js",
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
 "./assets/plugin-DFnbngM_.js",
 "./assets/plugins-BUQt65nf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-3Urd8ckS.js",
 "./assets/price-book-BtON1nt8.js",
 "./assets/priceBookStore-ucrX4lL3.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-dMWmidvY.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D2JdCTuc.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-F8Yc5aOP.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-DUgv8W3x.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-DfsK-bSP.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Brk2iuRK.js",
 "./assets/syncRun-GPxVf1eb.js",
 "./assets/syncStatus-CffLZWnm.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Dao2v2P2.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DrLRdaak.js",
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
