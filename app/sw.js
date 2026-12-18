// CabinetCAD 0.7.258: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.258-957f1d50";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-nzQ8c4WZ.js",
 "./assets/AccessoryPicker-3Rb-zNjf.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dmr5-H55.js",
 "./assets/ArrangeTools-3SqcROCZ.js",
 "./assets/AssistantPanel-CITbWDSU.js",
 "./assets/BackupPlace-D05_XNPz.js",
 "./assets/BallparkDialog-CHiFx_UZ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CH9k1eWs.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Br6nbgWf.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-5XR6eo6U.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-bofKjoul.js",
 "./assets/CabinetDrawing-iRojOEgc.js",
 "./assets/CabinetParts-C0tvc7-B.js",
 "./assets/CadImport-Cgj4nSvt.js",
 "./assets/CarveDialog-DYQD2PDa.js",
 "./assets/CheatSheet-D9eOA8ff.js",
 "./assets/CncPanel-CThbZSGF.js",
 "./assets/CncQuoteDialog-q4Ch0CgG.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-qATVWGVt.js",
 "./assets/CommandBox-BPPRq39H.js",
 "./assets/CommunityPanel-CgQB2Vcw.js",
 "./assets/CutListView-f_BKO2JN.js",
 "./assets/CutViewer-BWVARVwq.js",
 "./assets/DrawerBoxPage-CMBvbWLY.js",
 "./assets/DrawingSet-BOujvK8D.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dxijnoh1.js",
 "./assets/FeatureMenu-BIz16_PP.js",
 "./assets/FitDialog-ZRZR2EBg.js",
 "./assets/FixtureCard-CXyyEoX2.js",
 "./assets/FridgePanelDialog-B5jTOkon.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C3IzZ-yE.js",
 "./assets/HoodPage-ByOIgiyA.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-kbv5eM4a.js",
 "./assets/InteriorEditor-BQqs_whE.js",
 "./assets/JobDetailsBox-Cxo0PHF_.js",
 "./assets/LabelSheets-CmUinkm_.js",
 "./assets/MachineSetup-Bbu03c4U.js",
 "./assets/MatchOverlay-BxdN3MP5.js",
 "./assets/MaterialSwap-DewzH2s2.js",
 "./assets/MeasureRoom-CQsEf_F3.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BSmNg7NL.js",
 "./assets/MoneyViews-DSPkWx8U.js",
 "./assets/NotComplete-CEm9FGf3.js",
 "./assets/OrdersView-BDqL7CKI.js",
 "./assets/PartPicture-BMEr3g4d.js",
 "./assets/PatternDialog-Qw8F-bN0.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D07CrrFU.js",
 "./assets/PurchasePanel-IMALe-im.js",
 "./assets/QuoteDialog-CuNMigz5.js",
 "./assets/ReportDialog-CmRIhDRY.js",
 "./assets/RevisionsPanel-BjsZ8Jbo.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-cxVCfqDJ.js",
 "./assets/RoomPanel-Dxssa1q6.js",
 "./assets/RoomPlan-DXSFQWoJ.js",
 "./assets/RunSheets-Cc8yVMoo.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-LdqZsK8M.js",
 "./assets/SetUpCnc-BE-bdnzZ.js",
 "./assets/ShapeCard-CjyRGNfc.js",
 "./assets/ShapeMark-JozNjs-C.js",
 "./assets/ShopDrawingsDialog-CfEyU36n.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DWHCHbku.js",
 "./assets/ShortcutSheet-Sn7H9LWA.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-PmzrJEf8.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D6wH1Kj5.js",
 "./assets/TallDoorsDialog-DWxGRBF-.js",
 "./assets/WallEditor-BbA_TFg8.js",
 "./assets/WallElevation-BXO1MjLS.js",
 "./assets/WeekView-Fewx8kkz.js",
 "./assets/WhatYouMake-CD5tlemL.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-fc5NViE8.js",
 "./assets/backupRun-CuzOkZKC.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-WSZRh90Q.js",
 "./assets/change-order-BVKA_QO5.js",
 "./assets/changelog-Dqs2Deu4.js",
 "./assets/cnc-cyocUzqc.js",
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
 "./assets/drawnStockNow-ByPdfBPN.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cs2OXVib.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-wUQ1nw3R.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-g9kV_HzK.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DyD8KUId.js",
 "./assets/outlinesOut-we2K751B.js",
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
 "./assets/plugins-DoD7tWRf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DiCFVWM3.js",
 "./assets/price-book-CDo-4ngo.js",
 "./assets/priceBookStore-x9Cei7wa.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-UFq-D5Mp.js",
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
 "./assets/sketchExport-DpaSkzxV.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-8SbA2Gtx.js",
 "./assets/syncRun-Cfxe5pTV.js",
 "./assets/syncStatus-VWPQBK0b.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-vny2-ec2.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BZhRVlWy.js",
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
