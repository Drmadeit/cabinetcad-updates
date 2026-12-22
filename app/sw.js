// CabinetCAD 0.7.346: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.346-7cf5e805";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-K2XyaNnk.js",
 "./assets/AccessoryPicker-DTRGiiBr.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CdrYPohz.js",
 "./assets/ArrangeTools-BRr6JcnM.js",
 "./assets/AssistantPanel-INxKhsdZ.js",
 "./assets/BackupPlace-DR71Fjr5.js",
 "./assets/BallparkDialog-CB4kb2cg.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog--MlvUrJF.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CP57-h17.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DyJQmG2I.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-IEIlLLsj.js",
 "./assets/CabinetDrawing-BYONJ8C4.js",
 "./assets/CabinetParts-D3GNttvz.js",
 "./assets/CadImport-B9Of4cXD.js",
 "./assets/CarveDialog-WdW4_iR4.js",
 "./assets/CheatSheet-DEZ9qSrY.js",
 "./assets/CncPanel-CFtcgMog.js",
 "./assets/CncQuoteDialog-CwKKCNHP.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BLoP2mEJ.js",
 "./assets/CommandBox-CKtXLwmv.js",
 "./assets/CommunityPanel-CGuAlQ9p.js",
 "./assets/CutListView-B_ZPc1FE.js",
 "./assets/CutViewer-CjkYeYVj.js",
 "./assets/DrawerBoxPage-vr4lvtif.js",
 "./assets/DrawingSet-DEbaT0Tm.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Crhk-Dpt.js",
 "./assets/FeatureMenu-r1dMWw0L.js",
 "./assets/FitDialog-DeWOfO62.js",
 "./assets/FixtureCard-C0GA7oVa.js",
 "./assets/FridgePanelDialog-CaLhCgpJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D27CIr2L.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-d19cLE_W.js",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-BgMpiheD.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DZUZC9Hk.js",
 "./assets/IslandBack-DLqDYHkz.js",
 "./assets/JobDetailsBox-DVx_zaDD.js",
 "./assets/LabelSheets-UBbqCOmC.js",
 "./assets/MachineSetup-DX2ICVMz.js",
 "./assets/MatchOverlay-CfCSRtmS.js",
 "./assets/MaterialSwap-DGr_Hvgt.js",
 "./assets/MeasureRoom-Be9n2Ymy.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-0dUcBk1g.js",
 "./assets/MoneyViews-CTM12BE6.js",
 "./assets/NotComplete-hwat5YVs.js",
 "./assets/OrdersView-DHvzLAui.js",
 "./assets/PartPicture-CvTPiujA.js",
 "./assets/PatternDialog-VRJ-TEna.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C7pI3-Tc.js",
 "./assets/PurchasePanel-i0VVdhji.js",
 "./assets/QuoteDialog-DN4QMabg.js",
 "./assets/ReportDialog-8XLpo5-w.js",
 "./assets/RevisionsPanel-C6n39btJ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D09RCsiQ.js",
 "./assets/RoomPanel-FnaEwIaT.js",
 "./assets/RoomPlan-BajP8DVd.js",
 "./assets/RunSheets-Cc2GbI0t.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CZMOsMiu.js",
 "./assets/SetUpCnc-BBx3Sutx.js",
 "./assets/ShapeCard-BvZQi3VG.js",
 "./assets/ShapeMark-DbXp1Js-.js",
 "./assets/ShopDrawingsDialog-BtTVEQ30.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D95eusz8.js",
 "./assets/ShortcutSheet-DF6gEgzS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DUjpgakM.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CBH-xKTO.js",
 "./assets/TallDoorsDialog-C44E85e3.js",
 "./assets/WallEditor-ZXlUNVGt.js",
 "./assets/WallElevation-CvagcX9s.js",
 "./assets/WeekView-DMwu-wXV.js",
 "./assets/WhatYouMake-D33lPnTr.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BoU0sN0K.js",
 "./assets/assistant-BiGzuNZ6.js",
 "./assets/backupRun-D6CPU_I4.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DL9K16iK.js",
 "./assets/bought-cabinets-CpgoMXJp.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-fheo5kxq.js",
 "./assets/change-order-CyEfi1ti.js",
 "./assets/changelog-DryqntPn.js",
 "./assets/cnc-pteS_F7x.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-D5Vwe_dP.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BJzUF--y.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CxpeSAHa.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-x79lj22p.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CvXB6Jem.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-DTqOoeAm.js",
 "./assets/host-K2TFoYHd.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-8idFLLYs.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-gpgPI5Hl.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BXOCZARu.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CuBXGezz.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmDxm5pr.js",
 "./assets/model-DBWG33kV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CBUiwxq2.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-CowX7IY5.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bhxt7sAb.js",
 "./assets/photos-BbyE-hr2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DbfadBTX.js",
 "./assets/plugin-D0rPWHVv.js",
 "./assets/plugins-ByCMAAX8.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C_tXGkiN.js",
 "./assets/price-book-CKK9psts.js",
 "./assets/priceBookStore-tJlNEWeP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DZYSoDZ5.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DSeBJ_-L.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-RoBwW8fs.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CNBmpMCW.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DRxkS8gU.js",
 "./assets/sheets-KzfaKAA2.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-DSTHuIX6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BU9dgJ2A.js",
 "./assets/syncRun-Cl1Cke5T.js",
 "./assets/syncStatus-DdNhfw6X.js",
 "./assets/template-CJIamaxl.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DuNxYvhQ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CDvwkyHQ.js",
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
