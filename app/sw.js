// CabinetCAD 0.7.262: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.262-43f2acf5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BK_FVNxE.js",
 "./assets/AccessoryPicker-4v_aRnmv.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DQpMONJU.js",
 "./assets/ArrangeTools-BgQk6mUS.js",
 "./assets/AssistantPanel-_uHE5_BD.js",
 "./assets/BackupPlace-BDLNawm6.js",
 "./assets/BallparkDialog-Cr9mA4qc.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-0No1FNl6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CQq-cTL8.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-L6HGbdwn.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BXNVd7CK.js",
 "./assets/CabinetDrawing-BODnpPSZ.js",
 "./assets/CabinetParts-CCvKoJrs.js",
 "./assets/CadImport-B3d3FR_z.js",
 "./assets/CarveDialog-C_C5L2dm.js",
 "./assets/CheatSheet-CJ-NB78T.js",
 "./assets/CncPanel-CBmJ6ADA.js",
 "./assets/CncQuoteDialog-B1oFiYyW.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DscXBlS5.js",
 "./assets/CommandBox-DzKnzyI2.js",
 "./assets/CommunityPanel-CZiM2LXU.js",
 "./assets/CutListView-BIzLMaTY.js",
 "./assets/CutViewer-B1RhLrBv.js",
 "./assets/DrawerBoxPage-BvvmfBsX.js",
 "./assets/DrawingSet-ZZDYEcKR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CwdVfOEz.js",
 "./assets/FeatureMenu-BKCFnQmz.js",
 "./assets/FitDialog-BvNRtiWt.js",
 "./assets/FixtureCard-DtJyx767.js",
 "./assets/FridgePanelDialog-DaNirrdM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BxZp6ac8.js",
 "./assets/HoodPage-Ce84mVOX.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Kz7pb13L.js",
 "./assets/InteriorEditor-B54-gVCK.js",
 "./assets/JobDetailsBox-CH_YAUAc.js",
 "./assets/LabelSheets-BxP6hbOX.js",
 "./assets/MachineSetup-B92cIbhM.js",
 "./assets/MatchOverlay-DzR2Tf37.js",
 "./assets/MaterialSwap-BRMEljI0.js",
 "./assets/MeasureRoom-CozcArxR.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-jSSe6tkF.js",
 "./assets/MoneyViews-M8bQFSRW.js",
 "./assets/NotComplete-Dtsvrfe2.js",
 "./assets/OrdersView-CJ0EKOUJ.js",
 "./assets/PartPicture-Cj_MK-WI.js",
 "./assets/PatternDialog-BMuhb28j.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DdNVhaNl.js",
 "./assets/PurchasePanel-z2dYv0i5.js",
 "./assets/QuoteDialog-CYlqWRDB.js",
 "./assets/ReportDialog-DMViGh9p.js",
 "./assets/RevisionsPanel-BGDCaCrS.js",
 "./assets/Room3D-BPTT3Q6x.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel--j6JVlFf.js",
 "./assets/RoomPlan-BRnSvMSK.js",
 "./assets/RunSheets-COhyGOY-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CYRY11NZ.js",
 "./assets/SetUpCnc-BHTZDO88.js",
 "./assets/ShapeCard-T1sBYbu2.js",
 "./assets/ShapeMark-BzqHE6M9.js",
 "./assets/ShopDrawingsDialog-C9ahatD4.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BjhgmEaQ.js",
 "./assets/ShortcutSheet-6zPK_6kV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DUaYuj1F.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DjpTH4hZ.js",
 "./assets/TallDoorsDialog-C9iGS0YO.js",
 "./assets/WallEditor-DcROIcDT.js",
 "./assets/WallElevation-CC0JfOVn.js",
 "./assets/WeekView-B0eeO7gD.js",
 "./assets/WhatYouMake-BxlH8hOF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D8JDUV9R.js",
 "./assets/backupRun-LG5z0ljb.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BenE-oP5.js",
 "./assets/change-order-CBldQJ9I.js",
 "./assets/changelog-CqBK6VuJ.js",
 "./assets/cnc-QBiCUODB.js",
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
 "./assets/drawnStockNow-DceDeMmB.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BwbmxoKj.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-D7YM0A-5.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-DUCiKAQI.js",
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
 "./assets/node.browser-BA-Q7kqc.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-NEs1hyiN.js",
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
 "./assets/plugins-6ycDoULJ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BRktoGQ7.js",
 "./assets/price-book-DNyz_uRb.js",
 "./assets/priceBookStore-CADdz9e1.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CqtpRjRD.js",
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
 "./assets/sketchExport-C6zZmxfe.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C82foSqQ.js",
 "./assets/syncRun-BztHDF_9.js",
 "./assets/syncStatus-BSFwl39m.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-drgA-V6_.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CPBol-9N.js",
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
