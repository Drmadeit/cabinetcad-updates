// CabinetCAD 0.7.385: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.385-3dcb2dac";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-y1dwLDmm.js",
 "./assets/AccessoryPicker-DII_-Krh.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-2rSZ-YIl.js",
 "./assets/ArrangeTools-f2WOhsyM.js",
 "./assets/AssistantPanel-C7WsMfGR.js",
 "./assets/BackupPlace-OTVtV1ej.js",
 "./assets/BallparkDialog-UobUFIY4.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BUExayr2.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BwLw-o5q.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-G5_7qEam.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BkZbXGCa.js",
 "./assets/CabinetDrawing-DFCdWhXe.js",
 "./assets/CabinetParts-Bx3qno7c.js",
 "./assets/CadImport-NNxJuL8B.js",
 "./assets/CarveDialog-BctyUQj2.js",
 "./assets/CheatSheet-ByJZAjPS.js",
 "./assets/CncPanel-BHGr-Wl2.js",
 "./assets/CncQuoteDialog-ChAAB_0e.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DMRnJ_A_.js",
 "./assets/CommandBox-161qAdVt.js",
 "./assets/CommunityPanel-BbdefvCm.js",
 "./assets/CutListView-D84wACdG.js",
 "./assets/CutViewer-DLLdp1Eg.js",
 "./assets/DrawerBoxPage-DOLzkXH0.js",
 "./assets/DrawingSet-B11DA18l.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dh1TAw9p.js",
 "./assets/FeatureMenu-L2q1dxJA.js",
 "./assets/FitDialog-BnW1kYeg.js",
 "./assets/FixtureCard-DETS6S3w.js",
 "./assets/FridgePanelDialog-Bb01gSQh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CnS1imN7.js",
 "./assets/HoodPage-DFyTGVGr.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-BE_kHCEz.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DzFbdhKu.js",
 "./assets/IslandBack-BKsw3Rq3.js",
 "./assets/JobDetailsBox-C1E9bQ11.js",
 "./assets/LabelSheets-CKj24iVm.js",
 "./assets/MachineSetup-BWyFTgfT.js",
 "./assets/MatchOverlay-lvcTGk01.js",
 "./assets/MaterialSwap-6UURyyOK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-pG0oi7y0.js",
 "./assets/Model3D-BWvSWUKy.js",
 "./assets/MoneyViews-BVh-PtCe.js",
 "./assets/NotComplete-B9OHaGjQ.js",
 "./assets/OrdersView-Db4tMULQ.js",
 "./assets/PartPicture-B5ue2fBy.js",
 "./assets/PatternDialog-CjQpv0f4.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CLoHhwv0.js",
 "./assets/PurchasePanel-BZNjBwwf.js",
 "./assets/QuoteDialog-Df18KYoH.js",
 "./assets/ReportDialog-DrHPuSmB.js",
 "./assets/RevisionsPanel-BnjkijP5.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DfpRkyj6.js",
 "./assets/RoomPanel-B9Xw168X.js",
 "./assets/RoomPlan-Cg9Vs13a.js",
 "./assets/RunSheets-DcohjHgP.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dq3gfjwt.js",
 "./assets/SetUpCnc-If53076B.js",
 "./assets/ShapeCard-BV8Vurdw.js",
 "./assets/ShapeMark-DKFBSrmh.js",
 "./assets/ShopDrawingsDialog-DvdOtxV6.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DwLEfLIU.js",
 "./assets/ShortcutSheet-CsP7_KMS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C6vuhDaT.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C6g5jf6Y.js",
 "./assets/TallDoorsDialog-D5Q7OkUp.js",
 "./assets/WallEditor--cXVzMZn.js",
 "./assets/WallElevation-DB-fp5Z8.js",
 "./assets/WeekView-2dNaF11X.js",
 "./assets/WhatYouMake-vOmci38L.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BkOtYWFY.js",
 "./assets/assistant-k6AuYuU3.js",
 "./assets/backupRun-VLmS34bJ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BJFWF0Vl.js",
 "./assets/bought-cabinets-aAaDCYvD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DgyQoxdK.js",
 "./assets/change-order-DZO8oToj.js",
 "./assets/changelog-CK1kzKj-.js",
 "./assets/cnc-D8LYtvRw.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-W9U55L9N.js",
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
 "./assets/drawnStockNow---K2n8nA.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DJpxxMqV.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-egpQB09G.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-B6ylzxgc.js",
 "./assets/host-BKl9uNVx.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Bce_TXfW.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-BrNF4CjD.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D1hT64WO.js",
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
 "./assets/node.browser-BMybGKBw.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-Cvr2Rece.js",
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
 "./assets/plugin-DGUAKwAR.js",
 "./assets/plugins-0Qxwvr3O.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DRa6ksEn.js",
 "./assets/price-book-BTj46OBz.js",
 "./assets/priceBookStore-7D_TG5iX.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-PfxBHEtP.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DkAO0Kgt.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-BECih32B.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-NXqUQWGi.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-iG4lqFoi.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cy4LMD_h.js",
 "./assets/syncRun-CF7sLVXy.js",
 "./assets/syncStatus-CZYl_svZ.js",
 "./assets/template-YQ2j5KsT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-ChW7tY-2.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DN7OyZ0d.js",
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
