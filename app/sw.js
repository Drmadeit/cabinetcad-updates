// CabinetCAD 0.7.77: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.77-381a77ec";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DNkPA341.js",
 "./assets/AccessoryPicker-HTJSbOFw.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B4VoQWQa.js",
 "./assets/ArrangeTools-DKHX7w6z.js",
 "./assets/AssistantPanel-DlMkoY2S.js",
 "./assets/BackupPlace-CNL2TKal.js",
 "./assets/BallparkDialog-C3_6KgtX.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Des-8xos.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BIsGdCOW.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-jNVmpaoJ.js",
 "./assets/BuiltInDialog-B2uwA6YM.js",
 "./assets/CabinetDrawing-QCQZ8gqW.js",
 "./assets/CabinetParts-DI5Z0Sp0.js",
 "./assets/CadImport-DP3DI47U.js",
 "./assets/CarveDialog-DouIC-3R.js",
 "./assets/CheatSheet-7hpS1R-M.js",
 "./assets/CncPanel-DR3BN5uH.js",
 "./assets/CncQuoteDialog-C4zsOxJG.js",
 "./assets/CommandBox-BxSv4cG-.js",
 "./assets/CommunityPanel-DpuszIaA.js",
 "./assets/CutListView-vWLWTgdv.js",
 "./assets/CutViewer-C2DiIHjE.js",
 "./assets/DrawerBoxPage-BvsFrHHd.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-INKjlLnk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DbRLt0FR.js",
 "./assets/FeatureMenu-BO0QQX1i.js",
 "./assets/FitDialog-mECRub5M.js",
 "./assets/FixtureCard-Ccbb1BeH.js",
 "./assets/FridgePanelDialog-BxdOdDxE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DG7ligd6.js",
 "./assets/HoodPage-BTzblOc6.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-BVkE_r8t.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-B_I6UZv-.js",
 "./assets/JobDetailsBox-CwfC6dOT.js",
 "./assets/LabelSheets-Drhj1ji2.js",
 "./assets/MachineSetup-3ArBXWyv.js",
 "./assets/MatchOverlay-lQ26NXmO.js",
 "./assets/MaterialSwap-CD7wzu7R.js",
 "./assets/MeasureRoom-BrWTTlq9.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BHRH9CpM.js",
 "./assets/MoneyViews-fCphvlps.js",
 "./assets/NotComplete-D3wJsHlk.js",
 "./assets/OrdersView-KXGTie28.js",
 "./assets/PartPicture-S7p6Hfxj.js",
 "./assets/PatternDialog-BKiDoN_m.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CX0s8Uu4.js",
 "./assets/PurchasePanel-CIPDGFWb.js",
 "./assets/QuoteDialog-B9YkcohY.js",
 "./assets/ReportDialog-B1SSOe1j.js",
 "./assets/RevisionsPanel-BSPTM_-4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C7ZG1O3j.js",
 "./assets/RoomPanel-Cl4WNr3E.js",
 "./assets/RoomPlan--RXfNH7r.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-wXYjIexd.js",
 "./assets/SawPlanView-JATHxvTU.js",
 "./assets/SetUpCnc-DIPRuKZN.js",
 "./assets/ShapeCard-DlkvnS_8.js",
 "./assets/ShapeMark-DYVoT2Zd.js",
 "./assets/ShopDrawingsDialog-Dacl95n6.js",
 "./assets/ShopFloor-DVcSQ1WL.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B7wYFrNx.js",
 "./assets/SignOffDialog-BJNmlFbj.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BhBNuJHy.js",
 "./assets/TallDoorsDialog-CfDfryz7.js",
 "./assets/WallEditor-DXfwrKeZ.js",
 "./assets/WallElevation-BdV_4pvx.js",
 "./assets/WeekView-DP2LNU4r.js",
 "./assets/WhatYouMake-CnDV4Z9c.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-yIGXbjzw.js",
 "./assets/backupRun-CZbGHpBd.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-BymtQmTW.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B6FWMJ6I.js",
 "./assets/change-order-BzPC_ZJW.js",
 "./assets/changelog-CjbDI9oe.js",
 "./assets/cnc-DPg-eZO_.js",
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
 "./assets/drawnStockNow-Bfo1mG9N.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CjzbPwkf.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-CF3wBl61.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/index-D5HtpOHV.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-T1vh7DKW.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-QfcGYm2A.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Ce7oo4yO.js",
 "./assets/outlinesOut-Di5nZqoz.js",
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
 "./assets/plugins-CMlzqUi6.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-X6scDnQo.js",
 "./assets/price-book-Bb_o4wJH.js",
 "./assets/priceBookStore-98l2LjJp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DOoGPSsW.js",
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
 "./assets/shopViews-D0TUN_e7.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DVnzJZn9.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BfVdsbP6.js",
 "./assets/syncRun-BrUj16lm.js",
 "./assets/syncStatus-C_UtaAPo.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-oUe37Qda.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BnvGGR3H.js",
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
