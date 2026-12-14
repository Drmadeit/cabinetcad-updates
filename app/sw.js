// CabinetCAD 0.7.197: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.197-c77a0903";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CtqOUYmX.js",
 "./assets/AccessoryPicker-Btx3PR9n.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BWluBQsy.js",
 "./assets/ArrangeTools-DHZJviDk.js",
 "./assets/AssistantPanel-BtqgHpOg.js",
 "./assets/BackupPlace-BSoX1vhX.js",
 "./assets/BallparkDialog-BV-JHzxH.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BA-hPqW_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dq5AAhjL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CFaIZMYw.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-10xYXE_4.js",
 "./assets/CabinetDrawing-CuV8HtBw.js",
 "./assets/CabinetParts-DsEM0mNs.js",
 "./assets/CadImport-HuAlZ490.js",
 "./assets/CarveDialog-OEfndcu7.js",
 "./assets/CheatSheet-CT2UpzjC.js",
 "./assets/CncPanel-R6GmLEYo.js",
 "./assets/CncQuoteDialog-CGWum4vw.js",
 "./assets/CncZonePage-BAmT9Iqy.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-Dqxt_ASf.js",
 "./assets/CommunityPanel-C7tRyIiA.js",
 "./assets/CutListView-B_U98GZX.js",
 "./assets/CutViewer-BInCCNqP.js",
 "./assets/DrawerBoxPage-c7wU_rrB.js",
 "./assets/DrawingSet-Cuw8-guc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B98LtLwH.js",
 "./assets/FeatureMenu-CEf4KGp8.js",
 "./assets/FitDialog-BB9mkTe2.js",
 "./assets/FixtureCard-I3oKOmz9.js",
 "./assets/FridgePanelDialog-BVuIxphx.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DdzqpYTD.js",
 "./assets/HoodPage-BsXTiPoy.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-ACaT7PEr.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-OnBmZPyD.js",
 "./assets/JobDetailsBox-DNm7WEma.js",
 "./assets/LabelSheets-DilCFL3w.js",
 "./assets/MachineSetup-BFViyjw0.js",
 "./assets/MatchOverlay-VhByqxl6.js",
 "./assets/MaterialSwap-vfjo6RVb.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-zKjQlK34.js",
 "./assets/Model3D-CCNqybZl.js",
 "./assets/MoneyViews-BuzJPCiR.js",
 "./assets/NotComplete-nFBKXEyU.js",
 "./assets/OrdersView-lpmcXJ5w.js",
 "./assets/PartPicture-DQQlaMDt.js",
 "./assets/PatternDialog-CH7w3yyI.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BY5dBsmd.js",
 "./assets/PurchasePanel-ch_m2YSZ.js",
 "./assets/QuoteDialog-DaJUHEdo.js",
 "./assets/ReportDialog-DzWSl4AC.js",
 "./assets/RevisionsPanel-D_DrcOkB.js",
 "./assets/Room3D-BLNqBz0A.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DwAg2-8U.js",
 "./assets/RoomPlan-DjZGmZgK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-hVdjajKz.js",
 "./assets/SawPlanView-vL9U5MQY.js",
 "./assets/SetUpCnc-D0ali5MJ.js",
 "./assets/ShapeCard-BdMuoQK6.js",
 "./assets/ShapeMark-hxp6nA4x.js",
 "./assets/ShopDrawingsDialog-DTW0bah9.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DdJrlWGe.js",
 "./assets/ShortcutSheet-DiwYj2Qr.js",
 "./assets/SignOffDialog-2Ksvn-dE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C6lCVpVy.js",
 "./assets/TallDoorsDialog-C55qjp2h.js",
 "./assets/WallEditor-BUZxqd38.js",
 "./assets/WallElevation-Cp6ug_YA.js",
 "./assets/WeekView-CPc1pq3s.js",
 "./assets/WhatYouMake-CBE1dPb2.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BxHMerBT.js",
 "./assets/backupRun-DIMHpIBm.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dbpr8Xaz.js",
 "./assets/change-order-NM8XNZVQ.js",
 "./assets/changelog-PDJwShLR.js",
 "./assets/cnc-DH6EVzjH.js",
 "./assets/commands-CjVQRpx_.js",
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
 "./assets/drawnStockNow-CeCy0SWJ.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DijaJlcm.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C5QiY3pD.js",
 "./assets/index-ECajscIx.css",
 "./assets/index-N4oCMpu7.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CpiSD0cX.js",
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
 "./assets/node.browser-D9FbBj32.js",
 "./assets/outlinesOut-C5E22RAn.js",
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
 "./assets/plugins-B4HRzn77.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-rTgXYQPJ.js",
 "./assets/price-soQ85e-N.js",
 "./assets/priceBookStore-BNkcQi_7.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C0la7CBa.js",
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
 "./assets/sketchExport-D6XHTlSv.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CACrwTAz.js",
 "./assets/syncRun-8G-M8GpO.js",
 "./assets/syncStatus-BhsfcpnX.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder--1MXPw38.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CWQZKkbf.js",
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
