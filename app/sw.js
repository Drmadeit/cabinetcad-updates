// CabinetCAD 0.7.277: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.277-2622a966";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-OZcabP1w.js",
 "./assets/AccessoryPicker-jH1aCycD.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DIvUvhwc.js",
 "./assets/ArrangeTools-B2dOHO3e.js",
 "./assets/AssistantPanel-wMsJwlRE.js",
 "./assets/BackupPlace-BZMdhP7s.js",
 "./assets/BallparkDialog-UWg3LG9N.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CJgYEkJc.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DI8n_iAp.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CJJ7WCdz.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C53g2spI.js",
 "./assets/CabinetDrawing-CKRaizKQ.js",
 "./assets/CabinetParts-CH5V-tCo.js",
 "./assets/CadImport-BfpvoAZH.js",
 "./assets/CarveDialog-BOiENP0A.js",
 "./assets/CheatSheet-Ql_0PX_B.js",
 "./assets/CncPanel-feZSMjAg.js",
 "./assets/CncQuoteDialog-Cp2MA-bA.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DDutpdFp.js",
 "./assets/CommandBox-CSmKUz-s.js",
 "./assets/CommunityPanel-1yE34vAv.js",
 "./assets/CutListView-C8ROasmq.js",
 "./assets/CutViewer-n4Liah4n.js",
 "./assets/DrawerBoxPage-BVrXClSa.js",
 "./assets/DrawingSet-_Wilc1nH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dh8lbGUO.js",
 "./assets/FeatureMenu-CLj2C9uQ.js",
 "./assets/FitDialog-BseLPV9I.js",
 "./assets/FixtureCard-7SYSOPM4.js",
 "./assets/FridgePanelDialog-BYatXjrh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bfb6fwJ-.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-tw22cEYA.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BWLpUBky.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DZdPn-7u.js",
 "./assets/JobDetailsBox-CjWrkz-q.js",
 "./assets/LabelSheets-CmCqsd9j.js",
 "./assets/MachineSetup-C-bYDEz2.js",
 "./assets/MatchOverlay-WGWhoBf_.js",
 "./assets/MaterialSwap--9jK3XTO.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-UZjdeacv.js",
 "./assets/Model3D-DmqhQLzO.js",
 "./assets/MoneyViews-BjuBaEAd.js",
 "./assets/NotComplete-CPItv8Fe.js",
 "./assets/OrdersView-oXEdXFpa.js",
 "./assets/PartPicture-BcrmPEEb.js",
 "./assets/PatternDialog-wCK8_loM.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cw7LCJ5E.js",
 "./assets/PurchasePanel-WEXQ1a93.js",
 "./assets/QuoteDialog-RLPzWPf4.js",
 "./assets/ReportDialog-BA4i7Fdy.js",
 "./assets/RevisionsPanel-B4TK5W9q.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-KFHXAebZ.js",
 "./assets/RoomPanel-Oh4Tq8Xl.js",
 "./assets/RoomPlan-CqNsgZnl.js",
 "./assets/RunSheets-BLd78CPb.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Ab9K1OtD.js",
 "./assets/SetUpCnc-B_VYqJnv.js",
 "./assets/ShapeCard-DhPi7Pzz.js",
 "./assets/ShapeMark-B441gDXC.js",
 "./assets/ShopDrawingsDialog-CHiLYUUP.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-sqBCtZUU.js",
 "./assets/ShortcutSheet-BhPWSPAa.js",
 "./assets/SignOffDialog-BA1a5RHD.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B_SdDWv4.js",
 "./assets/TallDoorsDialog-BW8kBuqn.js",
 "./assets/WallEditor-ZrZBsG7o.js",
 "./assets/WallElevation-BzQox1H3.js",
 "./assets/WeekView-DTbZ9p8C.js",
 "./assets/WhatYouMake-rPgc7zFn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-tRXFO98t.js",
 "./assets/backupRun-LeD-mLqf.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-NVrw1Qzd.js",
 "./assets/change-order-CSo696J0.js",
 "./assets/changelog-2DtyvpgB.js",
 "./assets/cnc-C-e4N6jT.js",
 "./assets/commands-CJy6pniI.js",
 "./assets/commands-Co1dOQIK.js",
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
 "./assets/drawnStockNow-BY3zYjVK.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CycntHj0.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DBROhefe.js",
 "./assets/index-BIAeWrj1.js",
 "./assets/index-DTN6GXV9.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D5deQ4c3.js",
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
 "./assets/node.browser-BByCPa3z.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DE-EtoOj.js",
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
 "./assets/plugins-BKhTwvsu.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DX0eERf4.js",
 "./assets/price-book-CSNngAeG.js",
 "./assets/priceBookStore-CzAXEyfh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BRECJDam.js",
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
 "./assets/sketchExport-BklBZgVx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DRjBPps2.js",
 "./assets/syncRun-CQZgq_kc.js",
 "./assets/syncStatus-CVWNIiFH.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DxcchDfs.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D4XaotkH.js",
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
