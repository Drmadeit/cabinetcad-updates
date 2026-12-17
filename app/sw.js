// CabinetCAD 0.7.257: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.257-2fb18bde";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-I8VOM2E6.js",
 "./assets/AccessoryPicker-Dcn6F9dA.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DOpyDewx.js",
 "./assets/ArrangeTools-Dw6UVH1C.js",
 "./assets/AssistantPanel-CHv9XD_a.js",
 "./assets/BackupPlace-DO36nhZS.js",
 "./assets/BallparkDialog-BPxk83mI.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-bXnBtw6D.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-vmVvALtC.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C_IM977a.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BN_EmSdO.js",
 "./assets/CabinetDrawing-DV4u7lh2.js",
 "./assets/CabinetParts-D-QFPHrS.js",
 "./assets/CadImport-Q--FW0fe.js",
 "./assets/CarveDialog-Beo3GSBC.js",
 "./assets/CheatSheet-Dd5sI7gG.js",
 "./assets/CncPanel-BToyI3AK.js",
 "./assets/CncQuoteDialog-D4Xd-kYH.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BlFSKKo-.js",
 "./assets/CommandBox-CwbzwIpH.js",
 "./assets/CommunityPanel-DN4ZMa4i.js",
 "./assets/CutListView-Db_nD7pz.js",
 "./assets/CutViewer-BjotrdM_.js",
 "./assets/DrawerBoxPage-BBiFbK0f.js",
 "./assets/DrawingSet-B9UxLTpS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DbIPtPG2.js",
 "./assets/FeatureMenu-D4JLjXGl.js",
 "./assets/FitDialog-6Rede8uG.js",
 "./assets/FixtureCard-of6iWWQu.js",
 "./assets/FridgePanelDialog-Iuk9sGtX.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CeDUjAHO.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DMFyCr90.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D_HmcAs0.js",
 "./assets/InteriorEditor-CZHwMnDI.js",
 "./assets/JobDetailsBox-B8Faxr1W.js",
 "./assets/LabelSheets-98du9pGw.js",
 "./assets/MachineSetup-DbEuNOir.js",
 "./assets/MatchOverlay-DW4p7uua.js",
 "./assets/MaterialSwap-lx5N1gwz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-f8neJAZi.js",
 "./assets/Model3D-C8I_1Zbk.js",
 "./assets/MoneyViews-PdflIYJp.js",
 "./assets/NotComplete-Bz5CZ_8a.js",
 "./assets/OrdersView-DQYC4R9i.js",
 "./assets/PartPicture-EVGvc8zx.js",
 "./assets/PatternDialog-Dhrhx3br.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BsVGmzXe.js",
 "./assets/PurchasePanel-D1r7ImCU.js",
 "./assets/QuoteDialog-CxnvL6BL.js",
 "./assets/ReportDialog-D3j-uuuW.js",
 "./assets/RevisionsPanel-DdgogiSI.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Fb_gtwoN.js",
 "./assets/RoomPanel-BCWMAwqA.js",
 "./assets/RoomPlan-BOXrpIcJ.js",
 "./assets/RunSheets-CqOaglev.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Y-zEjMIE.js",
 "./assets/SetUpCnc-CE88T33c.js",
 "./assets/ShapeCard-B9Dprpo_.js",
 "./assets/ShapeMark-sWpW5N5J.js",
 "./assets/ShopDrawingsDialog-kFKuJI_d.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-YjMyfyfw.js",
 "./assets/ShortcutSheet-Bw_deZkN.js",
 "./assets/SignOffDialog-B97OJaLy.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BJJp7lfd.js",
 "./assets/TallDoorsDialog-KeLkfARb.js",
 "./assets/WallEditor-D19Xqs-m.js",
 "./assets/WallElevation-BntezvCa.js",
 "./assets/WeekView-DmLn7LGg.js",
 "./assets/WhatYouMake-BhA808O1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BLR_qVnD.js",
 "./assets/backupRun-CS1naxPE.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BGdGfFaf.js",
 "./assets/change-order-C1Qa6hwN.js",
 "./assets/changelog-Cac9b_E8.js",
 "./assets/cnc-BsAKf8w1.js",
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
 "./assets/drawnStockNow-BRrLfu8J.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BHZGfOHK.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CRoCu9YU.js",
 "./assets/index-CP_h3-xh.css",
 "./assets/index-DHyddZ3q.js",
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
 "./assets/node.browser-BIUgACjG.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-C_aA58KL.js",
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
 "./assets/plugins-Dzc3bXQc.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CG__yVPc.js",
 "./assets/price-book-CDGSuWvf.js",
 "./assets/priceBookStore-BwvcMDLt.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CSwZUz5N.js",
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
 "./assets/sketchExport-BVPN2Ldx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BBeUBDla.js",
 "./assets/syncRun-BN1LdHg7.js",
 "./assets/syncStatus-DUkrNBeS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dpf0b-YZ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DV1D6YJu.js",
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
