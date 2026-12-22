// CabinetCAD 0.7.352: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.352-7a53a2fe";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-oIdbL_4i.js",
 "./assets/AccessoryPicker-G20Ckg7f.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DRkBbCnI.js",
 "./assets/ArrangeTools-Dxqbh-YP.js",
 "./assets/AssistantPanel-CGMXv6ht.js",
 "./assets/BackupPlace-dgK6g5ks.js",
 "./assets/BallparkDialog-D5odwwYJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-_tN_vhZp.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DjfXr4SQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D1ttAlUs.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Bu3NLyGK.js",
 "./assets/CabinetDrawing-BxfNbmIH.js",
 "./assets/CabinetParts-BNWZpRRF.js",
 "./assets/CadImport-C5fVQdQm.js",
 "./assets/CarveDialog-IeJXUhny.js",
 "./assets/CheatSheet-CcKs6pRw.js",
 "./assets/CncPanel-BTGX7IPX.js",
 "./assets/CncQuoteDialog-C7UhcL1E.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DXHU4Vsy.js",
 "./assets/CommandBox-YjKqqN9o.js",
 "./assets/CommunityPanel-qzJC5bDP.js",
 "./assets/CutListView-DrQFMNL0.js",
 "./assets/CutViewer-Cu51wWnT.js",
 "./assets/DrawerBoxPage-Dm_ya32K.js",
 "./assets/DrawingSet-BWuxncdG.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-9kf81JBR.js",
 "./assets/FeatureMenu-BUMEyxrf.js",
 "./assets/FitDialog-BI3bzqP9.js",
 "./assets/FixtureCard-DsE5IXY5.js",
 "./assets/FridgePanelDialog-0Yck-IY5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C0siZDV6.js",
 "./assets/HoodPage-D38bctx4.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-Bxc2xdVp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DkLbufUr.js",
 "./assets/IslandBack-CvOwh_wN.js",
 "./assets/JobDetailsBox-BU_AjAmT.js",
 "./assets/LabelSheets-GB4myH6L.js",
 "./assets/MachineSetup-DdTX0Wcl.js",
 "./assets/MatchOverlay-DA6oU7wQ.js",
 "./assets/MaterialSwap-I8a07ujk.js",
 "./assets/MeasureRoom-CXa_3k2m.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CVuvBpLA.js",
 "./assets/MoneyViews-CIjTkzws.js",
 "./assets/NotComplete-Ct_Vu8x3.js",
 "./assets/OrdersView-7ZSP-8w5.js",
 "./assets/PartPicture-CgEzXiil.js",
 "./assets/PatternDialog-5vI_ekxL.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BCikujxE.js",
 "./assets/PurchasePanel-BWCLTbBd.js",
 "./assets/QuoteDialog-BRysc3P7.js",
 "./assets/ReportDialog-Co-Zx-Rs.js",
 "./assets/RevisionsPanel-bwtWPv-f.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DiPV5JFs.js",
 "./assets/RoomPanel-COKG0vaG.js",
 "./assets/RoomPlan-Bba14TGh.js",
 "./assets/RunSheets-Bi13-nud.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-qwpmnwtD.js",
 "./assets/SetUpCnc-GthGQlVK.js",
 "./assets/ShapeCard-mWsO__Zf.js",
 "./assets/ShapeMark-DjAV4wRT.js",
 "./assets/ShopDrawingsDialog-D-riz_xI.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Clsnb-jj.js",
 "./assets/ShortcutSheet-buil62cP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-d9ywyNUu.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-jR4krU8u.js",
 "./assets/TallDoorsDialog-BBJZm7I4.js",
 "./assets/WallEditor-BFWGUuaT.js",
 "./assets/WallElevation-BgobYkBh.js",
 "./assets/WeekView-Deo7MS77.js",
 "./assets/WhatYouMake-DkOZsZs1.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CppxV0Tk.js",
 "./assets/assistant-BlQGrD8f.js",
 "./assets/backupRun-Cxzs8Po1.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-ByQryAj5.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BZvlohaG.js",
 "./assets/change-order-DFe6Yrr9.js",
 "./assets/changelog-D0pnMf2v.js",
 "./assets/cnc-kFys5EnR.js",
 "./assets/commands-Bu_szfwJ.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Dh6NZPS2.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-EWJf0zEz.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bv3W2-ae.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-CS4cVi8O.js",
 "./assets/host-CI0YPlW5.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CJX5tLGA.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-CO57q3qU.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-6aAZyZL0.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DeC79kfG.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-XW8f4ltk.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-B44V6tFF.js",
 "./assets/plugins-DKaLSG-p.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DuHL8ckK.js",
 "./assets/price-book-DdAecodo.js",
 "./assets/priceBookStore-FDeHRpgf.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-ClQwwwA3.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CaDKM_WB.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DhGWPMT5.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-Dhgz1whT.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-Cng9Trlf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DAOvj5Py.js",
 "./assets/syncRun-D_GC_3Ht.js",
 "./assets/syncStatus-Mf4MiyjI.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DRNDOZIg.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Dfq-EE_4.js",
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
