// CabinetCAD 0.6.97: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.97-370e0144";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D5eNWvCC.js",
 "./assets/AccessoryPicker-BzxV5Hhn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Chb8LRWk.js",
 "./assets/ArrangeTools-CK49A-cv.js",
 "./assets/AssistantPanel-DWZH8cfT.js",
 "./assets/BackupPlace-5P8kdVmN.js",
 "./assets/BallparkDialog-DNZfWw5W.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BnNs3p46.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dh81-QH5.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BEOFXiBT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BRlup4IK.js",
 "./assets/CabinetDrawing-Dh8smUAb.js",
 "./assets/CabinetParts-DOOb6a0m.js",
 "./assets/CadImport-Bb-LTHHq.js",
 "./assets/CarveDialog-BO7bH_on.js",
 "./assets/CheatSheet-B2u5IVZi.js",
 "./assets/CncPanel-Bz-LpEkJ.js",
 "./assets/CommandBox-CkGilHss.js",
 "./assets/CommunityPanel-DiQ8W5b1.js",
 "./assets/CutListView-DzGBTsgZ.js",
 "./assets/CutViewer-BDXIGsi-.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DJAKbDa0.js",
 "./assets/DrawingSet-CMOUIZB-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-9i4mtO0j.js",
 "./assets/FeatureMenu-DRBarRku.js",
 "./assets/FitDialog-B2kHSzO7.js",
 "./assets/FixtureCard-D_Gwn7Bv.js",
 "./assets/FridgePanelDialog-BDZmM6qF.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_XSPGOj.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodPage-RZ0rUAuV.js",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Va5yeZNj.js",
 "./assets/InteriorEditor-BdqhHuZV.js",
 "./assets/JobDetailsBox-BjPbiIDu.js",
 "./assets/LabelSheets-BVnkiwIy.js",
 "./assets/MachineSetup-BFc_YOb1.js",
 "./assets/MatchOverlay-VF8n7n5n.js",
 "./assets/MaterialSwap-p7wFepzD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-pbXmQh9W.js",
 "./assets/MoneyViews-DoAcpEEr.js",
 "./assets/NotComplete-BrKLV9nW.js",
 "./assets/OrdersView-Tuw8gFOo.js",
 "./assets/PartPicture-HiT3qGWA.js",
 "./assets/PatternDialog-C93-Lx9m.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BXpUDh3m.js",
 "./assets/PurchasePanel-rqz5lktz.js",
 "./assets/QuoteDialog-CD81w5tC.js",
 "./assets/ReportDialog-BRHWAibE.js",
 "./assets/RevisionsPanel-Dg145Dhj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CV2P1_-T.js",
 "./assets/RoomPanel-BtuQ3OnT.js",
 "./assets/RoomPlan-Dy7HYG5L.js",
 "./assets/RunSheets-DlNfe_LD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DdnKl7DG.js",
 "./assets/SetUpCnc-ByJ8vgmQ.js",
 "./assets/ShapeCard-BXPIX8-t.js",
 "./assets/ShapeMark-BvihMPam.js",
 "./assets/ShopDrawingsDialog-Ba8tpvqn.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-eV_Mq40V.js",
 "./assets/ShortcutSheet-B8JVm5LA.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D4rqiHe1.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C6_ZVkWJ.js",
 "./assets/TallDoorsDialog-CFOhja5m.js",
 "./assets/WallEditor-KFkX5gYd.js",
 "./assets/WallElevation-DOnKIpjC.js",
 "./assets/WeekView-09PFdn-x.js",
 "./assets/WhatYouMake-CUp5V_d6.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-enBWfNtv.js",
 "./assets/backupRun-DtqXDaSE.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-Bg2Oxgcz.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C1Q_-OQu.js",
 "./assets/change-order-CK9FuDkx.js",
 "./assets/changelog-DQmK-121.js",
 "./assets/cnc-rKA32qvV.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-GKEIEnK-.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-Cr1xZ5mj.js",
 "./assets/index-BXqVDfxT.css",
 "./assets/index-fczV2Piy.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-a1dLtLxL.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-2-StWQ6_.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-B6jxJTsK.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DoPf9_9N.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Ckp3aa4Z.js",
 "./assets/price-book-QWFY_zCh.js",
 "./assets/priceBookStore-CD5zh_JW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B8Wc88od.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-zkKzyizm.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CeN2EAXQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Zg7Z9Zwl.js",
 "./assets/syncRun-DTGBsMth.js",
 "./assets/syncStatus-DGCBeLcV.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C8PPns0B.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BtGV_AWQ.js",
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
