// CabinetCAD 0.7.291: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.291-7302a7ef";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DJbiqhsz.js",
 "./assets/AccessoryPicker-6KviQo_6.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D7Ga4X41.js",
 "./assets/ArrangeTools-B3utLKaf.js",
 "./assets/AssistantPanel-DTQ6MVas.js",
 "./assets/BackupPlace-D1WiVR3l.js",
 "./assets/BallparkDialog-B_IDgdBm.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DedLplTv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Ml-I7d0R.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BldaVX5d.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-ByhdM1KB.js",
 "./assets/CabinetDrawing-nhnE3cZk.js",
 "./assets/CabinetParts-DOy_2pca.js",
 "./assets/CadImport-D_IIKZn-.js",
 "./assets/CarveDialog-B8WOdwEk.js",
 "./assets/CheatSheet-EbhZCQeW.js",
 "./assets/CncPanel-D4S09Zur.js",
 "./assets/CncQuoteDialog-B8S48gii.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DcEkHeF7.js",
 "./assets/CommandBox-C3zS2Uqo.js",
 "./assets/CommunityPanel-B0WnRqY3.js",
 "./assets/CutListView-C2coLLwt.js",
 "./assets/CutViewer-gnvKG0wt.js",
 "./assets/DrawerBoxPage-OHrU0XB3.js",
 "./assets/DrawingSet-VoOaaX_Q.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CjO0VK_h.js",
 "./assets/FeatureMenu-BM7Vx4XZ.js",
 "./assets/FitDialog-CfDtpj5F.js",
 "./assets/FixtureCard--BcxN5ha.js",
 "./assets/FridgePanelDialog-JDFKbbJc.js",
 "./assets/HardwarePicker-BHwoEbh2.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-BpIDVceT.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CRO9mBVG.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DcrXB9cV.js",
 "./assets/JobDetailsBox-CPki_FzL.js",
 "./assets/LabelSheets-Cdttg7Bd.js",
 "./assets/MachineSetup-ndmd_G4N.js",
 "./assets/MatchOverlay-BMwXwNWo.js",
 "./assets/MaterialSwap-BG2KCqkn.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-hvMzZ2c4.js",
 "./assets/Model3D-DEXpkZPt.js",
 "./assets/MoneyViews-Cvh7UNv1.js",
 "./assets/NotComplete-B2UWpmvn.js",
 "./assets/OrdersView-DwXDJ6xO.js",
 "./assets/PartPicture-NIlGJJdb.js",
 "./assets/PatternDialog-CjCHMG81.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CCBumg9m.js",
 "./assets/PurchasePanel-maoXDy4G.js",
 "./assets/QuoteDialog-C2ipXpkF.js",
 "./assets/ReportDialog-CR2r5t8Z.js",
 "./assets/RevisionsPanel-CXLb56uE.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DCszFZa1.js",
 "./assets/RoomPanel-BIk7KvfR.js",
 "./assets/RoomPlan-B0HaA7Hv.js",
 "./assets/RunSheets-DeDolMSW.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B4ZXmpZR.js",
 "./assets/SetUpCnc-CeWVBZeA.js",
 "./assets/ShapeCard-CNkDA-QS.js",
 "./assets/ShapeMark-BE5Uoy1h.js",
 "./assets/ShopDrawingsDialog-D1pCWKzS.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C-B7nBJq.js",
 "./assets/ShortcutSheet-B006MzGp.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C7tBw95e.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-NUPZotwF.js",
 "./assets/TallDoorsDialog-DtrNlOvb.js",
 "./assets/WallEditor-B29fUGbO.js",
 "./assets/WallElevation-BTLYGYEt.js",
 "./assets/WeekView-C3QSSK1D.js",
 "./assets/WhatYouMake-DuV75LrH.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-c2bJGvKL.js",
 "./assets/backupRun-B-C0SSRl.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DPCk7TdO.js",
 "./assets/change-order-DtGQpVuG.js",
 "./assets/changelog-DWy-MTJm.js",
 "./assets/cnc-BHNxhw5V.js",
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
 "./assets/drawnStockNow-YPfRRucL.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BhLXPcDp.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Bkejy90B.js",
 "./assets/index-BkD5tMv0.css",
 "./assets/index-QX-XxooV.js",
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
 "./assets/model-Dl8Lezkv.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DAi12YL1.js",
 "./assets/outlinesOut-DtB6okd_.js",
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
 "./assets/plugins-EJjetsBM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-2kmn2Ytm.js",
 "./assets/price-book-oweQQRzm.js",
 "./assets/priceBookStore-ZHgzYYYK.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BOuBdxm3.js",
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
 "./assets/shopViews-6t_pfE9s.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-exxzSVV6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DqauaYDE.js",
 "./assets/syncRun-BDp2znVg.js",
 "./assets/syncStatus-B66vM4fX.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BU-DH7jl.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CBH-Wd5g.js",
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
