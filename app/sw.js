// CabinetCAD 0.7.139: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.139-cabf572c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-kexmzBVj.js",
 "./assets/AccessoryPicker-DdeIcQ6g.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C_MNuoaa.js",
 "./assets/ArrangeTools-nSMs6HrO.js",
 "./assets/AssistantPanel-DkkDudyL.js",
 "./assets/BackupPlace-CSwUGkF_.js",
 "./assets/BallparkDialog-DNia6j5n.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-2csMUI5A.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-oXlGqcRT.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BRCtVhvo.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BSX109KT.js",
 "./assets/CabinetDrawing-CfVspmGP.js",
 "./assets/CabinetParts-pLdw6B9U.js",
 "./assets/CadImport-DuA5s_Oq.js",
 "./assets/CarveDialog-BWHDle08.js",
 "./assets/CheatSheet-DST8Ga4D.js",
 "./assets/CncPanel-BvFl8a8I.js",
 "./assets/CncQuoteDialog-Div6m4iT.js",
 "./assets/CommandBox-DmHT30j6.js",
 "./assets/CommunityPanel-D7z7hz7R.js",
 "./assets/CutListView-DgJnXTTL.js",
 "./assets/CutViewer-Crl5Znrp.js",
 "./assets/DrawerBoxPage-BzsswJ0B.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-YVYEWIf4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Fh8KcG5p.js",
 "./assets/FeatureMenu-QAUs4WTV.js",
 "./assets/FitDialog-C2ArPz42.js",
 "./assets/FixtureCard-oF2SSpkj.js",
 "./assets/FridgePanelDialog-nvygSf-J.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CpEWG2yG.js",
 "./assets/HoodPage-BCrwKZ8r.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BzLkx-LI.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-IIgimFIN.js",
 "./assets/JobDetailsBox-xJkRO5Qq.js",
 "./assets/LabelSheets-CR5ECpTM.js",
 "./assets/MachineSetup-CvpupaJ-.js",
 "./assets/MatchOverlay-B4isQB7z.js",
 "./assets/MaterialSwap-Wvu5RoYo.js",
 "./assets/MeasureRoom-BQx3vv9b.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CfqVXnTf.js",
 "./assets/MoneyViews-DMXM_td2.js",
 "./assets/NotComplete-MQcnQLrI.js",
 "./assets/OrdersView-D9RcNsWx.js",
 "./assets/PartPicture-CTTtMoyI.js",
 "./assets/PatternDialog-FjeAPzYG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BPB5vrOv.js",
 "./assets/PurchasePanel-B_j_Oidl.js",
 "./assets/QuoteDialog-Vnt2aC0I.js",
 "./assets/ReportDialog-ko5fK_lD.js",
 "./assets/RevisionsPanel-D2OveKcB.js",
 "./assets/Room3D-55rI3FKQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DJ989OV4.js",
 "./assets/RoomPlan-DwIb43vR.js",
 "./assets/RunSheets-DB5EHLuS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-rnKQNm6K.js",
 "./assets/SetUpCnc-BQQ4K1td.js",
 "./assets/ShapeCard-D_4gBiV_.js",
 "./assets/ShapeMark-CwPFA_9x.js",
 "./assets/ShopDrawingsDialog-lvknPT8K.js",
 "./assets/ShopFloor-B6wFnJWf.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-qD8_7aSC.js",
 "./assets/SignOffDialog-BH3IMaac.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BzOtneuG.js",
 "./assets/TallDoorsDialog-D5tnEOj8.js",
 "./assets/WallEditor-Cpmm5O9S.js",
 "./assets/WallElevation-DXt3RbhZ.js",
 "./assets/WeekView-DAUPJhkb.js",
 "./assets/WhatYouMake-DP0Z9UZG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-R3dmuXIE.js",
 "./assets/backupRun-yvgged4i.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-kcNtu20l.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ZaR2-2cQ.js",
 "./assets/change-order-BD8NkteD.js",
 "./assets/changelog-BZmAdmpX.js",
 "./assets/cnc-CaBmO2cV.js",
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
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CsrwqYN3.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CBvelgBO.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D1zArNNP.js",
 "./assets/index-1sxg8sEK.css",
 "./assets/index-CnpTXWzO.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BqMDBlCb.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-NbRt_2WB.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BUj7uIHL.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-_13gfhSO.js",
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
 "./assets/plugins-COYpCcno.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bc6LoK9R.js",
 "./assets/price-book-Dy0P2WoB.js",
 "./assets/priceBookStore-Bbst1I14.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cld31DoE.js",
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
 "./assets/shopViews-D7ITd8LF.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DTJYtvUv.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive--UYF1LlZ.js",
 "./assets/syncRun-Oqi8aAmB.js",
 "./assets/syncStatus-v3d97xLn.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-aCALNun3.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BcmcMmrw.js",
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
