// CabinetCAD 0.7.382: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.382-c802e3d2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D6we0a2t.js",
 "./assets/AccessoryPicker-B_SNpY8o.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DWDNzkKq.js",
 "./assets/ArrangeTools-LqSflyA-.js",
 "./assets/AssistantPanel-2DM36Olm.js",
 "./assets/BackupPlace-DT3g4w6N.js",
 "./assets/BallparkDialog-pgpcey-a.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-uaNsh-aJ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ofLJr6EB.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BFVdCMXM.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-bKQ0RPRY.js",
 "./assets/CabinetDrawing-kURhD5Hx.js",
 "./assets/CabinetParts-RJe_FX6X.js",
 "./assets/CadImport-D-PboD0l.js",
 "./assets/CarveDialog--ub-3p7K.js",
 "./assets/CheatSheet-BXXG_Jps.js",
 "./assets/CncPanel-7sqcaN15.js",
 "./assets/CncQuoteDialog-vuk3o__o.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CNKVxfWn.js",
 "./assets/CommandBox-C82J3JKF.js",
 "./assets/CommunityPanel-CX4bzo9j.js",
 "./assets/CutListView-l_jR_Bz9.js",
 "./assets/CutViewer-BKrDi6y_.js",
 "./assets/DrawerBoxPage-C90E7n33.js",
 "./assets/DrawingSet-BHtqz38X.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-vSu2kTpe.js",
 "./assets/FeatureMenu-Dv8sjezF.js",
 "./assets/FitDialog-78lBeNN_.js",
 "./assets/FixtureCard-9mBUvfpn.js",
 "./assets/FridgePanelDialog-Bf0SEIMt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CcEmqjXK.js",
 "./assets/HoodPage-CRjtoHhB.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-zCr0S6N6.js",
 "./assets/InteriorEditor-CRA1DxtO.js",
 "./assets/IslandBack-DCeRAj-2.js",
 "./assets/JobDetailsBox-CpREGI1p.js",
 "./assets/LabelSheets-Cnqt0plw.js",
 "./assets/MachineSetup-DwIhmaTT.js",
 "./assets/MatchOverlay-Qo6rgerP.js",
 "./assets/MaterialSwap-Bqeb8wsF.js",
 "./assets/MeasureRoom-DyTknE2J.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-c_cgOp1e.js",
 "./assets/MoneyViews-DPx2DX0p.js",
 "./assets/NotComplete-DmDdO1bB.js",
 "./assets/OrdersView-jqpBWyve.js",
 "./assets/PartPicture-Bzp0eSTT.js",
 "./assets/PatternDialog-CoZ4DWcT.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DeeM_qZ8.js",
 "./assets/PurchasePanel-Bi0R8FLY.js",
 "./assets/QuoteDialog-jLNl1RYB.js",
 "./assets/ReportDialog-BmMjKlzc.js",
 "./assets/RevisionsPanel-QaUVMeCk.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-iTm1mqjr.js",
 "./assets/RoomPanel-f1WtQ5QF.js",
 "./assets/RoomPlan-CyZAoDCr.js",
 "./assets/RunSheets-BVlD7weC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dp2N7R8p.js",
 "./assets/SetUpCnc-mOq8e_Lx.js",
 "./assets/ShapeCard-Djn6Seue.js",
 "./assets/ShapeMark-DiUBfScY.js",
 "./assets/ShopDrawingsDialog-BBhGsnoL.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ntiBi7z8.js",
 "./assets/ShortcutSheet-i1frBoP2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-n39xE_qQ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CRxA-vG8.js",
 "./assets/TallDoorsDialog-k4Xt6uOw.js",
 "./assets/WallEditor-DXuM92wF.js",
 "./assets/WallElevation-BdkgOQQ5.js",
 "./assets/WeekView-L7KJ_aA6.js",
 "./assets/WhatYouMake-XPEXEjqt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BboS0qiV.js",
 "./assets/assistant-DjtVUa2R.js",
 "./assets/backupRun-BNlokKMQ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-WlgGkqRO.js",
 "./assets/bought-cabinets-DRi2OwT7.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DwHqgL1o.js",
 "./assets/change-order-CU4Je9t4.js",
 "./assets/changelog-Mvn2jrmf.js",
 "./assets/cnc-Du8qhfK7.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-qRE-xbMt.js",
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
 "./assets/drawnStockNow-D12LTtGo.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BZ2NTaO3.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Brk8mvmU.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-B8LsIhB9.js",
 "./assets/host-DnhJCZmC.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DpeTByLb.js",
 "./assets/interior-BxOOwf3o.js",
 "./assets/island-back-C4CKrv-J.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ka7aIrCC.js",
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
 "./assets/node.browser-CMRMt5sG.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-BxVbcKBy.js",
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
 "./assets/plugin-CEiBsKr2.js",
 "./assets/plugins-DaL4Lstn.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-TGOcpkNo.js",
 "./assets/price-book-5S_hgkqL.js",
 "./assets/priceBookStore-Crh-9eaf.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B2NspyXt.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DHFWVBnV.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-D3SD1lBh.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-B6R1o0Wl.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-CKgLPJW4.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C_RnCWCM.js",
 "./assets/syncRun-_8kde-4T.js",
 "./assets/syncStatus-Y76D8BRa.js",
 "./assets/template-BbQvKGEn.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-pJDsCZux.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DG2eawBM.js",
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
