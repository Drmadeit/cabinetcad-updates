// CabinetCAD 0.7.87: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.87-55db6f7f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BzsBFLlc.js",
 "./assets/AccessoryPicker-_Vq6yjwO.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-4iBGgNtz.js",
 "./assets/ArrangeTools-DO1etBNY.js",
 "./assets/AssistantPanel-KaweXdcP.js",
 "./assets/BackupPlace-TfwTpu5o.js",
 "./assets/BallparkDialog-N9-ZdDql.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CYDbkiuQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DdnJVMAH.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CsG_z6pf.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Gt-uvDjR.js",
 "./assets/CabinetDrawing-pKfDhV4C.js",
 "./assets/CabinetParts-XmAemtqw.js",
 "./assets/CadImport-BZo_cd5i.js",
 "./assets/CarveDialog-_KZ_Z894.js",
 "./assets/CheatSheet-CbYjZNQQ.js",
 "./assets/CncPanel-BCpLErKy.js",
 "./assets/CncQuoteDialog-CowJukIT.js",
 "./assets/CommandBox-B9ad3Gu4.js",
 "./assets/CommunityPanel-DAP17HK0.js",
 "./assets/CutListView-B-KiL9Nf.js",
 "./assets/CutViewer-DzlqUu2c.js",
 "./assets/DrawerBoxPage-BB52UIgs.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-kmIcjxJL.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DfecbSSK.js",
 "./assets/FeatureMenu-espDlMky.js",
 "./assets/FitDialog-DJxh9ALM.js",
 "./assets/FixtureCard-BbLT_B4t.js",
 "./assets/FridgePanelDialog-jEBmYdk3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CPG_Azh_.js",
 "./assets/HoodPage-CKIY61at.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-CUqILUC1.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-t6tpJ8_E.js",
 "./assets/JobDetailsBox-Zai6iACJ.js",
 "./assets/LabelSheets-BR8EwTYP.js",
 "./assets/MachineSetup-Dfc6DssP.js",
 "./assets/MatchOverlay-CwVCmP25.js",
 "./assets/MaterialSwap-Lzt22lnd.js",
 "./assets/MeasureRoom-D2iypFGF.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C-DB20CB.js",
 "./assets/MoneyViews-DEYXJxNl.js",
 "./assets/NotComplete-BcEqYg4k.js",
 "./assets/OrdersView-CtifvQj1.js",
 "./assets/PartPicture-BzkXJIpn.js",
 "./assets/PatternDialog-CLNlJgoH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BL961UN4.js",
 "./assets/PurchasePanel-WEosIxei.js",
 "./assets/QuoteDialog-CwbpxXZH.js",
 "./assets/ReportDialog-DX1rgwbd.js",
 "./assets/RevisionsPanel-CiQwlatH.js",
 "./assets/Room3D-5tj4t3rZ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Dhzcaa_4.js",
 "./assets/RoomPlan-rXql6XzY.js",
 "./assets/RunSheets-BwHWGRPz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B2hRutSb.js",
 "./assets/SetUpCnc-DrXbHtFe.js",
 "./assets/ShapeCard-CJQdaWqa.js",
 "./assets/ShapeMark-BFvylcVi.js",
 "./assets/ShopDrawingsDialog-CSN1sKfj.js",
 "./assets/ShopFloor-DWp6GMxK.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CoVO_Ti1.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CBwCjt0f.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cy-8Ch9m.js",
 "./assets/TallDoorsDialog-RCBpbPej.js",
 "./assets/WallEditor-CqII3Fvw.js",
 "./assets/WallElevation-C0QSE8PS.js",
 "./assets/WeekView-_oMZ9V6V.js",
 "./assets/WhatYouMake-DGr1vXoG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CJPoeWlc.js",
 "./assets/backupRun-Cuf_tDai.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-Ba3mGglv.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DSmTb9Dt.js",
 "./assets/change-order-9VnTAGjx.js",
 "./assets/changelog-CExSifWs.js",
 "./assets/cnc-Ca7v5m0v.js",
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
 "./assets/drawnStockNow-CGAwZdYz.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-c_Rk4s8w.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-CaaV-6LF.js",
 "./assets/index-BzKwmiMe.js",
 "./assets/index-duPOP23_.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BJvHNHlP.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-eq9SHGqi.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BlfiLKDB.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BOvmQEIH.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DuQVebvO.js",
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
 "./assets/plugins-BFoYI0Jb.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-UnQJUWMZ.js",
 "./assets/price-book-Ce3v0-sH.js",
 "./assets/priceBookStore-BzDy9dkr.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BO29wtBo.js",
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
 "./assets/shopViews-B8ke4h5R.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DiFuLX7B.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DOv6wrlX.js",
 "./assets/syncRun-DM4gvcYa.js",
 "./assets/syncStatus-Bc5q3gb2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DgJe9mWx.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CNyNd2Pn.js",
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
