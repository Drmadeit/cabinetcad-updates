// CabinetCAD 0.7.393: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.393-4afe1144";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B1-Cim6v.js",
 "./assets/AccessoryPicker-CM-G2Qtc.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-dbx5wpAg.js",
 "./assets/ArrangeTools-D3Hx2ehc.js",
 "./assets/AssistantPanel-Ci2Drtr8.js",
 "./assets/BackupPlace-D28E_TQe.js",
 "./assets/BallparkDialog-BuYPsAVB.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog--XNswSsH.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BSaWQwiC.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BG3D0O-m.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DIIpYOAa.js",
 "./assets/CabinetDrawing-56ZXtMyo.js",
 "./assets/CabinetParts-hELURYf6.js",
 "./assets/CadImport-CHF3DOUc.js",
 "./assets/CarveDialog-D1JNSFH8.js",
 "./assets/CheatSheet-CUqPfL9s.js",
 "./assets/CncPanel-knJ3rb8a.js",
 "./assets/CncQuoteDialog-CTj88YEH.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-B_N29pER.js",
 "./assets/CommandBox-C_BD2-PR.js",
 "./assets/CommunityPanel-TByp1E-S.js",
 "./assets/CutListView-CI-A1e4-.js",
 "./assets/CutViewer-a9Ox0Rsa.js",
 "./assets/DrawerBoxPage-C6399DIK.js",
 "./assets/DrawingSet-BJ7SqSbF.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CEzBe2qU.js",
 "./assets/FeatureMenu-CSenz-i-.js",
 "./assets/FitDialog-6Ssjs6JP.js",
 "./assets/FixtureCard-C1WsNS6C.js",
 "./assets/FridgePanelDialog-DjN_6cij.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-pzyxSTmn.js",
 "./assets/HoodPage-3l6LculW.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-CUClvIzp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DK-2yI1t.js",
 "./assets/IslandBack-DxP5uK1t.js",
 "./assets/JobDetailsBox-EnHBir15.js",
 "./assets/LabelSheets-C5J2liaD.js",
 "./assets/MachineSetup-DGm_pmyA.js",
 "./assets/MatchOverlay-CP6Yt9Ck.js",
 "./assets/MaterialSwap-1JTZ9OL1.js",
 "./assets/MeasureRoom-D7Iyie27.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D7VscmBI.js",
 "./assets/MoneyViews-DHcWSKMn.js",
 "./assets/NotComplete-m1NeSkRI.js",
 "./assets/OrdersView-CvsPBomo.js",
 "./assets/PartPicture-vFfbvewc.js",
 "./assets/PatternDialog-jGXFkv7Y.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CjjlANoC.js",
 "./assets/PurchasePanel-0QYNxKy8.js",
 "./assets/QuoteDialog-Dz_bL_MG.js",
 "./assets/ReportDialog-CogEYFUS.js",
 "./assets/RevisionsPanel-CTRGBVIQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CiyjNsL0.js",
 "./assets/RoomPanel-DMbhLSVL.js",
 "./assets/RoomPlan-D1yCpNy8.js",
 "./assets/RunSheets-ZBq0AOoi.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CpmkgyTA.js",
 "./assets/SetUpCnc-DVeG5ZRu.js",
 "./assets/ShapeCard-BLriXYRv.js",
 "./assets/ShapeMark-BqTLKA1b.js",
 "./assets/ShopDrawingsDialog-dOx1WlLv.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D3V41056.js",
 "./assets/ShortcutSheet-DiWIb9yx.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DfkIUOZD.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-De_gLycp.js",
 "./assets/TallDoorsDialog-BG3OV6QE.js",
 "./assets/WallEditor-CMbKGVf_.js",
 "./assets/WallElevation-DcxXm68O.js",
 "./assets/WeekView-COaxsXxy.js",
 "./assets/WhatYouMake-BfOCpANQ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-D50px2JC.js",
 "./assets/assistant-CU1yh7yg.js",
 "./assets/backupRun-fU8kcmx2.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Kl6ysdUv.js",
 "./assets/bought-cabinets-Dfa-uVhe.js",
 "./assets/brep-C2rZTwQw.js",
 "./assets/build-sheet-BkRW6EiW.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BWLXR-zf.js",
 "./assets/change-order-C9HEA3CW.js",
 "./assets/changelog-DzoASYGO.js",
 "./assets/cnc-2C7hZiHp.js",
 "./assets/commands-93UR4Zxp.js",
 "./assets/commands-ikt8-74y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-CeRjzhKT.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DgGlsDFH.js",
 "./assets/engine-XxFcrsOz.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-QRFH74ix.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Cr_n8EJU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BPD9VlON.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-BK6nayfF.js",
 "./assets/host-CQVJz7_s.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-B5QdqOMQ.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-xJDHvM0Q.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BQFWYJe0.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BxLYYpg1.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CSaiTOrP.js",
 "./assets/model-CT8lS98_.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-YUiWY8RY.js",
 "./assets/on-cnc-BIxIuapW.js",
 "./assets/outlinesOut-KKa15Vtx.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bm5CsX1O.js",
 "./assets/photos-BM0T9e9B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CYKTXWxp.js",
 "./assets/plugin-0GpdVHHT.js",
 "./assets/plugins-Bbi5iUXv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C68Ib4lF.js",
 "./assets/price-book-BNG4f1E4.js",
 "./assets/priceBookStore-BJsiSAS1.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-kLdyk6GB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DjpGC29O.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BLKpk9UR.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DObMgjGj.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-BF7Sj7hR.js",
 "./assets/sheets-suxzdtJj.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-OB99h118.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DW-b1yOE.js",
 "./assets/sketchExport-CL1xV5G7.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive--KvCZ816.js",
 "./assets/syncRun-DxJOYyfU.js",
 "./assets/syncStatus-BjlEbx8i.js",
 "./assets/template-BSMQgroR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CIf3xLuq.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bx31MjfC.js",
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
