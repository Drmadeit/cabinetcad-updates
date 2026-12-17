// CabinetCAD 0.7.243: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.243-e81e7bc8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D8pltNUj.js",
 "./assets/AccessoryPicker-DQE7FWD5.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DzULrbsC.js",
 "./assets/ArrangeTools-BptwiXN4.js",
 "./assets/AssistantPanel-C0qGKa7T.js",
 "./assets/BackupPlace-Cz2km5mt.js",
 "./assets/BallparkDialog-DJX3s3-O.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DA8R5jjI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BgAtzBph.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BiM0WmIL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DxROcdeb.js",
 "./assets/CabinetDrawing-CJsHnQFk.js",
 "./assets/CabinetParts-O505tFcF.js",
 "./assets/CadImport-i87-9ns2.js",
 "./assets/CarveDialog-BJ9l91cm.js",
 "./assets/CheatSheet-Bo1_mRxj.js",
 "./assets/CncPanel-D2gHu6eF.js",
 "./assets/CncQuoteDialog-VXW73Neg.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-wQEN0Fn0.js",
 "./assets/CommandBox-C3YqLiMv.js",
 "./assets/CommunityPanel-DYMLbskY.js",
 "./assets/CutListView--Mbdhadc.js",
 "./assets/CutViewer-Du-h1VCf.js",
 "./assets/DrawerBoxPage-CIFp1HN-.js",
 "./assets/DrawingSet-CMgZdMiw.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BFNdaGe-.js",
 "./assets/FeatureMenu-BxIFDT2W.js",
 "./assets/FitDialog-CZvUxx-G.js",
 "./assets/FixtureCard-CTFKI46N.js",
 "./assets/FridgePanelDialog-CmHbyO21.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CKheP1XB.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DORnwKh8.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BwZw61Aa.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-yQLbi3Ph.js",
 "./assets/JobDetailsBox-BMxIH5sN.js",
 "./assets/LabelSheets-DcoNY6hX.js",
 "./assets/MachineSetup-DWCZX5R_.js",
 "./assets/MatchOverlay-BP_8NzgV.js",
 "./assets/MaterialSwap-BCXnYryw.js",
 "./assets/MeasureRoom-3HoTiNQh.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Bq5zbhqa.js",
 "./assets/MoneyViews-DN2puaFv.js",
 "./assets/NotComplete-C5IkTgEh.js",
 "./assets/OrdersView-DCHtS90l.js",
 "./assets/PartPicture-BeP7rfE0.js",
 "./assets/PatternDialog-CltF9YjX.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DaEgY9--.js",
 "./assets/PurchasePanel-BRREgUfZ.js",
 "./assets/QuoteDialog-D44NQMc0.js",
 "./assets/ReportDialog-C_p97Mko.js",
 "./assets/RevisionsPanel-CTyRiUMz.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D_Uu7A_8.js",
 "./assets/RoomPanel-B9o43L3N.js",
 "./assets/RoomPlan-Crrp1JET.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-jf7p62u6.js",
 "./assets/SawPlanView-BwOzHhLI.js",
 "./assets/SetUpCnc-B_x6k_NY.js",
 "./assets/ShapeCard-D61gqJlp.js",
 "./assets/ShapeMark-D9pYq4K1.js",
 "./assets/ShopDrawingsDialog-DFHAVEVe.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DIdWIKzK.js",
 "./assets/ShortcutSheet-CXF2GbDg.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DGP4bNc6.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BHXQLBbE.js",
 "./assets/TallDoorsDialog-YnVJVoPb.js",
 "./assets/WallEditor-1xnDzXAu.js",
 "./assets/WallElevation-DoGUPmZY.js",
 "./assets/WeekView-EJZ0QQEY.js",
 "./assets/WhatYouMake-CriLGEce.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CuWYXQDO.js",
 "./assets/backupRun-CAoNNvQk.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B8OiSghE.js",
 "./assets/change-order-mhARa931.js",
 "./assets/changelog-Cp1ebcaN.js",
 "./assets/cnc-CFo2yHtD.js",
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
 "./assets/drawnStockNow-BXSGFY8y.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D0LixnOj.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BPwDuwq8.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-L0qozq8K.js",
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
 "./assets/node.browser-SRNJO1AS.js",
 "./assets/outlinesOut-i_eUudmM.js",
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
 "./assets/plugins-D3dK87Vn.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Cm0mu3Uy.js",
 "./assets/price-book-DvBbPmaf.js",
 "./assets/priceBookStore-C40Mny4o.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DwytphxP.js",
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
 "./assets/sketchExport-BaA_sS8I.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BfDWoeTc.js",
 "./assets/syncRun-78gAP_-Q.js",
 "./assets/syncStatus-y1WA-lON.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D3_ldUFR.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Brrrncxb.js",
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
