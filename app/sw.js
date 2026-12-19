// CabinetCAD 0.7.274: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.274-af8f456f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BazcrLC5.js",
 "./assets/AccessoryPicker-7Ql2UgpF.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DTkIYI7o.js",
 "./assets/ArrangeTools-Bd3skCmd.js",
 "./assets/AssistantPanel-DV_AE3gd.js",
 "./assets/BackupPlace-DupC9WWl.js",
 "./assets/BallparkDialog-Bfsxk8xa.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dk28S6B0.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C0fmYIRx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B07jxK4M.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-3EJL_T_U.js",
 "./assets/CabinetDrawing-BO49ucZi.js",
 "./assets/CabinetParts-Bhw3XNcg.js",
 "./assets/CadImport-BZuuQgfN.js",
 "./assets/CarveDialog-xBGagk6g.js",
 "./assets/CheatSheet-DNgZbzkH.js",
 "./assets/CncPanel-01QUdm_S.js",
 "./assets/CncQuoteDialog-DD1OATNt.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DlTKW_ZW.js",
 "./assets/CommandBox-CMVoIFdl.js",
 "./assets/CommunityPanel-C3Ik-yHz.js",
 "./assets/CutListView-hp7c6n9k.js",
 "./assets/CutViewer-BzqRBt4N.js",
 "./assets/DrawerBoxPage-Z9lrtTIc.js",
 "./assets/DrawingSet-B-Go4bcY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DsPRt15z.js",
 "./assets/FeatureMenu-BHBwplXH.js",
 "./assets/FitDialog-hn6Kcj3X.js",
 "./assets/FixtureCard-Cs-icei1.js",
 "./assets/FridgePanelDialog-Duv3PsBa.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DCyGMn5z.js",
 "./assets/HoodPage--RFMhmKa.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-r0Po2NwQ.js",
 "./assets/InteriorEditor-Cnlavs0S.js",
 "./assets/JobDetailsBox-CcTISkFb.js",
 "./assets/LabelSheets-DpV1AJt5.js",
 "./assets/MachineSetup-B0I-ih7u.js",
 "./assets/MatchOverlay-CJLltCEC.js",
 "./assets/MaterialSwap-Ce3-ZJdF.js",
 "./assets/MeasureRoom-Bey-VT06.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Divg_kjJ.js",
 "./assets/MoneyViews-DMsU7Lpi.js",
 "./assets/NotComplete-Bd-MM6GD.js",
 "./assets/OrdersView-BuwdfwwC.js",
 "./assets/PartPicture-Yr9Gd_tZ.js",
 "./assets/PatternDialog-dhe5TW5-.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bsg08VK7.js",
 "./assets/PurchasePanel-DnlK4R98.js",
 "./assets/QuoteDialog-D3KMpbk3.js",
 "./assets/ReportDialog-KkAx_fOe.js",
 "./assets/RevisionsPanel-DHTkC701.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-O2FqaxQf.js",
 "./assets/RoomPanel-Cq3ei682.js",
 "./assets/RoomPlan-CnmmRe0R.js",
 "./assets/RunSheets-DY8Fklza.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CQ2MK034.js",
 "./assets/SetUpCnc-DtMgVN-n.js",
 "./assets/ShapeCard-Uk26cXkP.js",
 "./assets/ShapeMark-BZQZ5wds.js",
 "./assets/ShopDrawingsDialog-qsSKg0ex.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BduAZRst.js",
 "./assets/ShortcutSheet-CKv1EzOZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DByoYk4M.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D5mxMokw.js",
 "./assets/TallDoorsDialog-BGpI2e0x.js",
 "./assets/WallEditor-Dry2CJR2.js",
 "./assets/WallElevation-CegZ-HV9.js",
 "./assets/WeekView-ChJ6v6fg.js",
 "./assets/WhatYouMake-C13S8_9J.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CYj0uxYq.js",
 "./assets/backupRun-EAULG5nf.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DWMHshFs.js",
 "./assets/change-order-BL3aE95O.js",
 "./assets/changelog-PlcsExXl.js",
 "./assets/cnc-CQJGmlRZ.js",
 "./assets/commands-CJy6pniI.js",
 "./assets/commands-Co1dOQIK.js",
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
 "./assets/drawnStockNow-EI8Ag198.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B73zx1Ls.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BYtW0ZDq.js",
 "./assets/index-D359vCQ-.js",
 "./assets/index-DTN6GXV9.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-D5deQ4c3.js",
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
 "./assets/node.browser-NthKclxk.js",
 "./assets/outlinesOut--3pYjWcq.js",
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
 "./assets/plugins-Bz260bGr.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-bWDbHzoo.js",
 "./assets/price-book-DTexpBYQ.js",
 "./assets/priceBookStore-DAVf3k4P.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CW5uobnT.js",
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
 "./assets/sketchExport-B0ZzNk4R.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DT2HcR7Z.js",
 "./assets/syncRun-B9n3iwn0.js",
 "./assets/syncStatus-7o5QRSIN.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DJ2J_oHE.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D188qMdx.js",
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
