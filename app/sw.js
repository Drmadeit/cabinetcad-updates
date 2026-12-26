// CabinetCAD 0.7.395: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.395-6b5965c5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-vJiYT9gz.js",
 "./assets/AccessoryPicker-Cj5SUbuL.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B88VmEXb.js",
 "./assets/ArrangeTools-bB0b7C2p.js",
 "./assets/AssistantPanel-DCR49IqG.js",
 "./assets/BackupPlace-DpGqEJ3M.js",
 "./assets/BallparkDialog-CTLC8uFq.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BX6GAB6z.js",
 "./assets/BuildSheets-DIr_Jcdq.js",
 "./assets/BuildSheets-yd6gAnvu.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CSWnGO5B.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BrBsxjFh.js",
 "./assets/CabinetDrawing-B-O9P52j.js",
 "./assets/CabinetParts-DmJVCGCk.js",
 "./assets/CadImport-C8gOCoHc.js",
 "./assets/CarveDialog-Bdv6YGsQ.js",
 "./assets/CheatSheet-CJo5Fh-e.js",
 "./assets/CncPanel-CS8yKtZJ.js",
 "./assets/CncQuoteDialog-Cuk0S-8j.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-ByofmIct.js",
 "./assets/CommandBox-BxhpPOrG.js",
 "./assets/CommunityPanel-C77iOoRi.js",
 "./assets/CutListView-Ds1gYbnS.js",
 "./assets/CutViewer-CZMsvoxo.js",
 "./assets/DrawerBoxPage-BdegTnc4.js",
 "./assets/DrawingSet-Cb4bNYUd.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-NXFrksaP.js",
 "./assets/FeatureMenu-Dz36VaT1.js",
 "./assets/FitDialog-CNgYj8hA.js",
 "./assets/FixtureCard-B4gmJvu9.js",
 "./assets/FridgePanelDialog-B_DbSf6T.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CxFxH7dh.js",
 "./assets/HoodPage-CvRNVYtM.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-BzD9aiex.js",
 "./assets/InstallPacket-D-dcvmcH.css",
 "./assets/InteriorEditor-Cq--r2n-.js",
 "./assets/IslandBack-uAM10cSZ.js",
 "./assets/JobDetailsBox-C0S48YbV.js",
 "./assets/LabelSheets-CMfjnA-Z.js",
 "./assets/MachineSetup-CPUSaRgu.js",
 "./assets/MatchOverlay-DQvkPJso.js",
 "./assets/MaterialSwap-BM974ANB.js",
 "./assets/MeasureRoom-DF24e04U.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CklrrRKu.js",
 "./assets/MoneyViews-pGDdWewN.js",
 "./assets/NotComplete-37zeD8rh.js",
 "./assets/OrdersView-DEy529qo.js",
 "./assets/PartPicture-B8KiQ7mG.js",
 "./assets/PatternDialog-DT1BGZqJ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CPQPoQil.js",
 "./assets/PurchasePanel-Cm4EtNGT.js",
 "./assets/QuoteDialog-YqsrhaJT.js",
 "./assets/ReportDialog-BsPUXktC.js",
 "./assets/RevisionsPanel-sIB6fY6I.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CvLGjEIG.js",
 "./assets/RoomPanel-Bwlam_r0.js",
 "./assets/RoomPlan-CX2ZmL8P.js",
 "./assets/RunSheets-KlrxsISq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-h12X0OFy.js",
 "./assets/SetUpCnc-CjJ_pqbG.js",
 "./assets/ShapeCard-DQnf_NSl.js",
 "./assets/ShapeMark-BDyEqoA5.js",
 "./assets/ShopDrawingsDialog-1H39RL_5.js",
 "./assets/ShopFloor-7jObI9Ly.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-B-ahcwEl.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CbTO3H9h.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DyncSYeg.js",
 "./assets/TallDoorsDialog-CQvzbHgH.js",
 "./assets/WallEditor-CGaHkiCa.js",
 "./assets/WallElevation-CKqhRD4E.js",
 "./assets/WeekView-CtS13uCA.js",
 "./assets/WhatYouMake-DpcxShrl.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CMtg2b0T.js",
 "./assets/assistant-BPd8tdvb.js",
 "./assets/backupRun-BSXLLCMQ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BHQGkhuE.js",
 "./assets/bought-cabinets-C3WN1mm7.js",
 "./assets/brep-C2rZTwQw.js",
 "./assets/build-sheet-BkRW6EiW.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CGFLDlcU.js",
 "./assets/change-order-CL_5_F9G.js",
 "./assets/changelog-DaeVNPsX.js",
 "./assets/cnc-BQt6gMyw.js",
 "./assets/commands-CszOG7QZ.js",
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
 "./assets/drawnStockNow-CdECsOO_.js",
 "./assets/engine-XxFcrsOz.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-xT3HURrr.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Cr_n8EJU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CNwjlajy.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-DU6jPO9Z.js",
 "./assets/host-VMSZk7Ra.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Dqamlbbr.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-BA0nNqkV.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BNHMbmSr.js",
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
 "./assets/node.browser-DyZml2z6.js",
 "./assets/on-cnc-BIxIuapW.js",
 "./assets/outlinesOut-fLV92Ksi.js",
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
 "./assets/plugin-CKn_SFLj.js",
 "./assets/plugins-CQxLOrpX.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DzTY-qF9.js",
 "./assets/price-book-CbuZ-T1Q.js",
 "./assets/priceBookStore-i398NqSn.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Bd4_HkZl.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-clhSANP7.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BLKpk9UR.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-j24MehzY.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-BF7Sj7hR.js",
 "./assets/sheets-BHreKWl8.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-OB99h118.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DW-b1yOE.js",
 "./assets/sketchExport-BprIxojV.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-5SBLES2d.js",
 "./assets/syncRun-CTtORCYY.js",
 "./assets/syncStatus-CV7X4zCI.js",
 "./assets/template-rIeXMJfQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-7dn4CQYa.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BAornMr7.js",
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
