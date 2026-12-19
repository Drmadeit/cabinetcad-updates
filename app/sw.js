// CabinetCAD 0.7.284: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.284-9bb9c04d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bg5lJysW.js",
 "./assets/AccessoryPicker-CYKKhbxm.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D4QdXjoL.js",
 "./assets/ArrangeTools-DJ-kL4ni.js",
 "./assets/AssistantPanel-jjiO_LJS.js",
 "./assets/BackupPlace-CDsG5YFf.js",
 "./assets/BallparkDialog-YumrByXC.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bn-NqFAG.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DmN7XMtZ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Ct1rrIzX.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cp3wFomz.js",
 "./assets/CabinetDrawing-BkLu9JIn.js",
 "./assets/CabinetParts-JX6_6NU4.js",
 "./assets/CadImport-Dyxq_g78.js",
 "./assets/CarveDialog-CIMIa1t0.js",
 "./assets/CheatSheet-DjZgSpnK.js",
 "./assets/CncPanel-CyYnGmu2.js",
 "./assets/CncQuoteDialog-cr94EvZy.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BGZWAXZi.js",
 "./assets/CommandBox-Csp-1g7l.js",
 "./assets/CommunityPanel-9X2aV4a_.js",
 "./assets/CutListView-v-2HT2y7.js",
 "./assets/CutViewer-BzSQrZC4.js",
 "./assets/DrawerBoxPage-Ct6zo9j0.js",
 "./assets/DrawingSet-DpjxZmrc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CvQl7rWy.js",
 "./assets/FeatureMenu-BFEECd2u.js",
 "./assets/FitDialog-DDQSL-dx.js",
 "./assets/FixtureCard-CIQA3LLN.js",
 "./assets/FridgePanelDialog-B523jUPF.js",
 "./assets/HardwarePicker-B5iB4g5m.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CMnDvIZA.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BomRgeC3.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-RBxKveAE.js",
 "./assets/JobDetailsBox-CYvrFqNs.js",
 "./assets/LabelSheets-98A9CUUS.js",
 "./assets/MachineSetup-CQF-T5zQ.js",
 "./assets/MatchOverlay-B1_rQI8R.js",
 "./assets/MaterialSwap-BILaQQi3.js",
 "./assets/MeasureRoom-C0QX1RA8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-vdXWCIov.js",
 "./assets/MoneyViews-4jnDU98W.js",
 "./assets/NotComplete-DqONKIFm.js",
 "./assets/OrdersView-D8oieasu.js",
 "./assets/PartPicture-DeZgnzI5.js",
 "./assets/PatternDialog-CDZjXKI8.js",
 "./assets/Photos--FeQyR9b.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DV5wQ22S.js",
 "./assets/QuoteDialog-lSuhcZ_p.js",
 "./assets/ReportDialog-BjNwPuwA.js",
 "./assets/RevisionsPanel-5A5WaPHA.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D5REqySt.js",
 "./assets/RoomPanel-D8RVobcL.js",
 "./assets/RoomPlan-MfXSoPb5.js",
 "./assets/RunSheets-DsaPtEIN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dg1CWsD0.js",
 "./assets/SetUpCnc-B8yHSveh.js",
 "./assets/ShapeCard-BYsQTeDQ.js",
 "./assets/ShapeMark-CaoxqfOm.js",
 "./assets/ShopDrawingsDialog-Dhu2-P_8.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BGaMK_Iz.js",
 "./assets/ShortcutSheet-CE_CfsKp.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D0RpSH9s.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B8e-OuGe.js",
 "./assets/TallDoorsDialog-C4k59bKX.js",
 "./assets/WallEditor-C-ivVa7Z.js",
 "./assets/WallElevation-BRFtgG8Z.js",
 "./assets/WeekView-Zys2oVsb.js",
 "./assets/WhatYouMake-Coej7uFw.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C3I5uusn.js",
 "./assets/backupRun-D_Xr_g4u.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-JSscEbuq.js",
 "./assets/change-order-C94dkGxD.js",
 "./assets/changelog-BE_O1lHQ.js",
 "./assets/cnc-CocSLdG2.js",
 "./assets/commands-DLzNRWdn.js",
 "./assets/commands-Jn8cnMU9.js",
 "./assets/commands-hzGiO-Np.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-COTZ8SZT.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BBN4DEOz.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CiRi76HK.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-PSlMQbD8.js",
 "./assets/index-3vj8uGBd.js",
 "./assets/index-DB8XEts4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DZaYlKjf.js",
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
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-XRz6H74B.js",
 "./assets/outlinesOut-D7_bWyLX.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CYNufJ_3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DH_yZNjt.js",
 "./assets/price-book-DgR_KWo5.js",
 "./assets/priceBookStore-DiPzGtsS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CA86v2Xu.js",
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
 "./assets/sketchExport-QCrekUj6.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DO3NHS8O.js",
 "./assets/syncRun-BwkQpxaB.js",
 "./assets/syncStatus-9QN-FDOW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Cfl59QXi.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-1fC1KbTb.js",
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
