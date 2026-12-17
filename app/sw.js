// CabinetCAD 0.7.248: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.248-1f072f39";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BTR0HJ6T.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-oiEkHLck.js",
 "./assets/AccountPlace-BYZAN6Ui.js",
 "./assets/ArrangeTools-D2JQoMQd.js",
 "./assets/AssistantPanel-DC210nTg.js",
 "./assets/BackupPlace-dnsG3Yz8.js",
 "./assets/BallparkDialog-DzCc5TyN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DfCmaqt7.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BaGHP9dG.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CpMo8MYc.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DgW7aVbv.js",
 "./assets/CabinetDrawing-v0H8Kl6P.js",
 "./assets/CabinetParts-bwmBwt2w.js",
 "./assets/CadImport-DJ3pDO64.js",
 "./assets/CarveDialog-DO9Ttf6J.js",
 "./assets/CheatSheet-CruNXmq1.js",
 "./assets/CncPanel-CClVzFSk.js",
 "./assets/CncQuoteDialog-CxaoHYi4.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DPBZYKPh.js",
 "./assets/CommandBox-DfcHRzw5.js",
 "./assets/CommunityPanel-BYAiN6l9.js",
 "./assets/CutListView-BW5mAtMc.js",
 "./assets/CutViewer-C24OaV8A.js",
 "./assets/DrawerBoxPage-BmbkGQz-.js",
 "./assets/DrawingSet-DIwITZXk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CAylXXvQ.js",
 "./assets/FeatureMenu-C9IvsDvd.js",
 "./assets/FitDialog-Cbf-pulz.js",
 "./assets/FixtureCard-B6ABEC_p.js",
 "./assets/FridgePanelDialog-CZ0l7BPx.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C9kNodiy.js",
 "./assets/HoodPage-BCFuaFDo.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DIcnV4v-.js",
 "./assets/InteriorEditor-BmXmrTYY.js",
 "./assets/JobDetailsBox-C8Egrygg.js",
 "./assets/LabelSheets-CECjqJ_D.js",
 "./assets/MachineSetup-Cgu1W3qG.js",
 "./assets/MatchOverlay-DAGes-vm.js",
 "./assets/MaterialSwap-D0KXS12m.js",
 "./assets/MeasureRoom-BbnRed7C.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CsfS81It.js",
 "./assets/MoneyViews-BvdZvG4i.js",
 "./assets/NotComplete-CKDKdg0o.js",
 "./assets/OrdersView-CabvTZnI.js",
 "./assets/PartPicture-B-XqQSdN.js",
 "./assets/PatternDialog-dxJwNilv.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BX_X9o-r.js",
 "./assets/PurchasePanel-BAJ2RNxR.js",
 "./assets/QuoteDialog-yckal8ny.js",
 "./assets/ReportDialog-qr2poRs1.js",
 "./assets/RevisionsPanel-Cl4stU9G.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-rmZXBZim.js",
 "./assets/RoomPanel-Dw6T-YHe.js",
 "./assets/RoomPlan-_NEs2tVa.js",
 "./assets/RunSheets-BVkJxqX9.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DPupQA-k.js",
 "./assets/SetUpCnc-CHZSJZzC.js",
 "./assets/ShapeCard-C3qHZ6SO.js",
 "./assets/ShapeMark-CSB2Ms8E.js",
 "./assets/ShopDrawingsDialog-DzDFJ0WN.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CfQmwcUy.js",
 "./assets/ShortcutSheet-Dvm69jam.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-oXbAdOOG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BPZ7m_Ps.js",
 "./assets/TallDoorsDialog-DAInmDI3.js",
 "./assets/WallEditor-K0CuKgIc.js",
 "./assets/WallElevation-jVc4AF07.js",
 "./assets/WeekView-BMT1Vl1L.js",
 "./assets/WhatYouMake-DBRWWaJj.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DIXy_cRj.js",
 "./assets/backupRun-BDyrjjOb.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BxY2eNRP.js",
 "./assets/change-order-Cjt-tzqf.js",
 "./assets/changelog-DOo_wfWX.js",
 "./assets/cnc-CMJc6gOB.js",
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
 "./assets/drawnStockNow-DbgnThtc.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B6orvppQ.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CuH-DtQT.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-GSqQeEnV.js",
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
 "./assets/node.browser-BwpUAr2l.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-eH8a7MaV.js",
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
 "./assets/plugins-N1qO2jlD.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-2S6t2ssd.js",
 "./assets/price-book-BTwn6v0h.js",
 "./assets/priceBookStore-Cgl3PKWl.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CpOMNu2q.js",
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
 "./assets/sketchExport-cCm6JKZr.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Xm6Omrlr.js",
 "./assets/syncRun-DkgdIxOx.js",
 "./assets/syncStatus-V6GPr2tN.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-inWcDEtY.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BmiGozHV.js",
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
