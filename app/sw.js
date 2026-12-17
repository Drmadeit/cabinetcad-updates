// CabinetCAD 0.7.252: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.252-d801cd24";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CrbKqA3s.js",
 "./assets/AccessoryPicker-CeEQiLPH.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CM8CBk6X.js",
 "./assets/ArrangeTools-BZnypL2h.js",
 "./assets/AssistantPanel-CvqRs1Xu.js",
 "./assets/BackupPlace-OrGv6MyG.js",
 "./assets/BallparkDialog-cYDAzqTP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ndIAkGT4.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CnCjbO6u.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C4boA6sZ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Ccd-Koux.js",
 "./assets/CabinetDrawing-C32-0W2Q.js",
 "./assets/CabinetParts-B8qSXRBr.js",
 "./assets/CadImport-CkrUycHK.js",
 "./assets/CarveDialog-BvUwt4dA.js",
 "./assets/CheatSheet-3a85u6i6.js",
 "./assets/CncPanel-DDThG4-_.js",
 "./assets/CncQuoteDialog-cEIvsGxS.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DLHH1RNu.js",
 "./assets/CommandBox-bZ22qCWW.js",
 "./assets/CommunityPanel-DoVlzOj8.js",
 "./assets/CutListView-CZB-yTbC.js",
 "./assets/CutViewer-CUNek4PB.js",
 "./assets/DrawerBoxPage-TAbfzXCN.js",
 "./assets/DrawingSet-BfHxogg9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DxLYGdYN.js",
 "./assets/FeatureMenu-ChaKN6LK.js",
 "./assets/FitDialog-C8jUPjbO.js",
 "./assets/FixtureCard-DcdVlQQh.js",
 "./assets/FridgePanelDialog-M4gvub1N.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BdWqNDln.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D6rDLREo.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-ctfVAI8Y.js",
 "./assets/InteriorEditor-D6rhZ6S4.js",
 "./assets/JobDetailsBox-DjlpQRos.js",
 "./assets/LabelSheets-CVvzDhaQ.js",
 "./assets/MachineSetup-DKywJip8.js",
 "./assets/MatchOverlay-B3uA3ktY.js",
 "./assets/MaterialSwap-DDtR-pqz.js",
 "./assets/MeasureRoom-BeZ0D0fe.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dy8Fy2gc.js",
 "./assets/MoneyViews-0LiEl_HD.js",
 "./assets/NotComplete-CG5hG29v.js",
 "./assets/OrdersView-20DJA9zc.js",
 "./assets/PartPicture-D-xpBUh8.js",
 "./assets/PatternDialog-D98Iltu2.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-NnjofnAt.js",
 "./assets/PurchasePanel-D0Y77DOq.js",
 "./assets/QuoteDialog-iwBNnUZN.js",
 "./assets/ReportDialog-DSccAMql.js",
 "./assets/RevisionsPanel-ozZ5ivy3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CBd3QAKy.js",
 "./assets/RoomPanel-DukgSOni.js",
 "./assets/RoomPlan-CX801p2J.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-ZumYkFBB.js",
 "./assets/SawPlanView-DSW1SzRs.js",
 "./assets/SetUpCnc-BokQf2NG.js",
 "./assets/ShapeCard-SuweuIoS.js",
 "./assets/ShapeMark-DMjvvmWd.js",
 "./assets/ShopDrawingsDialog-BIaVups4.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-W5PCC0Um.js",
 "./assets/ShortcutSheet-Chqni2wj.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DJj8dl_g.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-COBmlCoR.js",
 "./assets/TallDoorsDialog-D8rPaKi_.js",
 "./assets/WallEditor-8r9lmi2g.js",
 "./assets/WallElevation-C4HpiHvu.js",
 "./assets/WeekView-Dv3SJjlu.js",
 "./assets/WhatYouMake-DE5HARk1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-L4Jxk1mt.js",
 "./assets/backupRun-DUpfQAFp.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-isJO2uN4.js",
 "./assets/change-order-pWnlPTSp.js",
 "./assets/changelog-DB6aMMfX.js",
 "./assets/cnc-CIg4HJiM.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DunBUga2.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DfPxkJ7W.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DrMmww0Z.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-HjRy3aJ9.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D5pp4ef8.js",
 "./assets/outlinesOut-DrBbN1v0.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-OSrP4gor.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DZATwRUP.js",
 "./assets/price-book-DMxO1VWT.js",
 "./assets/priceBookStore-CsbqKlsh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DAPKWB2g.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-CDPi6Zid.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-tQkYkqO3.js",
 "./assets/syncRun-YrpQgKmE.js",
 "./assets/syncStatus-DNwQFeqD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-nWoVmTvR.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CV9zbYDF.js",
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
