// CabinetCAD 0.7.298: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.298-87942f99";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BxP9zoh3.js",
 "./assets/AccessoryPicker-BkVfUdc9.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dep-XEtF.js",
 "./assets/ArrangeTools-BZpK7_zU.js",
 "./assets/AssistantPanel-i2PeiXUt.js",
 "./assets/BackupPlace-BsLfzwmw.js",
 "./assets/BallparkDialog-CEWYElGM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BjbIBKxb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C_vmx2vS.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C4nM7Hhz.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-l8Mrawa5.js",
 "./assets/CabinetDrawing-BhmWwSJ4.js",
 "./assets/CabinetParts-Bxvf8es-.js",
 "./assets/CadImport-Nu-rJ5hf.js",
 "./assets/CarveDialog-B6GEk6ZZ.js",
 "./assets/CheatSheet-Cd_T7-89.js",
 "./assets/CncPanel-CwY6aDLF.js",
 "./assets/CncQuoteDialog-Dxn4jowN.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-eeNVSvmq.js",
 "./assets/CommandBox-Ctv6Qomf.js",
 "./assets/CommunityPanel-BHVU6H7S.js",
 "./assets/CutListView-DfVmrfss.js",
 "./assets/CutViewer-4P17323w.js",
 "./assets/DrawerBoxPage-CDq18_yF.js",
 "./assets/DrawingSet-D-oPsAqU.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CCa-9CvQ.js",
 "./assets/FeatureMenu-BQQH9KH2.js",
 "./assets/FitDialog-B5SzmfQA.js",
 "./assets/FixtureCard-ChudgVz9.js",
 "./assets/FridgePanelDialog-WW9kbYxJ.js",
 "./assets/HardwarePicker-6-Tf9u3N.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-_HUCQu7K.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D-czcrZX.js",
 "./assets/InteriorEditor-J31PH17U.js",
 "./assets/IslandBack-DZklLDqj.js",
 "./assets/JobDetailsBox-D9uvlJme.js",
 "./assets/LabelSheets-CbVYGw4n.js",
 "./assets/MachineSetup-BtJAQHgw.js",
 "./assets/MatchOverlay-BsyFxhiA.js",
 "./assets/MaterialSwap-Cyth2n2Q.js",
 "./assets/MeasureRoom-BTBhIzlU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dio-NP_a.js",
 "./assets/MoneyViews-C9TmeWTg.js",
 "./assets/NotComplete-Ce5NlMbb.js",
 "./assets/OrdersView-Ce4uSdUs.js",
 "./assets/PartPicture-DLXIRwdJ.js",
 "./assets/PatternDialog-Div7SX45.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C05pdyJA.js",
 "./assets/PurchasePanel-CTJy_5hI.js",
 "./assets/QuoteDialog-DPFvvKmt.js",
 "./assets/ReportDialog-CD2HQKac.js",
 "./assets/RevisionsPanel-LmYjZ20U.js",
 "./assets/Room3D--nQ66hzJ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CS_wqEPb.js",
 "./assets/RoomPlan-DTd39eHz.js",
 "./assets/RunSheets-CJEfFUe5.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DX4rVw_N.js",
 "./assets/SetUpCnc-DdPH6Siu.js",
 "./assets/ShapeCard-DqJD_sU-.js",
 "./assets/ShapeMark-CKu45HOy.js",
 "./assets/ShopDrawingsDialog-CqLs9xtu.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BXlZqM2l.js",
 "./assets/ShortcutSheet-B-llnoj7.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DnYzq5op.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Bnf3wrl7.js",
 "./assets/TallDoorsDialog-C1XyfNNP.js",
 "./assets/WallEditor-Crv34kA6.js",
 "./assets/WallElevation-Cqei8078.js",
 "./assets/WeekView-CYtVowXR.js",
 "./assets/WhatYouMake-CSfO3eTW.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BJ16Oxiq.js",
 "./assets/back-side-_VCrxssm.js",
 "./assets/backupRun-BjZafONT.js",
 "./assets/bad-spots-Cb8WNrcL.js",
 "./assets/bought-cabinets-CN0nj3mp.js",
 "./assets/brep-DTMs8dmK.js",
 "./assets/build-sheet-Bwqq5wKL.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CsYeninE.js",
 "./assets/change-order-yZEn5038.js",
 "./assets/changelog-CE0FmwUv.js",
 "./assets/cnc-B0l7wRYx.js",
 "./assets/commands-D2Zkgegp.js",
 "./assets/commands-DdONDArt.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Due0WwHv.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-fIMCc5-s.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Bo0gaARy.js",
 "./assets/engine-BFyskbWc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BEZyhEfG.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CNHwshUr.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BrKElXNT.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-2USXREoY.js",
 "./assets/index-DZe_UNmL.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-K7_yaQuf.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CMcAw_iX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-tpeDp4x5.js",
 "./assets/model-CIeWSJop.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-B4xCUjXY.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CbSPzHWf.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-9b_jCP4Y.js",
 "./assets/photos-dtz06JbE.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BGHUE8mL.js",
 "./assets/plugins-DWaspsag.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CITbHHxK.js",
 "./assets/price-book-BCQFh7QX.js",
 "./assets/priceBookStore-D_PTN9W-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CdhepRw1.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BYGxwStA.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Br6LWtt7.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bt5IRbZI.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BUhCu4Fl.js",
 "./assets/sketchExport-BariHHBE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CJB4vcGr.js",
 "./assets/syncRun-DC6H-_y7.js",
 "./assets/syncStatus-BRhUYZWj.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CWH9ihT6.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B_vcOQXe.js",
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
