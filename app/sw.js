// CabinetCAD 0.7.374: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.374-f63948fc";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-NOMbZ9KB.js",
 "./assets/AccessoryPicker-DCFM-0nC.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cc8VhrfH.js",
 "./assets/ArrangeTools-CZU4OYen.js",
 "./assets/AssistantPanel-C9Tj_MIy.js",
 "./assets/BackupPlace-Chjg0d55.js",
 "./assets/BallparkDialog-CrR22xRm.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-krfW_ubE.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BUY0iY7F.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BvG1W8Dm.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BMEmIMEU.js",
 "./assets/CabinetDrawing-BtyyQjVn.js",
 "./assets/CabinetParts-B1nzwz0Z.js",
 "./assets/CadImport-Bu_3RCW0.js",
 "./assets/CarveDialog-VfmoRazp.js",
 "./assets/CheatSheet-CN0drGzf.js",
 "./assets/CncPanel-Bcoh0-yv.js",
 "./assets/CncQuoteDialog-Dr8ufWN5.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bw7SHILf.js",
 "./assets/CommandBox-BmrfXSc_.js",
 "./assets/CommunityPanel-BR1dNnt9.js",
 "./assets/CutListView-BGsmBaBB.js",
 "./assets/CutViewer-BDJVBhZ0.js",
 "./assets/DrawerBoxPage-CQZfOmu-.js",
 "./assets/DrawingSet-CmzM2VhJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BCn7Vs8_.js",
 "./assets/FeatureMenu-CGviNEnA.js",
 "./assets/FitDialog-fP5fhbgR.js",
 "./assets/FixtureCard-o9EzIWU1.js",
 "./assets/FridgePanelDialog-C07xc2nW.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BpF1XqyZ.js",
 "./assets/HoodPage-DEJpO7t4.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-C1JaWLGb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bxl8tU8-.js",
 "./assets/IslandBack-DlGrhB6C.js",
 "./assets/JobDetailsBox-CpXQ9Uxu.js",
 "./assets/LabelSheets--wj_aFpc.js",
 "./assets/MachineSetup-C5yqMG_n.js",
 "./assets/MatchOverlay-GBv36o_1.js",
 "./assets/MaterialSwap-Chd96z8h.js",
 "./assets/MeasureRoom-BbA7-lXt.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BQF7ulmM.js",
 "./assets/MoneyViews-Ciblsf9F.js",
 "./assets/NotComplete-D8wzomjc.js",
 "./assets/OrdersView-BwLmhees.js",
 "./assets/PartPicture-BNjHdO28.js",
 "./assets/PatternDialog-BZIznlAV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bkpt6iuo.js",
 "./assets/PurchasePanel-Dh6KCRVU.js",
 "./assets/QuoteDialog-BoCnNVDq.js",
 "./assets/ReportDialog-BjyV5mkh.js",
 "./assets/RevisionsPanel-e0-mNyVW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DoFjKCU1.js",
 "./assets/RoomPanel-Nuhw4Rdc.js",
 "./assets/RoomPlan-9oX1lvT0.js",
 "./assets/RunSheets-BYxoqlwl.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DXOlKjlP.js",
 "./assets/SetUpCnc-C8coTRu6.js",
 "./assets/ShapeCard-vtInZgQB.js",
 "./assets/ShapeMark-CRxYv-J1.js",
 "./assets/ShopDrawingsDialog-PKXwj3Xt.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DhcOFA3P.js",
 "./assets/ShortcutSheet-AsWLtnjv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DbA-CZey.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D1P4mVwp.js",
 "./assets/TallDoorsDialog-xf5b4syw.js",
 "./assets/WallEditor-BhP81M0t.js",
 "./assets/WallElevation-BhHUNusv.js",
 "./assets/WeekView-Bj3PcRrO.js",
 "./assets/WhatYouMake-4z2qbebp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CXa_HpNj.js",
 "./assets/assistant-CUCZ9q0u.js",
 "./assets/backupRun-B2PwSd5s.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Biz4YW4y.js",
 "./assets/bought-cabinets-D5LnQ-KT.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dg0AD8EH.js",
 "./assets/change-order-DmiueSO3.js",
 "./assets/changelog-CkKyaiM6.js",
 "./assets/cnc-BilpJb29.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-CSWvXTqi.js",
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
 "./assets/drawnStockNow-BG4vB9_S.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CJD34NFw.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-ClngYEEW.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-CWAdBKNU.js",
 "./assets/host-ChrSY2El.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CQfG8fCw.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CQTJoPu_.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BekR0WZh.js",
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
 "./assets/node.browser-BI_sXlG_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-Cl3kJSLf.js",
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
 "./assets/plugin-DOiH2TrW.js",
 "./assets/plugins-CTIyV4H4.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CSfceaJ-.js",
 "./assets/price-book-Cu4NwvGW.js",
 "./assets/priceBookStore-BHnk9E45.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Chgwtd8g.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BLoKTj4g.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-B26nH8fm.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-Cfm0FzIE.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-gx35XuGk.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DiXKgJ9n.js",
 "./assets/syncRun-BvflMUzm.js",
 "./assets/syncStatus-DoGYCgYW.js",
 "./assets/template-Ch7pZ09I.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-B671QhM5.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-XI3WWdl2.js",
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
