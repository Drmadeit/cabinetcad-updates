// CabinetCAD 0.7.386: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.386-42f46b3a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CnqogJDH.js",
 "./assets/AccessoryPicker-D8aQiDKl.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BNPJcwzM.js",
 "./assets/ArrangeTools-Dc6svXTh.js",
 "./assets/AssistantPanel-3jEXI8D6.js",
 "./assets/BackupPlace-DXmpUDSb.js",
 "./assets/BallparkDialog-B2F63PfJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dk54M4fI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BI7k738Q.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DMBffrBK.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-uRbHDZfv.js",
 "./assets/CabinetDrawing-Fh0BJsxx.js",
 "./assets/CabinetParts-CrVL5Ubq.js",
 "./assets/CadImport-D_ABGgQE.js",
 "./assets/CarveDialog-BS7MX16H.js",
 "./assets/CheatSheet-C3zKfCjF.js",
 "./assets/CncPanel-u0Ejh2Vt.js",
 "./assets/CncQuoteDialog-B2sg1kZC.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DuRg98o3.js",
 "./assets/CommandBox-BH9Js0wQ.js",
 "./assets/CommunityPanel-BBPxIXXm.js",
 "./assets/CutListView-DXEuOSIQ.js",
 "./assets/CutViewer-CRUAIC99.js",
 "./assets/DrawerBoxPage-XN9SIyUo.js",
 "./assets/DrawingSet-FYCrdPbi.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D-GHLUho.js",
 "./assets/FeatureMenu-sD-DTbyY.js",
 "./assets/FitDialog-CU15jnu1.js",
 "./assets/FixtureCard-BHFQLuvb.js",
 "./assets/FridgePanelDialog-CGMKE-Ce.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CT1mU9-y.js",
 "./assets/HoodPage-BYgctwSE.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-SabnZ7CI.js",
 "./assets/InteriorEditor-DgNdKm9A.js",
 "./assets/IslandBack-Crh1nSEG.js",
 "./assets/JobDetailsBox-BBivXhBz.js",
 "./assets/LabelSheets-Bhd5Qa1N.js",
 "./assets/MachineSetup-BQGDE2Fx.js",
 "./assets/MatchOverlay-BGMdtenM.js",
 "./assets/MaterialSwap-D5fN5eNh.js",
 "./assets/MeasureRoom-Bh0R0s7L.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BTsLdu3U.js",
 "./assets/MoneyViews-CvgV6ONI.js",
 "./assets/NotComplete-C6rRyimq.js",
 "./assets/OrdersView-CUylqeKP.js",
 "./assets/PartPicture-DVCSatiT.js",
 "./assets/PatternDialog-DLACeioV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-SYN0cEMv.js",
 "./assets/PurchasePanel-DZ18Zdas.js",
 "./assets/QuoteDialog-DJFM2QAM.js",
 "./assets/ReportDialog-Bg25RN3D.js",
 "./assets/RevisionsPanel-oV96PS5y.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BueqFv9w.js",
 "./assets/RoomPanel-BVMT07Uz.js",
 "./assets/RoomPlan-CxA0PSt_.js",
 "./assets/RunSheets-V6GQvm6E.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-3wG0lTYr.js",
 "./assets/SetUpCnc-BxyskWyO.js",
 "./assets/ShapeCard-Dsr_fzVv.js",
 "./assets/ShapeMark-CaJ6uME5.js",
 "./assets/ShopDrawingsDialog-CYRLLu8j.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CjJKqZME.js",
 "./assets/ShortcutSheet-6Cw6LRGq.js",
 "./assets/SignOffDialog-C0UZhdLq.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DfLqh8iw.js",
 "./assets/TallDoorsDialog-Ct2uFQRB.js",
 "./assets/WallEditor-CvdhSTGK.js",
 "./assets/WallElevation-DFfOSbn0.js",
 "./assets/WeekView-ChRlWVS9.js",
 "./assets/WhatYouMake-mbq4bV2R.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-jTuLBAKG.js",
 "./assets/assistant-BCuHNAXj.js",
 "./assets/backupRun-Ddeh4q-U.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-oKomKZkN.js",
 "./assets/bought-cabinets-CDQfEJCy.js",
 "./assets/brep-BEZsKVNE.js",
 "./assets/build-sheet-DaoHizgl.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-rYvd6dPn.js",
 "./assets/change-order-txYDzNQj.js",
 "./assets/changelog-DcJ7f6gP.js",
 "./assets/cnc-BIA02htG.js",
 "./assets/commands-B2UHPUfI.js",
 "./assets/commands-BDmywJiF.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BIMomNK7.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DqPMtNqD.js",
 "./assets/engine-DrIzRxBq.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-U6_4Da_u.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bjnnsoez.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-hd-eCjM5.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-hCu3Im6o.js",
 "./assets/host-BDjIThox.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-_aedJ9fp.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-rRKAm0CX.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-C_iq_0G8.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ibzbCAdT.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DN1chkau.js",
 "./assets/model-CIKk4ljf.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DjLoFMd5.js",
 "./assets/on-cnc-CqmLyMLF.js",
 "./assets/outlinesOut-DIO9e56j.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BCt_-t_l.js",
 "./assets/photos-CsI3rE5B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BkBQuryK.js",
 "./assets/plugin-BFozsmG6.js",
 "./assets/plugins-CLqXDG_X.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BIRvJdJQ.js",
 "./assets/price-book-CanzQR7u.js",
 "./assets/priceBookStore-Dxh3tQsn.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-LHjAa2nA.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CDsR7bD3.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-B7RPxV5K.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DX_yGn-V.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-kwF61TiL.js",
 "./assets/sheets-CHBaMoWb.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-Btn8j183.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DmzZQ3ZS.js",
 "./assets/sketchExport-C5v-CGlC.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-UQuv6dDk.js",
 "./assets/syncRun-CZw1yhS8.js",
 "./assets/syncStatus-BneG5at9.js",
 "./assets/template-B4Z27rZ3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DoB8QYeU.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CK2LuTUC.js",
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
