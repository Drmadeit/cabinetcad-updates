// CabinetCAD 0.7.246: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.246-7364759d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CFshALuF.js",
 "./assets/AccessoryPicker-2U_Gry24.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cy98frpX.js",
 "./assets/ArrangeTools-YGKphD9T.js",
 "./assets/AssistantPanel-C1dZdNN8.js",
 "./assets/BackupPlace-DUCnz0cr.js",
 "./assets/BallparkDialog-DqdEJvs4.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-D0NP_sSg.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CnFk5Vuk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DncYf4ei.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C8VP-XAj.js",
 "./assets/CabinetDrawing-BVOlKq8W.js",
 "./assets/CabinetParts-lxTsqqSx.js",
 "./assets/CadImport-r9Etzh1M.js",
 "./assets/CarveDialog-BwlaE84F.js",
 "./assets/CheatSheet-DaITtBhL.js",
 "./assets/CncPanel-BMNUxdwL.js",
 "./assets/CncQuoteDialog-BSa6XH_o.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DNAEkVp-.js",
 "./assets/CommandBox-BTpkqsHG.js",
 "./assets/CommunityPanel-M_PlEPAX.js",
 "./assets/CutListView-Czh7054B.js",
 "./assets/CutViewer-ClvJyx2m.js",
 "./assets/DrawerBoxPage-BgQq9B1G.js",
 "./assets/DrawingSet-cIEoK1f8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BAg7q2bU.js",
 "./assets/FeatureMenu-DeLjVO-8.js",
 "./assets/FitDialog-CJeqoa9Y.js",
 "./assets/FixtureCard-BifkV7sP.js",
 "./assets/FridgePanelDialog-ZUjHV0sH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BtxmCUCu.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DfmtxB-w.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-B4HWzA8-.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Dh-FBI4P.js",
 "./assets/JobDetailsBox-DF2S6umx.js",
 "./assets/LabelSheets-L4NjZlae.js",
 "./assets/MachineSetup-CQjqaBQj.js",
 "./assets/MatchOverlay-DlJWiAou.js",
 "./assets/MaterialSwap-_hZ3kmTd.js",
 "./assets/MeasureRoom-CFtt6T-y.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DO5MCjqf.js",
 "./assets/MoneyViews-CRzVltxq.js",
 "./assets/NotComplete-DrC89r6L.js",
 "./assets/OrdersView-Ip2_oD5v.js",
 "./assets/PartPicture-CQA5mm1F.js",
 "./assets/PatternDialog-Fp0DcGIm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bz7Hls5b.js",
 "./assets/PurchasePanel-XidHMZ1j.js",
 "./assets/QuoteDialog-DiOHupMf.js",
 "./assets/ReportDialog-BqJFYt32.js",
 "./assets/RevisionsPanel-DA9BtpXU.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CWYuNu9R.js",
 "./assets/RoomPanel-UNjDEY0h.js",
 "./assets/RoomPlan-BphjUcs3.js",
 "./assets/RunSheets-52krxusD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CUovFiO9.js",
 "./assets/SetUpCnc-C3egER3T.js",
 "./assets/ShapeCard-CWAZJTGu.js",
 "./assets/ShapeMark-DQ7nNj_H.js",
 "./assets/ShopDrawingsDialog-hA1Pq8SW.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CtTUSRx-.js",
 "./assets/ShortcutSheet-D-Pn7Qp3.js",
 "./assets/SignOffDialog-Bo4OvH8H.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C6lKMpt6.js",
 "./assets/TallDoorsDialog-VbH5ktV6.js",
 "./assets/WallEditor-BIo_Z7MO.js",
 "./assets/WallElevation-B5Cnyfeh.js",
 "./assets/WeekView-DwRCjYG4.js",
 "./assets/WhatYouMake-DwA9_WpM.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BAPWIec7.js",
 "./assets/backupRun-BY7M189i.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DRFEnJSx.js",
 "./assets/change-order-Bkl-2SH9.js",
 "./assets/changelog-aVGxdP2l.js",
 "./assets/cnc-6pS8KoSJ.js",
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
 "./assets/drawnStockNow-vZr813uy.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-1AseczzL.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-kX_uoCpB.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-DbMWK3ni.js",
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
 "./assets/node.browser-_-6iIHpT.js",
 "./assets/outlinesOut-mHjnUVx4.js",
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
 "./assets/plugins-BSpmfAXe.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dl3WhdYx.js",
 "./assets/price-book-BhlqznTi.js",
 "./assets/priceBookStore-lWNpWVTx.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CjGMJN4Y.js",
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
 "./assets/sketchExport-D2r5piZO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-fw-KfkOE.js",
 "./assets/syncRun-B-JfyPcj.js",
 "./assets/syncStatus-DlHuom9l.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C8Y0oJgd.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DdAzAoXk.js",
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
