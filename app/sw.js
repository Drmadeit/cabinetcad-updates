// CabinetCAD 0.7.366: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.366-13f8ecdd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DtmaeirG.js",
 "./assets/AccessoryPicker-D3QBf5QD.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bz4dkmXB.js",
 "./assets/ArrangeTools-Bx_ZvgUR.js",
 "./assets/AssistantPanel-DMvyYUbK.js",
 "./assets/BackupPlace-C0mBhEKf.js",
 "./assets/BallparkDialog-C59Cj0pR.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-tvS3NBeb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-RK2lEvh2.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DWfOVf-N.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-UyRy-Lcj.js",
 "./assets/CabinetDrawing-DVPZ-ZmD.js",
 "./assets/CabinetParts-ywlpNBrX.js",
 "./assets/CadImport-DNrTfmiO.js",
 "./assets/CarveDialog-CdXqFquE.js",
 "./assets/CheatSheet-BI9yARGw.js",
 "./assets/CncPanel-CJi_-iAM.js",
 "./assets/CncQuoteDialog-D8wMLhrO.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-tAsJaTpS.js",
 "./assets/CommandBox-CEkqzc_Z.js",
 "./assets/CommunityPanel-BHWfIhY8.js",
 "./assets/CutListView-DTtyQZJM.js",
 "./assets/CutViewer-BqQ380P7.js",
 "./assets/DrawerBoxPage-CXOFql0m.js",
 "./assets/DrawingSet-DPeS0p3f.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CkGKlzaz.js",
 "./assets/FeatureMenu--EUFAC6b.js",
 "./assets/FitDialog-CEeGW5x5.js",
 "./assets/FixtureCard-C727t2Ys.js",
 "./assets/FridgePanelDialog-BrhatRpu.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BzTLiLfz.js",
 "./assets/HoodPage-Cc8dZXZY.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-B7S-WKDT.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BIKM9ECw.js",
 "./assets/IslandBack-CxiZmd5p.js",
 "./assets/JobDetailsBox-BX5h-l3e.js",
 "./assets/LabelSheets-p0pgl67U.js",
 "./assets/MachineSetup-DmMdKrCI.js",
 "./assets/MatchOverlay-DV8WcbaI.js",
 "./assets/MaterialSwap-D7shurg6.js",
 "./assets/MeasureRoom-DXT6eD-P.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cn_aVY4v.js",
 "./assets/MoneyViews-C1R_hlAx.js",
 "./assets/NotComplete-N4aKwU8u.js",
 "./assets/OrdersView-DmoOdvlK.js",
 "./assets/PartPicture-DEgv2Q-O.js",
 "./assets/PatternDialog-DHgRH12-.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BlR1QDZJ.js",
 "./assets/PurchasePanel-CDUPQ0fL.js",
 "./assets/QuoteDialog-CskHLN9X.js",
 "./assets/ReportDialog-C7F0c60K.js",
 "./assets/RevisionsPanel-BBZKKTXr.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-xAKRqI8e.js",
 "./assets/RoomPanel-CWaIzxIy.js",
 "./assets/RoomPlan-C1nJZC8J.js",
 "./assets/RunSheets-CZ1iatUS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B2RlV1ho.js",
 "./assets/SetUpCnc-Cm3OUoFx.js",
 "./assets/ShapeCard-WwUVKSRF.js",
 "./assets/ShapeMark-COFdYk86.js",
 "./assets/ShopDrawingsDialog-DNED0sQ9.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-m75WW6A5.js",
 "./assets/ShortcutSheet-CdJPzgJZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-NUFQLOZ4.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-5RtUSvy7.js",
 "./assets/TallDoorsDialog-D6XfHFSz.js",
 "./assets/WallEditor-CRoKwPmP.js",
 "./assets/WallElevation--eoM8oY5.js",
 "./assets/WeekView-BWer7wT8.js",
 "./assets/WhatYouMake-C0zji22k.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CQV9gjnU.js",
 "./assets/assistant-DESkTEWu.js",
 "./assets/backupRun-BidcnZtC.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DlVBCvqe.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CYz4Gi1l.js",
 "./assets/change-order-BBVtYPya.js",
 "./assets/changelog-DjcbCqnL.js",
 "./assets/cnc-D6UqQKFC.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-CQnphR2C.js",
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
 "./assets/drawnStockNow-DjeDOUOG.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-D3yercVV.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-uitiQ5XW.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-BQN097Pp.js",
 "./assets/host-uAB9rYpP.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-B-I29HFZ.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-DqFomKp4.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DSv4q0Cy.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-D9iwlTVb.js",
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
 "./assets/plugin-CK1l5mpv.js",
 "./assets/plugins-Cn-XrndZ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-De-jyHKo.js",
 "./assets/price-book-CJKaaEnW.js",
 "./assets/priceBookStore-sx_GQV3c.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DQAXHPcX.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DVx3mxIR.js",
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
 "./assets/sheets-CqdXWuRH.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-C8ciKHzI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DZKuTg4o.js",
 "./assets/syncRun-B3GIm9ml.js",
 "./assets/syncStatus-vkmwGt74.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BTPekMn5.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CyLR9uSD.js",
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
