// CabinetCAD 0.6.71: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.71-bb7d1411";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-Dwacx4i5.js",
 "./assets/AssistantPanel-kT5Ib09j.js",
 "./assets/BackupPlace-BCmLKY4g.js",
 "./assets/BallparkDialog-B8Cw_xwW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CyZgilDd.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C723onWE.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-EJPSy4VR.js",
 "./assets/BuiltInDialog-Cf-gkZQo.js",
 "./assets/CabinetDrawing-BrNy4Dkp.js",
 "./assets/CabinetParts-BSBnGNWL.js",
 "./assets/CadImport-Dvw4Un89.js",
 "./assets/CarveDialog-yoXQZGgb.js",
 "./assets/CheatSheet-DyBzcyro.js",
 "./assets/CncPanel-DbOJInQi.js",
 "./assets/CommandBox-CAEyFzdM.js",
 "./assets/CommunityPanel-D0SbBC8e.js",
 "./assets/CutListView-D9y-tQ1_.js",
 "./assets/CutViewer-CXXBTdlf.js",
 "./assets/DrawerBoxPage-CfY_foyc.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-DXjX4mOQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CclUJOIp.js",
 "./assets/FeatureMenu-CfcmjANb.js",
 "./assets/FitDialog-JaKWc6v7.js",
 "./assets/FixtureCard-D4S-53mk.js",
 "./assets/FridgePanelDialog-CWm7PyTp.js",
 "./assets/HardwarePicker-BbsDDf-b.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-AYUwcDve.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dr3vTMIR.js",
 "./assets/InteriorEditor-2NXnxpt6.js",
 "./assets/JobDetailsBox-Qjyrgvx6.js",
 "./assets/LabelSheets-sNlY-H7B.js",
 "./assets/MachineSetup-Db5Bukjo.js",
 "./assets/MatchOverlay-xKcwGLNM.js",
 "./assets/MaterialSwap-ym19KlP7.js",
 "./assets/MeasureRoom-KzfKVdSk.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CfTHrwtC.js",
 "./assets/NotComplete-C88d-VnF.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BZ0HRaub.js",
 "./assets/PartPicture-ALEZwLuk.js",
 "./assets/PatternDialog-BgJ7v_v2.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cn2hjx4l.js",
 "./assets/PurchasePanel-03LbFAjV.js",
 "./assets/QuoteDialog-BfgxO7jk.js",
 "./assets/ReportDialog-D78C6SEN.js",
 "./assets/RevisionsPanel-BGWo51aa.js",
 "./assets/Room3D-D_T7roIl.js",
 "./assets/RoomPanel-7nLjRsI1.js",
 "./assets/RoomPlan-BlxcPbo8.js",
 "./assets/RunSheets-BAd6RT_8.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-8mr706bU.js",
 "./assets/SetUpCnc-T1PIY0jE.js",
 "./assets/ShapeCard-C9LjZVpR.js",
 "./assets/ShapeMark-BWmrWUPZ.js",
 "./assets/ShopDrawingsDialog-DWuFvRZ_.js",
 "./assets/ShopFloor-DZuzJJ7t.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CtqNmuRw.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dfhp9SaW.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-CIKc9F_t.js",
 "./assets/TallDoorsDialog-BvpK9Hvt.js",
 "./assets/WallEditor-CRImiHP6.js",
 "./assets/WallElevation-0Y44QetW.js",
 "./assets/WeekView-BnlNqhwW.js",
 "./assets/WhatYouMake-D_HA_cNZ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-C3mMwuyZ.js",
 "./assets/backupRun-DK5MAg75.js",
 "./assets/bad-spots-BCm9mCc3.js",
 "./assets/brep-Cv5SqJOk.js",
 "./assets/build-sheet-B70C_k_x.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-UOxDZvE8.js",
 "./assets/change-order-D6p_uNKi.js",
 "./assets/changelog-t2xyGabR.js",
 "./assets/cnc-2TFrnPV1.js",
 "./assets/commands-C9_vlBk3.js",
 "./assets/commands-CGhW_yED.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-B_0CDSmb.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-COmMnIQC.js",
 "./assets/engine-DzLLkaD6.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-D7387L8H.js",
 "./assets/gaps-C2riM2-o.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-CeRk1NRJ.js",
 "./assets/hoodParts-CSO4FpsB.js",
 "./assets/index-BLG1nbvD.js",
 "./assets/index-C1cdv-NB.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DaOEqOVo.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dh2jucf8.js",
 "./assets/model-CN3BZZFy.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-B9XMPdpl.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-M2c4j1gw.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-zUsSuncD.js",
 "./assets/plan-marks-fpLjcJ6a.js",
 "./assets/plugins-WsQ6vTHn.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B-uKiQl_.js",
 "./assets/price-book-D6tEUKGg.js",
 "./assets/priceBookStore-BL6mAElZ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C7NpzsKs.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BPyl_jxB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DdHpFGsU.js",
 "./assets/shopViews-DSRhJQCM.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C5I0Mfnc.js",
 "./assets/sketchExport-D-WaXqQn.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DNCef-Pg.js",
 "./assets/syncRun-CgIX75sd.js",
 "./assets/syncStatus-D30RJSjl.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CPJDhC4u.js",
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
