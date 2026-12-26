// CabinetCAD 0.7.390: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.390-286336f1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D_BhJKxH.js",
 "./assets/AccessoryPicker-DJbvcPU7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B3gdQlme.js",
 "./assets/ArrangeTools-CX8iGBNJ.js",
 "./assets/AssistantPanel-YhEkcWG5.js",
 "./assets/BackupPlace-B4GUTf7Z.js",
 "./assets/BallparkDialog-PsDZTl2x.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D6Njn8OJ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B6M0k1Xv.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CgYEAH1y.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CutzZV2O.js",
 "./assets/CabinetDrawing-BSDEGwoY.js",
 "./assets/CabinetParts-DAQagfYS.js",
 "./assets/CadImport-CsJbbzzj.js",
 "./assets/CarveDialog-Hn4vm7Rs.js",
 "./assets/CheatSheet-DVLI-1xk.js",
 "./assets/CncPanel-DlFDIBW_.js",
 "./assets/CncQuoteDialog-BYSYkWlt.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cu-GbAHO.js",
 "./assets/CommandBox-BXZI8Vq0.js",
 "./assets/CommunityPanel-C2eYDaYU.js",
 "./assets/CutListView-DZzjEgy5.js",
 "./assets/CutViewer-CfvKaZA7.js",
 "./assets/DrawerBoxPage-2y7JhgmJ.js",
 "./assets/DrawingSet-CA-cxiwD.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BY-W6TVW.js",
 "./assets/FeatureMenu-DzCDfw6x.js",
 "./assets/FitDialog-DFqu2ZDy.js",
 "./assets/FixtureCard-2zp0PwPw.js",
 "./assets/FridgePanelDialog-CIL4R563.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dc5pfJ3E.js",
 "./assets/HoodPage-BQUqkY0p.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-BSqGdIty.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-bDFtjrm-.js",
 "./assets/IslandBack-4X4_cCMg.js",
 "./assets/JobDetailsBox-Dr-46VnZ.js",
 "./assets/LabelSheets-D1aB5FI3.js",
 "./assets/MachineSetup-rsSHddzl.js",
 "./assets/MatchOverlay-CngS9993.js",
 "./assets/MaterialSwap-C0D80Jnr.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-Ul_6nwCx.js",
 "./assets/Model3D-DM2zxbfc.js",
 "./assets/MoneyViews-CNepVszV.js",
 "./assets/NotComplete-BgShH6IS.js",
 "./assets/OrdersView-DIJmGS4N.js",
 "./assets/PartPicture-DiUT_2YT.js",
 "./assets/PatternDialog-QzQCi16k.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CRZaJQRu.js",
 "./assets/PurchasePanel-Dqrion6J.js",
 "./assets/QuoteDialog-CJDRgpOX.js",
 "./assets/ReportDialog-CuMFZnre.js",
 "./assets/RevisionsPanel-Dioiunpm.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D8o1x3Sc.js",
 "./assets/RoomPanel-DFhteO-Y.js",
 "./assets/RoomPlan-BCyqRwBL.js",
 "./assets/RunSheets-Bm0JyT3U.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BFF1opuy.js",
 "./assets/SetUpCnc-Tpuyq9cO.js",
 "./assets/ShapeCard-CcnkltV4.js",
 "./assets/ShapeMark-C2hEajKq.js",
 "./assets/ShopDrawingsDialog-Dj3Ok5FA.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-kh_EIuvv.js",
 "./assets/ShortcutSheet-CA97P_Hp.js",
 "./assets/SignOffDialog-C5Bl1SJL.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-xY8INQ44.js",
 "./assets/TallDoorsDialog-DU7GZbQM.js",
 "./assets/WallEditor-CkEKoPzI.js",
 "./assets/WallElevation--PAbtadk.js",
 "./assets/WeekView-AcfRgrON.js",
 "./assets/WhatYouMake-Dq4ySLAd.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CV71DPBp.js",
 "./assets/assistant-DLtdZWnq.js",
 "./assets/backupRun-LihRxaBB.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CUjxznTK.js",
 "./assets/bought-cabinets-CDQfEJCy.js",
 "./assets/brep-BEZsKVNE.js",
 "./assets/build-sheet-DaoHizgl.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CN36NR9d.js",
 "./assets/change-order-CkPp4dM8.js",
 "./assets/changelog-CcF55HP7.js",
 "./assets/cnc-D9lhLz6Q.js",
 "./assets/commands-BDmywJiF.js",
 "./assets/commands-BoOq3uMz.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BIMomNK7.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-jCN7Fx1B.js",
 "./assets/engine-DrIzRxBq.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BRWQYo2T.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bjnnsoez.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DcoNl4n7.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-DKzyGeY8.js",
 "./assets/host-KcctkIwH.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-D78h3-_9.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-Q_C-OdWM.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-C_iq_0G8.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ibzbCAdT.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DN1chkau.js",
 "./assets/model-CIKk4ljf.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DeXkNXNU.js",
 "./assets/on-cnc-CqmLyMLF.js",
 "./assets/outlinesOut-CeNqt4vi.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BCt_-t_l.js",
 "./assets/photos-CsI3rE5B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BkBQuryK.js",
 "./assets/plugin-6RnChSap.js",
 "./assets/plugins-Be-Ma6L5.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C8pHHL2i.js",
 "./assets/price-book-Bu1AKpyX.js",
 "./assets/priceBookStore-DHpQqU-i.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-CQmpQhbM.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C-S-lXhK.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-B7RPxV5K.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DX_yGn-V.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-kwF61TiL.js",
 "./assets/sheets-CsEcc6Ht.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-Btn8j183.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DmzZQ3ZS.js",
 "./assets/sketchExport-DDq-LKak.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CDEBfuy6.js",
 "./assets/syncRun-ERTCOwNM.js",
 "./assets/syncStatus-BLJkv7kf.js",
 "./assets/template-B4Z27rZ3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DT_YLAsZ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BRR7Dl0M.js",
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
