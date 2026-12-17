// CabinetCAD 0.7.241: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.241-b03f68c0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D6j47_UB.js",
 "./assets/AccessoryPicker-PU_uVq1-.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C-bgKzY1.js",
 "./assets/ArrangeTools-WhWS7J8P.js",
 "./assets/AssistantPanel-Dr4K5Trn.js",
 "./assets/BackupPlace-98fZYA1p.js",
 "./assets/BallparkDialog-DiX7yHnK.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BLS2qDJx.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CFk0_Zpm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C7I5MjSA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BxsvtW5R.js",
 "./assets/CabinetDrawing-CRAzrNbw.js",
 "./assets/CabinetParts-CABZ6kK_.js",
 "./assets/CadImport-CFV5ojYd.js",
 "./assets/CarveDialog-ecSSGiDm.js",
 "./assets/CheatSheet-puSpSoII.js",
 "./assets/CncPanel-C0_oE_eV.js",
 "./assets/CncQuoteDialog-BzqfR5eV.js",
 "./assets/CncZonePage-BBqYlHh9.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-Bb_D5WOH.js",
 "./assets/CommunityPanel-CqAeNWf1.js",
 "./assets/CutListView-B2BVsLxe.js",
 "./assets/CutViewer-m11d-hsW.js",
 "./assets/DrawerBoxPage-CMDoJBxb.js",
 "./assets/DrawingSet-QUhPvj2L.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D6cpF1lk.js",
 "./assets/FeatureMenu-Coc1vUXc.js",
 "./assets/FitDialog-CZZtS03u.js",
 "./assets/FixtureCard-BemP0DUI.js",
 "./assets/FridgePanelDialog-DqitaTGp.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-qefMY5fN.js",
 "./assets/HoodPage-B4sJxBUD.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DpvgHDP9.js",
 "./assets/InteriorEditor-B5C03fys.js",
 "./assets/JobDetailsBox-CUd5tctt.js",
 "./assets/LabelSheets-BQFCZYrZ.js",
 "./assets/MachineSetup-C4tlAH-2.js",
 "./assets/MatchOverlay-DM24Dm4m.js",
 "./assets/MaterialSwap-DO5TK4Tw.js",
 "./assets/MeasureRoom-C6vVO1_b.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-7RKZg_sv.js",
 "./assets/MoneyViews-CB2SPfi-.js",
 "./assets/NotComplete-SRA6wgaV.js",
 "./assets/OrdersView-DjKuRopP.js",
 "./assets/PartPicture-DeRJi6Sp.js",
 "./assets/PatternDialog-BtR3O9Ry.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BAwge-Ha.js",
 "./assets/PurchasePanel-Cbz-zDYx.js",
 "./assets/QuoteDialog-DkjbwEvy.js",
 "./assets/ReportDialog-CpTlRENJ.js",
 "./assets/RevisionsPanel-bHsKTP0A.js",
 "./assets/Room3D-B-VeRs3n.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DA_WTB7Q.js",
 "./assets/RoomPlan-DvI3U868.js",
 "./assets/RunSheets-CN7EW1wE.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CXGJGCEO.js",
 "./assets/SetUpCnc-DqMYBGxf.js",
 "./assets/ShapeCard-BKUNWtu1.js",
 "./assets/ShapeMark-rUbUJnr2.js",
 "./assets/ShopDrawingsDialog-BFEgtylB.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DqcDUhTO.js",
 "./assets/ShortcutSheet-HJmAyZWr.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-QRXJutTu.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-K1OqH5Ac.js",
 "./assets/TallDoorsDialog-5qs169oK.js",
 "./assets/WallEditor-B2vIcTIa.js",
 "./assets/WallElevation-B4sLdb8c.js",
 "./assets/WeekView-DtX9elHK.js",
 "./assets/WhatYouMake-BkYn4jDC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cyqz1z6l.js",
 "./assets/backupRun-CzsTi1zP.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-iO6I6Z-5.js",
 "./assets/change-order-BI7agtQP.js",
 "./assets/changelog-DlZd3rub.js",
 "./assets/cnc-Db6KXnrS.js",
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
 "./assets/drawnStockNow-BEmn9M55.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DM-V-726.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CYioDI7W.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-obkcRF5M.js",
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
 "./assets/node.browser-C0xWvkPC.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-pgdNSP47.js",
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
 "./assets/plugins-cCKxj3qM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-BBNVR-eg.js",
 "./assets/price-tazI-ikG.js",
 "./assets/priceBookStore-m8uwFKJW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ClInRngj.js",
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
 "./assets/sketchExport-BW4HtYUf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BVKzlXRO.js",
 "./assets/syncRun-UpqNGJqH.js",
 "./assets/syncStatus-npdvew7i.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DjlczVLr.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DF69t5_c.js",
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
