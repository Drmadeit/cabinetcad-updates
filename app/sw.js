// CabinetCAD 0.7.397: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.397-ee9a1240";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CDQJLWsA.js",
 "./assets/AccessoryPicker-By-Aq4f4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C1COrLDt.js",
 "./assets/ArrangeTools-BpnDrdJy.js",
 "./assets/AssistantPanel-dUQKnpaM.js",
 "./assets/BackupPlace-DJ4u90Q9.js",
 "./assets/BallparkDialog-Sn-xSFm6.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DihlPgvE.js",
 "./assets/BuildSheets-CYu0iAKP.js",
 "./assets/BuildSheets-yd6gAnvu.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Dpi-8mMK.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CTt-mime.js",
 "./assets/CabinetDrawing-3_Jo8gl1.js",
 "./assets/CabinetParts-CDK656EK.js",
 "./assets/CadImport-BvPGyoQi.js",
 "./assets/CarveDialog-DzRiyldZ.js",
 "./assets/CheatSheet-DGIcjoEj.js",
 "./assets/CncPanel-BOpmjXAd.js",
 "./assets/CncQuoteDialog-DaF-tvp7.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cbfi22Ui.js",
 "./assets/CommandBox-JOjxv6vI.js",
 "./assets/CommunityPanel-DNLarHK5.js",
 "./assets/CutListView-C8rbw-qq.js",
 "./assets/CutViewer-DfFnWS7J.js",
 "./assets/DrawerBoxPage-C4C668Wd.js",
 "./assets/DrawingSet-D9GlC5Gx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-FEGvpEDj.js",
 "./assets/FeatureMenu-CGvUCBVB.js",
 "./assets/FitDialog-DQQn7n-d.js",
 "./assets/FixtureCard-BGDCvOvy.js",
 "./assets/FridgePanelDialog-Cgy3TpvN.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CyPvXquu.js",
 "./assets/HoodPage-HFICO7IJ.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-BUQeCJbR.js",
 "./assets/InstallPacket-D-dcvmcH.css",
 "./assets/InteriorEditor-CRk31yR8.js",
 "./assets/IslandBack-CREv1pB0.js",
 "./assets/JobDetailsBox-DgrXiTk9.js",
 "./assets/LabelSheets-Ze0wbU_D.js",
 "./assets/MachineSetup-CugdyYt3.js",
 "./assets/MatchOverlay-BVeLVncI.js",
 "./assets/MaterialSwap-CtyMfy0P.js",
 "./assets/MeasureRoom-C58PigaN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CneF_ln6.js",
 "./assets/MoneyViews-DNu44MSY.js",
 "./assets/NotComplete-CCBLacxH.js",
 "./assets/OrdersView-ZiYsjvMz.js",
 "./assets/PartPicture-Cy4Ar_IR.js",
 "./assets/PatternDialog-CioS7ova.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DQ-x-sSv.js",
 "./assets/PurchasePanel-CLhl-of2.js",
 "./assets/QuoteDialog-NmLHRdWi.js",
 "./assets/ReportDialog-DD51DSOD.js",
 "./assets/RevisionsPanel-D2YMy6Z2.js",
 "./assets/Room3D-0vxCDqSp.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DU2Zf4lm.js",
 "./assets/RoomPlan-CNIHg1iC.js",
 "./assets/RunSheets-BjcdBQtA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cw4sasv8.js",
 "./assets/SetUpCnc-CdFlWlYl.js",
 "./assets/ShapeCard-BgAkMR1h.js",
 "./assets/ShapeMark-Bp88VM7H.js",
 "./assets/ShopDrawingsDialog-CObw90TE.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CR0op03q.js",
 "./assets/ShortcutSheet-C6h36uHB.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D5Tyas03.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B5LuGl1u.js",
 "./assets/TallDoorsDialog-V310xNcc.js",
 "./assets/WallEditor-C7z3-EyM.js",
 "./assets/WallElevation-DUlLYMsm.js",
 "./assets/WeekView-uKFs-kns.js",
 "./assets/WhatYouMake-RnIxBjnK.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-71Ts0oQp.js",
 "./assets/assistant-CQWKpOiW.js",
 "./assets/backupRun-BSEEEWYM.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-AWktVhVH.js",
 "./assets/bought-cabinets-C3WN1mm7.js",
 "./assets/brep-C2rZTwQw.js",
 "./assets/build-sheet-BkRW6EiW.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ar8oFm5f.js",
 "./assets/change-order-DQTQt89K.js",
 "./assets/changelog-DK5fCkK4.js",
 "./assets/cnc-DKu26hfh.js",
 "./assets/commands-ikt8-74y.js",
 "./assets/commands-z9MHNWUj.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-CeRjzhKT.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BLUfKY_D.js",
 "./assets/engine-XxFcrsOz.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CH8WPE9o.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Cr_n8EJU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B4pW-TZv.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-XwBhnmJS.js",
 "./assets/host-D7SCC0DG.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-XzC11LJw.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-D9sswQg-.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BNHMbmSr.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BxLYYpg1.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CSaiTOrP.js",
 "./assets/model-CT8lS98_.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DHP0Mo-X.js",
 "./assets/on-cnc-BIxIuapW.js",
 "./assets/outlinesOut-C-gx2Sex.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bm5CsX1O.js",
 "./assets/photos-BM0T9e9B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CYKTXWxp.js",
 "./assets/plugin-C6-bqGuN.js",
 "./assets/plugins-DcpHWeIJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Beqkoz4A.js",
 "./assets/price-book-Cz89lPj1.js",
 "./assets/priceBookStore-CSuT2te8.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B6gr-jnz.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BKVlF9Ph.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BLKpk9UR.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-j24MehzY.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-BF7Sj7hR.js",
 "./assets/sheets-C1SO_Gwp.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-OB99h118.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DW-b1yOE.js",
 "./assets/sketchExport-BmU-ky2R.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BJOh0uEA.js",
 "./assets/syncRun-BTOs2CPb.js",
 "./assets/syncStatus-DUK_DPid.js",
 "./assets/template-rIeXMJfQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C3VseRGe.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BVbTUINQ.js",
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
