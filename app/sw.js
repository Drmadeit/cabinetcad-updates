// CabinetCAD 0.7.80: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.80-406fe77e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CixLK_T9.js",
 "./assets/AccessoryPicker-DZOqXC9j.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C7j9hWBL.js",
 "./assets/ArrangeTools-DkbYtQY7.js",
 "./assets/AssistantPanel-D-tQkJQN.js",
 "./assets/BackupPlace-BuDgHlo7.js",
 "./assets/BallparkDialog-C3crP714.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BDef74TB.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DA5op5eI.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CXtCuUKR.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-WbfdehrB.js",
 "./assets/CabinetDrawing-mi12JkbI.js",
 "./assets/CabinetParts-Bv7k1mIh.js",
 "./assets/CadImport-DS9Hx0DU.js",
 "./assets/CarveDialog-yPulaIEf.js",
 "./assets/CheatSheet-CoojwRH2.js",
 "./assets/CncPanel-DlEb0TX6.js",
 "./assets/CncQuoteDialog-B8pKntfH.js",
 "./assets/CommandBox-BPYduB-1.js",
 "./assets/CommunityPanel-BJKNusaQ.js",
 "./assets/CutListView-ZaUi7XIS.js",
 "./assets/CutViewer-vTuKyU5V.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DDE9utx9.js",
 "./assets/DrawingSet-BNO34Vmk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dab7w6tF.js",
 "./assets/FeatureMenu-DdpvaFkv.js",
 "./assets/FitDialog-BE35eZCB.js",
 "./assets/FixtureCard-iFIsL8uH.js",
 "./assets/FridgePanelDialog-COFjLbD4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CQdHOlIU.js",
 "./assets/HoodPage-BSThNh1g.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-CJ2Vh-sE.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bgjh10-p.js",
 "./assets/JobDetailsBox-LWEZbrmX.js",
 "./assets/LabelSheets-3i_Qv5vx.js",
 "./assets/MachineSetup-DXFM8nHE.js",
 "./assets/MatchOverlay-COY4BCdu.js",
 "./assets/MaterialSwap-CXc8StDC.js",
 "./assets/MeasureRoom-CMxjK6JN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-xzQXZDyK.js",
 "./assets/MoneyViews-0aqnkBdA.js",
 "./assets/NotComplete-DvoN-Vec.js",
 "./assets/OrdersView-CXdprks6.js",
 "./assets/PartPicture-BBgAo0Oc.js",
 "./assets/PatternDialog-_MOJeBJY.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-WvvDVGXs.js",
 "./assets/PurchasePanel-1IFOmhA6.js",
 "./assets/QuoteDialog-CiL4ieBu.js",
 "./assets/ReportDialog-h8x1-Tmu.js",
 "./assets/RevisionsPanel-CklOBS6K.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BashaWxR.js",
 "./assets/RoomPanel-CWMLT6mC.js",
 "./assets/RoomPlan-CcR2e1Gp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-_PeI8DHD.js",
 "./assets/SawPlanView-D22CRr6L.js",
 "./assets/SetUpCnc-C9MvjYZ9.js",
 "./assets/ShapeCard-XL0gdEEC.js",
 "./assets/ShapeMark-CcZNcD8-.js",
 "./assets/ShopDrawingsDialog-BdyQSS1A.js",
 "./assets/ShopFloor-DrrJcndg.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-uIAr2Xkx.js",
 "./assets/SignOffDialog-B1wELl1h.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-unuTYG_-.js",
 "./assets/TallDoorsDialog-DmgkiPwH.js",
 "./assets/WallEditor-BEMp29fi.js",
 "./assets/WallElevation-DAu1vmBf.js",
 "./assets/WeekView-femnQnmV.js",
 "./assets/WhatYouMake-DXf--u5s.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Dnb2fkA4.js",
 "./assets/backupRun-CmyASWMa.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CbeY1-cd.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BWnyvu1t.js",
 "./assets/change-order-CG6ULiF-.js",
 "./assets/changelog-B0Z-159p.js",
 "./assets/cnc-DAfvK7Te.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Dpy4MPNm.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dkz1c6GR.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-Desylv3f.js",
 "./assets/index-CzY5bPHa.css",
 "./assets/index-T6jKDzYh.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Bdawxb9E.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DX_Xhd8Z.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DAfBctNI.js",
 "./assets/outlinesOut-DrwV2Q1t.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-BYtKDr-7.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-d7IQ0Tx6.js",
 "./assets/price-nIGAl71n.js",
 "./assets/priceBookStore-BfScy9da.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BDQMFAct.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BnVT-Ucq.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-B9p0acvQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CFjX7y9l.js",
 "./assets/syncRun-DyZ-H3-d.js",
 "./assets/syncStatus-CfN9yQMq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-XnyCx2Q8.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Fbl9YOEm.js",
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
