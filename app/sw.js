// CabinetCAD 0.7.287: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.287-ddb7637a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CSEgIYMf.js",
 "./assets/AccessoryPicker-Crj-BjbB.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D6SMFtWn.js",
 "./assets/ArrangeTools-Bsj6OotL.js",
 "./assets/AssistantPanel-B5jql6iT.js",
 "./assets/BackupPlace-Ju2tUjdZ.js",
 "./assets/BallparkDialog-CDrD02XA.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DniIcY0c.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CJzYkcsm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-U_Y65ta0.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-8Y0Kvwr3.js",
 "./assets/CabinetDrawing-y-Qp4Paw.js",
 "./assets/CabinetParts-Tfm-1S5L.js",
 "./assets/CadImport-bKUi3IEX.js",
 "./assets/CarveDialog-BKTdT6-K.js",
 "./assets/CheatSheet-C3AvQhO-.js",
 "./assets/CncPanel-Dxj2cY5i.js",
 "./assets/CncQuoteDialog-CsJ7IFI6.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-t5Yl6am-.js",
 "./assets/CommandBox-CsXxjv0s.js",
 "./assets/CommunityPanel-CDEtXebG.js",
 "./assets/CutListView-BLjx_30H.js",
 "./assets/CutViewer-DnjVtNFO.js",
 "./assets/DrawerBoxPage-DgKw91L9.js",
 "./assets/DrawingSet-8-qC3Acx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BK0vBvIp.js",
 "./assets/FeatureMenu-Di73FpcU.js",
 "./assets/FitDialog-B7W6WNUT.js",
 "./assets/FixtureCard-S91kjB0g.js",
 "./assets/FridgePanelDialog-Cisvu5ct.js",
 "./assets/HardwarePicker-B84Lvmy-.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-vZ6QT007.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BFe9Avy8.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DV6U5s7A.js",
 "./assets/JobDetailsBox-Sqfa02bd.js",
 "./assets/LabelSheets-BGCWeZZt.js",
 "./assets/MachineSetup-BC4ianWn.js",
 "./assets/MatchOverlay-ulI5COV_.js",
 "./assets/MaterialSwap-DQokkNed.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-WRvWK4N2.js",
 "./assets/Model3D-DgIgzVMI.js",
 "./assets/MoneyViews-DWNvPk-V.js",
 "./assets/NotComplete-DIDkkbfq.js",
 "./assets/OrdersView-D93lQSx0.js",
 "./assets/PartPicture-DjZvMaHp.js",
 "./assets/PatternDialog-lW8zOEeC.js",
 "./assets/Photos-B4GTqcHH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-KO94I7z7.js",
 "./assets/QuoteDialog-IMhjE_dm.js",
 "./assets/ReportDialog-7JGSiPV6.js",
 "./assets/RevisionsPanel-DiwFAKCn.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-nV-cuoUE.js",
 "./assets/RoomPanel-DUDNv3OT.js",
 "./assets/RoomPlan-Bandg4G9.js",
 "./assets/RunSheets-BK2OSmaO.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CbvYVvis.js",
 "./assets/SetUpCnc-BAdwlFdB.js",
 "./assets/ShapeCard-D5wTDLPc.js",
 "./assets/ShapeMark-BwgdWyYE.js",
 "./assets/ShopDrawingsDialog-Dvvnvq8U.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BfReuC8J.js",
 "./assets/ShortcutSheet-Evybp9mf.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CkQMLTMQ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-pgsMb4XT.js",
 "./assets/TallDoorsDialog-DxKZPGQD.js",
 "./assets/WallEditor-BeoXB3xX.js",
 "./assets/WallElevation-CwvITyPr.js",
 "./assets/WeekView-BlpYEs-H.js",
 "./assets/WhatYouMake-D0GkH4en.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DYXC9KBc.js",
 "./assets/backupRun-DKR9Kkk3.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DnOuJhwQ.js",
 "./assets/change-order-BR5vs3FN.js",
 "./assets/changelog-DizcFdRi.js",
 "./assets/cnc-DK4kMunD.js",
 "./assets/commands-DLzNRWdn.js",
 "./assets/commands-Jn8cnMU9.js",
 "./assets/commands-hzGiO-Np.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-COTZ8SZT.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-UW_KNMBE.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-7he2CIl6.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DmIs7cUB.js",
 "./assets/index-BkD5tMv0.css",
 "./assets/index-Dm_omnku.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DZaYlKjf.js",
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
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D9aLJWCg.js",
 "./assets/outlinesOut-Hei1_fmX.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CHTIeWKm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CPKrGWZh.js",
 "./assets/price-book-DB2A_ws1.js",
 "./assets/priceBookStore-qH9dxJVw.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DI0cQFtT.js",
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
 "./assets/sketchExport-DSGlJ3NS.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DHl0FFky.js",
 "./assets/syncRun-DsqzTYhI.js",
 "./assets/syncStatus-Bg9PQ9lM.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BFsN_sSx.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Dyh1p60h.js",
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
