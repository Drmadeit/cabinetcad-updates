// CabinetCAD 0.7.391: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.391-da9de327";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Ce6cffAd.js",
 "./assets/AccessoryPicker-FnE8LSQK.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-MXs1X77w.js",
 "./assets/ArrangeTools-DUjjXtxb.js",
 "./assets/AssistantPanel-DNv0rNDn.js",
 "./assets/BackupPlace-CuGrQMb2.js",
 "./assets/BallparkDialog-Bv7uYx-H.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BduLQyCz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-wVk25Ley.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DVaXe9sG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CzlMKlSL.js",
 "./assets/CabinetDrawing-r4QFumBb.js",
 "./assets/CabinetParts-DdX81akq.js",
 "./assets/CadImport-BPAUK0m0.js",
 "./assets/CarveDialog-YgNZ8G-i.js",
 "./assets/CheatSheet-DHDcq73u.js",
 "./assets/CncPanel-C3TpFWKK.js",
 "./assets/CncQuoteDialog-DLoVzcMg.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cf-TgNkw.js",
 "./assets/CommandBox-owB8vpyp.js",
 "./assets/CommunityPanel-C-i2pARH.js",
 "./assets/CutListView-B1KuDq_E.js",
 "./assets/CutViewer-DOgy77oe.js",
 "./assets/DrawerBoxPage-8D9TsNUh.js",
 "./assets/DrawingSet-B8uf9NMI.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DwiB4Rlh.js",
 "./assets/FeatureMenu-CetGqaJO.js",
 "./assets/FitDialog-BCAzQtkD.js",
 "./assets/FixtureCard-BPcFMmjf.js",
 "./assets/FridgePanelDialog-CB5n6VTB.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DNvae_BB.js",
 "./assets/HoodPage-B4X7wWqz.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-BvSf0t84.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DyYe4W73.js",
 "./assets/IslandBack-C1gwJrS8.js",
 "./assets/JobDetailsBox-BGeSRH1p.js",
 "./assets/LabelSheets-DvGKotd8.js",
 "./assets/MachineSetup-DbYBye5V.js",
 "./assets/MatchOverlay-i-uWOR1O.js",
 "./assets/MaterialSwap-CJ4-K_jE.js",
 "./assets/MeasureRoom-Dg_5ol4R.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Bd1T-m_G.js",
 "./assets/MoneyViews-BubY3sd2.js",
 "./assets/NotComplete-BnkygzeQ.js",
 "./assets/OrdersView-DDox8Y38.js",
 "./assets/PartPicture-CT37GPpB.js",
 "./assets/PatternDialog-b1KTYTC0.js",
 "./assets/Photos-7vt-TTOS.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Boo9NKow.js",
 "./assets/QuoteDialog-BzznfV06.js",
 "./assets/ReportDialog-Bug6KV59.js",
 "./assets/RevisionsPanel-BiVAMv05.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-OkTAhQvW.js",
 "./assets/RoomPanel-csn_XeXM.js",
 "./assets/RoomPlan-B9mv7hW-.js",
 "./assets/RunSheets-BNnWa-ZD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-MMm7ZPRz.js",
 "./assets/SetUpCnc-DVmSWgpo.js",
 "./assets/ShapeCard-CjhbYClz.js",
 "./assets/ShapeMark-1fC3KaPl.js",
 "./assets/ShopDrawingsDialog-BTVTP3R2.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BqoFqMgx.js",
 "./assets/ShortcutSheet-C0c6jLur.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DJrgUYFQ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DnG67zpT.js",
 "./assets/TallDoorsDialog-C1nC_nLc.js",
 "./assets/WallEditor-Dzc18S2j.js",
 "./assets/WallElevation-DzsLiz2h.js",
 "./assets/WeekView-C1-eXQBU.js",
 "./assets/WhatYouMake-DJMiTIgU.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DE6qgEtO.js",
 "./assets/assistant-BfSfF-uU.js",
 "./assets/backupRun-CLm10aAh.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DGyB3Hpg.js",
 "./assets/bought-cabinets-CDQfEJCy.js",
 "./assets/brep-BEZsKVNE.js",
 "./assets/build-sheet-DaoHizgl.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BGDjxr1G.js",
 "./assets/change-order-CWD-NFYR.js",
 "./assets/changelog-BSzxIEcf.js",
 "./assets/cnc-C7bStzye.js",
 "./assets/commands-BDmywJiF.js",
 "./assets/commands-BFCpkWV2.js",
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
 "./assets/drawnStockNow-s8A_Hb-a.js",
 "./assets/engine-DrIzRxBq.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BJQYVcB6.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bjnnsoez.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CQPthnyC.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-Tg-e3HpV.js",
 "./assets/host-CjraSUcu.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-D62pc_Wp.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-DqJYy7ZA.js",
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
 "./assets/node.browser-BPvm5DLr.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CqmLyMLF.js",
 "./assets/outlinesOut-DFWgHiqF.js",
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
 "./assets/plugin-_3LJoGjC.js",
 "./assets/plugins-DbD-6ehk.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bptf48rm.js",
 "./assets/price-book-VIyNpgVy.js",
 "./assets/priceBookStore-BsEQ4Irp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DC9R9HyH.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-jJ6aDmOB.js",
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
 "./assets/sheets-vdEXUqIU.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-Btn8j183.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DmzZQ3ZS.js",
 "./assets/sketchExport-CpDJu1nL.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CpPzmKYa.js",
 "./assets/syncRun-CLMwhnRw.js",
 "./assets/syncStatus-COPdquzQ.js",
 "./assets/template-B4Z27rZ3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-B5s16lKl.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-oZCeJDpu.js",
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
