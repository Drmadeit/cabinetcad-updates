// CabinetCAD 0.7.83: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.83-f9114b0c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-l-HnsKQ2.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-lYESSA18.js",
 "./assets/AccountPlace-5rhthIhA.js",
 "./assets/ArrangeTools-BEQsxaZ8.js",
 "./assets/AssistantPanel-CzPDLU1x.js",
 "./assets/BackupPlace-B9XAFEXp.js",
 "./assets/BallparkDialog-bkXXyRyX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CCju0wVa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CxW2Gwzx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DYG5AWPD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CdEmBlGO.js",
 "./assets/CabinetDrawing-D2BJ22c7.js",
 "./assets/CabinetParts-Btgywpjg.js",
 "./assets/CadImport-BniPRpt2.js",
 "./assets/CarveDialog-DhYh3g8q.js",
 "./assets/CheatSheet-DmFEme1G.js",
 "./assets/CncPanel-DT37qWcR.js",
 "./assets/CncQuoteDialog-Dnr-qUKl.js",
 "./assets/CommandBox-C2Pj20EB.js",
 "./assets/CommunityPanel-eO1hKdTx.js",
 "./assets/CutListView-BxJuAnJG.js",
 "./assets/CutViewer-3PWoyz5o.js",
 "./assets/DrawerBoxPage-BVJo5Dux.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-vWJdHTie.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BwPKqiRS.js",
 "./assets/FeatureMenu-gyD39YHb.js",
 "./assets/FitDialog-BFbNZ7Ha.js",
 "./assets/FixtureCard-trjE7Mdr.js",
 "./assets/FridgePanelDialog-B_uccnjG.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C78R2OQf.js",
 "./assets/HoodPage-Bh1FzAFG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-B4bktFNE.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CrpN85Tv.js",
 "./assets/JobDetailsBox-CfcMcpbD.js",
 "./assets/LabelSheets-CbCFNIn-.js",
 "./assets/MachineSetup-Ct_AMOIH.js",
 "./assets/MatchOverlay-BEuj1Q2B.js",
 "./assets/MaterialSwap-B0yUfaXa.js",
 "./assets/MeasureRoom-BGRpXzQp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Z0-vfYPD.js",
 "./assets/MoneyViews-CusqyhPB.js",
 "./assets/NotComplete-Mm3cZTcJ.js",
 "./assets/OrdersView-O4xdL5kY.js",
 "./assets/PartPicture-BzrlSM0h.js",
 "./assets/PatternDialog-B4sF1yrm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C2_3oeNr.js",
 "./assets/PurchasePanel-B3nBlC2O.js",
 "./assets/QuoteDialog-CaBA_qGq.js",
 "./assets/ReportDialog-DL5yV0yy.js",
 "./assets/RevisionsPanel-BF1hR0tq.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BcGQbMIk.js",
 "./assets/RoomPanel-C7EhTdyV.js",
 "./assets/RoomPlan-DAv5FN3T.js",
 "./assets/RunSheets-B1mdQt4z.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-uqRJUpyb.js",
 "./assets/SetUpCnc-floMAS5Y.js",
 "./assets/ShapeCard-DOXuCPrz.js",
 "./assets/ShapeMark-C-JfNJQ2.js",
 "./assets/ShopDrawingsDialog-1a-hg77W.js",
 "./assets/ShopFloor-CxqSTzpg.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BO5S8-ZP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Md-Tvgdm.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C_0TbuWI.js",
 "./assets/TallDoorsDialog-DrQ8liRh.js",
 "./assets/WallEditor-6Ds0Dsmn.js",
 "./assets/WallElevation-DSgTnQPh.js",
 "./assets/WeekView-DloI5ntJ.js",
 "./assets/WhatYouMake-CPP5DbUc.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DLFOuo7L.js",
 "./assets/backupRun-DQaBsHXe.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-W__l4zof.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DHYi62fr.js",
 "./assets/change-order-BLI7NCDd.js",
 "./assets/changelog-NjZ8TJPH.js",
 "./assets/cnc-D7rJN2p0.js",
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
 "./assets/drawnStockNow-BbWrgzw6.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CpqWSfEu.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-2HXOV9FY.js",
 "./assets/index-CQjaevoe.css",
 "./assets/index-Cb28cz6J.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DxhMJY5R.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BgCJRuSX.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-UItapHXZ.js",
 "./assets/outlinesOut-CJy6maU2.js",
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
 "./assets/plugins-CqWyjwuC.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Ci8GAHad.js",
 "./assets/price-book-Ae4cbP70.js",
 "./assets/priceBookStore-Dpfhi80b.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CNbKVDsk.js",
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
 "./assets/shopViews-YYK0vre9.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-F59NkoDy.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BEOfOjq4.js",
 "./assets/syncRun-Bo7ORFuO.js",
 "./assets/syncStatus-B3aO-WWJ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D5as6LzA.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-rUCmDD0c.js",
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
