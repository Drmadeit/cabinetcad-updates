// CabinetCAD 0.7.74: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.74-a5e13fa4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CJlLSApN.js",
 "./assets/AccessoryPicker-BI95GIRy.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CfnbS1qp.js",
 "./assets/ArrangeTools-CNvrBDDv.js",
 "./assets/AssistantPanel-DZRT-p1b.js",
 "./assets/BackupPlace-CLKW08jl.js",
 "./assets/BallparkDialog-gCU9BeqW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-dQg1hgC6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BBnhK_Ba.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Dx9Xx0nI.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DXN23dXD.js",
 "./assets/CabinetDrawing-B7pR6Ljo.js",
 "./assets/CabinetParts-BiDGFcwy.js",
 "./assets/CadImport-CW4Uxpk7.js",
 "./assets/CarveDialog-DuyQtv44.js",
 "./assets/CheatSheet-BurwsdFI.js",
 "./assets/CncPanel-Ccv3hzRg.js",
 "./assets/CncQuoteDialog-Bnq_xmL8.js",
 "./assets/CommandBox-vRywYJPB.js",
 "./assets/CommunityPanel-sjm0vjoI.js",
 "./assets/CutListView-DPkfW1G8.js",
 "./assets/CutViewer--zKOGDc1.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Ck9DXEQN.js",
 "./assets/DrawingSet-cWV3RCOX.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DttIBXdI.js",
 "./assets/FeatureMenu-Cd-oxGvi.js",
 "./assets/FitDialog-DrXNzpoj.js",
 "./assets/FixtureCard-D_ahoW0Z.js",
 "./assets/FridgePanelDialog-C5L9DBb5.js",
 "./assets/HardwarePicker-BM7P_Sw0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Cw6aLNPF.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Beqcii55.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-S5eiU8hz.js",
 "./assets/JobDetailsBox-BSvDCx99.js",
 "./assets/LabelSheets-C5SoSKTD.js",
 "./assets/MachineSetup-DNurE3uR.js",
 "./assets/MatchOverlay-Cz6VU-sO.js",
 "./assets/MaterialSwap-BDUJlJ5E.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-ijy0fhhl.js",
 "./assets/Model3D-B3E6LryL.js",
 "./assets/MoneyViews-C_xCY0SW.js",
 "./assets/NotComplete-BDHFXw5_.js",
 "./assets/OrdersView-DtOfBcQq.js",
 "./assets/PartPicture-B4Mo0Crw.js",
 "./assets/PatternDialog-Vuohqrp1.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CAwqpS_K.js",
 "./assets/PurchasePanel-CawWC5uO.js",
 "./assets/QuoteDialog-BmdaGIl0.js",
 "./assets/ReportDialog-DmiIunon.js",
 "./assets/RevisionsPanel-BjZi5q8H.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-vaiEvxbf.js",
 "./assets/RoomPanel-D50I9rew.js",
 "./assets/RoomPlan-DIQpi2RK.js",
 "./assets/RunSheets-BNlMGShm.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BScCmP-1.js",
 "./assets/SetUpCnc-BGy2TAid.js",
 "./assets/ShapeCard-VLDjpzNO.js",
 "./assets/ShapeMark-BGEOLRlk.js",
 "./assets/ShopDrawingsDialog-CsC5I0A3.js",
 "./assets/ShopFloor-BsvkPsEp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-2iL1Gw3-.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DG-4RxXK.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DZJA61Yy.js",
 "./assets/TallDoorsDialog-BuWkOfvj.js",
 "./assets/WallEditor-BXTe3yJg.js",
 "./assets/WallElevation-DDwRxN_D.js",
 "./assets/WeekView-L2dxLNwz.js",
 "./assets/WhatYouMake-CKZbJDjc.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BQKW_JrY.js",
 "./assets/backupRun-OUVUkODg.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-DRIY3IOa.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CRM1DSod.js",
 "./assets/change-order-CJCQwLDn.js",
 "./assets/changelog-B9fsAj7m.js",
 "./assets/cnc-NQGR1Lw3.js",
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
 "./assets/drawnStockNow-DIIhJcfi.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C11L8GeA.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-BRZMVT63.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/index-Cc_WP9JC.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BOIILTgS.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CEDIc6wk.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CMeZyS98.js",
 "./assets/outlinesOut-Djw89mA7.js",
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
 "./assets/plugins-CUD98Fbf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DHirhcyI.js",
 "./assets/price-book-Ba9NGTvS.js",
 "./assets/priceBookStore-TTeZz5bW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DX2KY-GJ.js",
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
 "./assets/shopViews-BIDgpFCr.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-BHk_nx_T.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BaBJCl0V.js",
 "./assets/syncRun-D8fcMhqj.js",
 "./assets/syncStatus-DAI0lRsK.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CaAjwypT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CRr0O0Oz.js",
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
