// CabinetCAD 0.7.323: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.323-4502840f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B5lPa8c8.js",
 "./assets/AccessoryPicker-BOGxfgnl.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-totWbM6M.js",
 "./assets/ArrangeTools-GddrhPyU.js",
 "./assets/AssistantPanel-Yot07abv.js",
 "./assets/BackupPlace-BUC-9jok.js",
 "./assets/BallparkDialog-CU2zOdBl.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CgdXSt99.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DsaOrYJq.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CXRQssyW.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D623WYzA.js",
 "./assets/CabinetDrawing-Nd5GUk_8.js",
 "./assets/CabinetParts-DEdu2yf0.js",
 "./assets/CadImport-DJ_7xSZW.js",
 "./assets/CarveDialog-B7AFx1QX.js",
 "./assets/CheatSheet-CcvDCpM4.js",
 "./assets/CncPanel-C40SGHuE.js",
 "./assets/CncQuoteDialog-OHjyJgCA.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-C9Vrie5h.js",
 "./assets/CommandBox-6gE6A4i2.js",
 "./assets/CommunityPanel-BSBCbiVA.js",
 "./assets/CutListView-uzBl7thY.js",
 "./assets/CutViewer-0cVY11Ti.js",
 "./assets/DrawerBoxPage-DZ4QBmpd.js",
 "./assets/DrawingSet-CBDimzGQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DSVs4r8J.js",
 "./assets/FeatureMenu-BT-XB1gW.js",
 "./assets/FitDialog-Ck6vI4UJ.js",
 "./assets/FixtureCard-DGVd-H-A.js",
 "./assets/FridgePanelDialog-CVK4VlzS.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DxwhaP1I.js",
 "./assets/HoodPage-DnfWDR0r.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BlqCXAd4.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Do53IWev.js",
 "./assets/IslandBack-KLwzi56o.js",
 "./assets/JobDetailsBox-DrJpsYKf.js",
 "./assets/LabelSheets-BF8zLdSA.js",
 "./assets/MachineSetup-DqWU9aTU.js",
 "./assets/MatchOverlay-BnOu8IEp.js",
 "./assets/MaterialSwap-CLRbSPz6.js",
 "./assets/MeasureRoom-C_tisdq1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-otnSiYCz.js",
 "./assets/MoneyViews-UxvPxZmf.js",
 "./assets/NotComplete-D_uD2vIO.js",
 "./assets/OrdersView-CEkZ7QA3.js",
 "./assets/PartPicture-aJghD5AI.js",
 "./assets/PatternDialog-v9yfFB4B.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BmbkkVnY.js",
 "./assets/PurchasePanel-DBQIz-j-.js",
 "./assets/QuoteDialog-_Xe0mRln.js",
 "./assets/ReportDialog-ct-ZmfC1.js",
 "./assets/RevisionsPanel-BEj8YoxE.js",
 "./assets/Room3D-BGA3yLUP.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DTe3bcqu.js",
 "./assets/RoomPlan-n2F-iooo.js",
 "./assets/RunSheets-B_btOmpq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DbEyxckR.js",
 "./assets/SetUpCnc-0NM-lnJw.js",
 "./assets/ShapeCard-CTcBAamC.js",
 "./assets/ShapeMark-Bk9D8Tzx.js",
 "./assets/ShopDrawingsDialog-B1jks9fa.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Dy2gD8NC.js",
 "./assets/ShortcutSheet-Yf3UDN4h.js",
 "./assets/SignOffDialog-0aEvDTuu.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C66dbP9P.js",
 "./assets/TallDoorsDialog-K1DRwItB.js",
 "./assets/WallEditor-emKPFl_8.js",
 "./assets/WallElevation-DEu0Qw5g.js",
 "./assets/WeekView-D4wazu2J.js",
 "./assets/WhatYouMake-fNYo1CO0.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CJP65etK.js",
 "./assets/assistant-CVVzDQbA.js",
 "./assets/backupRun-DB80yiKJ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Dz5oYUj4.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-C1vJZZGf.js",
 "./assets/change-order-t16oLDVN.js",
 "./assets/changelog-qGTZoYqJ.js",
 "./assets/cnc-BDvEk2_y.js",
 "./assets/commands-CBCDSc25.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CGvhR4PR.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CxVKnJ3E.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-SttwJCHb.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BOcEyBis.js",
 "./assets/host-9F5ltEC4.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-DUJ1Nb1U.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-BpFRFCrA.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CifW8mTJ.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-BREn0R55.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugin-DRH4V_Nd.js",
 "./assets/plugins-BKf89gGo.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CbtvLpeC.js",
 "./assets/price-book-jPrDoLkP.js",
 "./assets/priceBookStore-BDUg2JW6.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DvQQNbJX.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CFYW8cVh.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-Dn1DImvi.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-OcVslXoZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-FhBCkVDe.js",
 "./assets/syncRun-D_WEbPDF.js",
 "./assets/syncStatus-0i3RyqYa.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BIA8kKdO.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Be44i8iY.js",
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
