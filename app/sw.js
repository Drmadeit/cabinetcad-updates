// CabinetCAD 0.7.242: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.242-06e69fa5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DHv3FnHG.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-vSBYWk5y.js",
 "./assets/AccountPlace-B278AYUb.js",
 "./assets/ArrangeTools-BSsp0UV3.js",
 "./assets/AssistantPanel-BMV0PhJ8.js",
 "./assets/BackupPlace-CppO6dDr.js",
 "./assets/BallparkDialog-69xOMIjS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bl8gaxSQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DX78xpq-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Bv34f1hx.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BrlTpM8b.js",
 "./assets/CabinetDrawing-D71soMnh.js",
 "./assets/CabinetParts-DxYTyMuc.js",
 "./assets/CadImport-MooezhHe.js",
 "./assets/CarveDialog-LKeFvA-A.js",
 "./assets/CheatSheet-A6lUzVBt.js",
 "./assets/CncPanel-B85sLDSW.js",
 "./assets/CncQuoteDialog-CuSL_kfa.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CjSKBthc.js",
 "./assets/CommandBox-DYBlmwhL.js",
 "./assets/CommunityPanel-CAJkOY9Q.js",
 "./assets/CutListView-D-mZ_ZRr.js",
 "./assets/CutViewer-BAug_cNw.js",
 "./assets/DrawerBoxPage-6CDyyyZy.js",
 "./assets/DrawingSet-CTL9PBFJ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bh6fy4Bp.js",
 "./assets/FeatureMenu-B4HToGZM.js",
 "./assets/FitDialog-D3-8IG_c.js",
 "./assets/FixtureCard-CeKNLyII.js",
 "./assets/FridgePanelDialog-MtqqnrQo.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BmK4PYEe.js",
 "./assets/HoodPage-BzBU8gV1.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D9KNGOvo.js",
 "./assets/InteriorEditor-CVs5aTSm.js",
 "./assets/JobDetailsBox-WB0sxgkw.js",
 "./assets/LabelSheets-BWxRAAKP.js",
 "./assets/MachineSetup-CTq-urT_.js",
 "./assets/MatchOverlay-CCGD_I-0.js",
 "./assets/MaterialSwap-iAQ_eNy2.js",
 "./assets/MeasureRoom-CbIQvEUp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D7kXLQ04.js",
 "./assets/MoneyViews-Cn5TZasI.js",
 "./assets/NotComplete-wjULb7CA.js",
 "./assets/OrdersView-BkH-R5bu.js",
 "./assets/PartPicture-ny30Q7GP.js",
 "./assets/PatternDialog-X0dGUnij.js",
 "./assets/Photos---C_goex.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BmrimHNd.js",
 "./assets/QuoteDialog-DLf9Yd7h.js",
 "./assets/ReportDialog-CNPWOPGA.js",
 "./assets/RevisionsPanel-C8gZOnMP.js",
 "./assets/Room3D-BAX7Jese.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-C_SDUw0Q.js",
 "./assets/RoomPlan-DBYnvEQP.js",
 "./assets/RunSheets-BnbYdu0Q.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CekVAO3m.js",
 "./assets/SetUpCnc-CFXHsa_s.js",
 "./assets/ShapeCard-C3an55wS.js",
 "./assets/ShapeMark-BgBhXD4Q.js",
 "./assets/ShopDrawingsDialog-CFGUNzlq.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Sni7PiQ1.js",
 "./assets/ShortcutSheet-C87EcXyi.js",
 "./assets/SignOffDialog-B0lXYxPi.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DHg7ZpZw.js",
 "./assets/TallDoorsDialog-C1nHJ9El.js",
 "./assets/WallEditor-CXs0sLDo.js",
 "./assets/WallElevation-4-aJjfwx.js",
 "./assets/WeekView-DL3xepkO.js",
 "./assets/WhatYouMake-BWkhzDl8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-h58Tl-aK.js",
 "./assets/backupRun-BseqM9xY.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BeNs4ZHX.js",
 "./assets/change-order-jiIZXFV9.js",
 "./assets/changelog-BT394juN.js",
 "./assets/cnc-BQuMRGPk.js",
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
 "./assets/drawnStockNow-CtQRYOdP.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DeTTIC7X.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BltHu9eb.js",
 "./assets/index-B8utl1qB.js",
 "./assets/index-CPokG2x6.css",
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
 "./assets/node.browser-CSVq9ein.js",
 "./assets/outlinesOut-B6iKYXDe.js",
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
 "./assets/plugins-DgULQJD-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-BuSxU4IP.js",
 "./assets/price-pprK6kYN.js",
 "./assets/priceBookStore--2-fT_Ae.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DRT3PwRJ.js",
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
 "./assets/sketchExport-sVEQt18D.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DJmduU5m.js",
 "./assets/syncRun-B3KUODyd.js",
 "./assets/syncStatus-nnzvyUPf.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CIvTe3Rm.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DQErO4eR.js",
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
