// CabinetCAD 0.7.148: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.148-4abaaa4f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-31-l8O8A.js",
 "./assets/AccessoryPicker-RY3yd_u4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C9A4pFwU.js",
 "./assets/ArrangeTools-AsfOSlpC.js",
 "./assets/AssistantPanel-DLvAu0dI.js",
 "./assets/BackupPlace-vG7krCQb.js",
 "./assets/BallparkDialog-Bths6oVu.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C5iu3ELo.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DeG8mGdG.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CNK3pm0_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-NBYguBZr.js",
 "./assets/CabinetDrawing-F7KjYyeR.js",
 "./assets/CabinetParts-ClQxumDY.js",
 "./assets/CadImport-DeemJ_hI.js",
 "./assets/CarveDialog-CFzRRUfb.js",
 "./assets/CheatSheet-DOFXx76p.js",
 "./assets/CncPanel-C_qBFlzo.js",
 "./assets/CncQuoteDialog-DdpTlOpA.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-DiAHOpge.js",
 "./assets/CommandBox-CLFFTpoB.js",
 "./assets/CommunityPanel-CVm659vq.js",
 "./assets/CutListView-C3Vv-516.js",
 "./assets/CutViewer-DOSOHzS2.js",
 "./assets/DrawerBoxPage-GXmrdWsI.js",
 "./assets/DrawingSet-BcErKnB4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-_XbOxQvh.js",
 "./assets/FeatureMenu-DwdxKIHP.js",
 "./assets/FitDialog-BMGSXNUx.js",
 "./assets/FixtureCard-BVnyOCy3.js",
 "./assets/FridgePanelDialog-BkrCAnjo.js",
 "./assets/HardwarePicker-BSF2dL3t.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-v5o_3an2.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-015xy3aY.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-2Jkm1Yco.js",
 "./assets/JobDetailsBox-Bo4njHLY.js",
 "./assets/LabelSheets-BvvdFreU.js",
 "./assets/MachineSetup-B8vL6OIT.js",
 "./assets/MatchOverlay-CqbeaMeP.js",
 "./assets/MaterialSwap-D6RVj1pc.js",
 "./assets/MeasureRoom-DGIsRmSZ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ChW9rbni.js",
 "./assets/MoneyViews-DapnPp-I.js",
 "./assets/NotComplete-BNvKKF4-.js",
 "./assets/OrdersView-DDSvTTeq.js",
 "./assets/PartPicture-Dw9Bu-n1.js",
 "./assets/PatternDialog-DUTQbLPm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Edh5e6JE.js",
 "./assets/PurchasePanel-nCTANVKa.js",
 "./assets/QuoteDialog-Dkci7wN0.js",
 "./assets/ReportDialog-CS-j4EZv.js",
 "./assets/RevisionsPanel-CWc3tude.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BoQt13-W.js",
 "./assets/RoomPanel-D93hNZkn.js",
 "./assets/RoomPlan-D9vqr-jF.js",
 "./assets/RunSheets-Cu1SURv-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ET6ij0i6.js",
 "./assets/SetUpCnc-B3MBmQX_.js",
 "./assets/ShapeCard-BBxDwHRk.js",
 "./assets/ShapeMark-25fw4TR8.js",
 "./assets/ShopDrawingsDialog-Cd-mwuUP.js",
 "./assets/ShopFloor-CNIlbTcq.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DnhyGHXs.js",
 "./assets/SignOffDialog-BiCpJKXu.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-8le4pJmH.js",
 "./assets/TallDoorsDialog-BYAVQsm2.js",
 "./assets/WallEditor-BL0xYjdn.js",
 "./assets/WallElevation-CYCLYBai.js",
 "./assets/WeekView-BWipQ9Mr.js",
 "./assets/WhatYouMake-D2qw2QC8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CBelPMb7.js",
 "./assets/backupRun-ZUhIrpEF.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DXpt2xxL.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Q05MfSyA.js",
 "./assets/change-order-DPpf90r-.js",
 "./assets/changelog-TB4yOupG.js",
 "./assets/cnc-CXGeunei.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Dx3w9Gta.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CV0CKOQm.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DOqTG6MW.js",
 "./assets/index-1T4WVzzs.js",
 "./assets/index-_vnXpuOU.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BOES6GjQ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-qjRcSooc.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DeBuMx8y.js",
 "./assets/outlinesOut-D60qx6xs.js",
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
 "./assets/plugins-CYNhWnkf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CQL2XtXW.js",
 "./assets/price-book-DfXilHUH.js",
 "./assets/priceBookStore-D3-ym4zY.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B7Pt8ioT.js",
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
 "./assets/shopViews-C5Gn1UDU.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DmAc4Gmv.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CrCRnrj4.js",
 "./assets/syncRun-CPm-JQ75.js",
 "./assets/syncStatus-Bxg_kGSR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Ni9kOKyy.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DeXhfLYz.js",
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
