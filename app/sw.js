// CabinetCAD 0.7.123: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.123-9e35e1ff";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DTjlCx2f.js",
 "./assets/AccessoryPicker-CFfDgSPh.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DH4rkMuQ.js",
 "./assets/ArrangeTools-D8OW7aah.js",
 "./assets/AssistantPanel-DS0DzlxT.js",
 "./assets/BackupPlace-CpCGZWwu.js",
 "./assets/BallparkDialog-B5VMt8Ng.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CwY4YewX.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CHPuuetx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C2Kw2GlH.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BvLr_7sS.js",
 "./assets/CabinetDrawing-eqYz386D.js",
 "./assets/CabinetParts-vlGbIp_k.js",
 "./assets/CadImport-DfV23DU3.js",
 "./assets/CarveDialog-Dc5EPQtN.js",
 "./assets/CheatSheet-CcQN8yLU.js",
 "./assets/CncPanel-CWEKClao.js",
 "./assets/CncQuoteDialog-XQpD2UcP.js",
 "./assets/CommandBox-BWYymLO9.js",
 "./assets/CommunityPanel-CRnDsTHe.js",
 "./assets/CutListView-BupK5QK6.js",
 "./assets/CutViewer-B3Ni9OGS.js",
 "./assets/DrawerBoxPage-BqTxIi4a.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CCal5h0R.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-OIQYLRt3.js",
 "./assets/FeatureMenu-1XhbCThu.js",
 "./assets/FitDialog-DMROGHBv.js",
 "./assets/FixtureCard-B2Sd-D4r.js",
 "./assets/FridgePanelDialog-WsARmKsF.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CkPHYLof.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Cp-yo4xW.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D2_y8YFv.js",
 "./assets/InteriorEditor-iUJ3DAAi.js",
 "./assets/JobDetailsBox-BbnPP4kd.js",
 "./assets/LabelSheets-C9sxXH90.js",
 "./assets/MachineSetup-xCHAOSw9.js",
 "./assets/MatchOverlay-BfrauZpF.js",
 "./assets/MaterialSwap-BnL40Xh0.js",
 "./assets/MeasureRoom-DYP8foqV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C04lToGH.js",
 "./assets/MoneyViews-BIKSMzCV.js",
 "./assets/NotComplete-cDFlLTb-.js",
 "./assets/OrdersView-Dck51-iD.js",
 "./assets/PartPicture-C3j-VHhJ.js",
 "./assets/PatternDialog-Btq_d3Us.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-JUmaKLZw.js",
 "./assets/PurchasePanel-oRjk0NoW.js",
 "./assets/QuoteDialog-Dd_oOm1a.js",
 "./assets/ReportDialog-BZg5HcDV.js",
 "./assets/RevisionsPanel-CsYcKZY3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DcuVV6AS.js",
 "./assets/RoomPanel-DsIcRZXo.js",
 "./assets/RoomPlan-Dk_Q8SPL.js",
 "./assets/RunSheets-CfnYfxcJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-fRJAqo1N.js",
 "./assets/SetUpCnc-UnroOo4A.js",
 "./assets/ShapeCard-uf0VQycj.js",
 "./assets/ShapeMark-C4nPY9um.js",
 "./assets/ShopDrawingsDialog-DeTBcg4O.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-RgqOvAQe.js",
 "./assets/ShortcutSheet-B1JZqyje.js",
 "./assets/SignOffDialog-BID_gGKV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-pgmLZpFn.js",
 "./assets/TallDoorsDialog-C9BqI9n2.js",
 "./assets/WallEditor-Cr-36KOG.js",
 "./assets/WallElevation-CF-0P2OR.js",
 "./assets/WeekView-qbeTYyoK.js",
 "./assets/WhatYouMake-CpCMiF1a.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-f0_kTbBw.js",
 "./assets/backupRun-DIp5vPmp.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BZJJZ49j.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BKPtarxM.js",
 "./assets/change-order-BBvu0IDg.js",
 "./assets/changelog-DWlgLX2P.js",
 "./assets/cnc-B1KT-F8R.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-D0lRJxBK.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello--LEBc3kf.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BO0Whtpu.js",
 "./assets/index-BFhOI87M.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-oil_QhKv.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Dp5fUNkN.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BPr5Jn9O.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CM4FubYe.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-CYaJ8Oss.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CMt7Aoyl.js",
 "./assets/price-book-C5xz51V9.js",
 "./assets/priceBookStore-VKgt8LZs.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DNO-OxBK.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BjIKdlcU.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Bs07IqSG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CNIdjanl.js",
 "./assets/syncRun-BuI2Z5kf.js",
 "./assets/syncStatus-BRLmP1-K.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DdcAU8QG.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-m_rdDcNO.js",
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
