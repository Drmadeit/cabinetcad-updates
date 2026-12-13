// CabinetCAD 0.7.186: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.186-ff926dfb";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-ChOAvJ3I.js",
 "./assets/AccessoryPicker-DgBbXqgA.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-zcwW9xx5.js",
 "./assets/ArrangeTools-CJbfrXNC.js",
 "./assets/AssistantPanel-DDuIpg2V.js",
 "./assets/BackupPlace-DAWso3sh.js",
 "./assets/BallparkDialog-CgIPojYo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CHyg2bOe.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CHjCmj7-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BlL6rDxq.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DQwfI578.js",
 "./assets/CabinetDrawing-DmJVNhwY.js",
 "./assets/CabinetParts-DWpTtqVa.js",
 "./assets/CadImport-CiBPHteN.js",
 "./assets/CarveDialog-DWRugAY8.js",
 "./assets/CheatSheet-BwYMJcam.js",
 "./assets/CncPanel-CX8u1G8X.js",
 "./assets/CncQuoteDialog-DlvF5_Im.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CG6m3Sza.js",
 "./assets/CommandBox-CdAbR3yy.js",
 "./assets/CommunityPanel-BwdTI22s.js",
 "./assets/CutListView-7eCouYzm.js",
 "./assets/CutViewer-ClOU3aSz.js",
 "./assets/DrawerBoxPage-BZKK1wSe.js",
 "./assets/DrawingSet-DGJvwQzZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DK3Z83Y_.js",
 "./assets/FeatureMenu-BnnwUsHL.js",
 "./assets/FitDialog-1EREYM7d.js",
 "./assets/FixtureCard-CSjjcFSY.js",
 "./assets/FridgePanelDialog-BPnJbhAV.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Csw7Qbwl.js",
 "./assets/HoodPage-2SelZOF_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket--9PZtja-.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BgJEj3Ti.js",
 "./assets/JobDetailsBox-CcK2Omtv.js",
 "./assets/LabelSheets-BK0l0FzU.js",
 "./assets/MachineSetup-CYlFSIYX.js",
 "./assets/MatchOverlay-DAiuc7as.js",
 "./assets/MaterialSwap-gPPvtbhF.js",
 "./assets/MeasureRoom-BZ57whhV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-6AUm8lAZ.js",
 "./assets/MoneyViews-cS1lMKDS.js",
 "./assets/NotComplete-DObqhtsW.js",
 "./assets/OrdersView-C_j2lQ5B.js",
 "./assets/PartPicture-CLNpqb11.js",
 "./assets/PatternDialog-BwcNdXLI.js",
 "./assets/Photos-5F2g4ThF.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DCDDFGWY.js",
 "./assets/QuoteDialog-N7bs7op0.js",
 "./assets/ReportDialog-ucU-HcyQ.js",
 "./assets/RevisionsPanel-BovgqB8D.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CRF6czum.js",
 "./assets/RoomPanel-Cdew3EEd.js",
 "./assets/RoomPlan-BBweBHPo.js",
 "./assets/RunSheets-Cn8i18CQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-jtmxq1RT.js",
 "./assets/SetUpCnc-EhbG8GAu.js",
 "./assets/ShapeCard-BapHdlsJ.js",
 "./assets/ShapeMark-Cy2Sc1n0.js",
 "./assets/ShopDrawingsDialog-CQwJRYB5.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-IN04db0k.js",
 "./assets/ShortcutSheet-CX_uBFwI.js",
 "./assets/SignOffDialog-1QewEV1Q.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Ck5lGtA2.js",
 "./assets/TallDoorsDialog-DUlkPmPV.js",
 "./assets/WallEditor-BFtRhddZ.js",
 "./assets/WallElevation-DCEnN54d.js",
 "./assets/WeekView-DDP9RbeM.js",
 "./assets/WhatYouMake-khTtIXs1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CaHprlCY.js",
 "./assets/backupRun-DYcJFqfF.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C1hBWJTI.js",
 "./assets/change-order-DHbcBmsQ.js",
 "./assets/changelog-BqAH4Nj7.js",
 "./assets/cnc-BaZRl9gD.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CCFWoqmj.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cs-40Bvt.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C7Ne6erM.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-CElDYRpJ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Nv6zZbG7.js",
 "./assets/outlinesOut-DF0Vr4CP.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-Dhk3NoLt.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DN26RC9t.js",
 "./assets/price-fnNDyZ7D.js",
 "./assets/priceBookStore-CAHNILPs.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B6ydzYfF.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-OYXH_Xve.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-ChpdMAtY.js",
 "./assets/syncRun-Dj440FHz.js",
 "./assets/syncStatus-BgWkOwos.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BQ1hX-7p.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Cv6uS5Gv.js",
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
