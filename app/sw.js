// CabinetCAD 0.6.55: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.55-e2082f42";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-Bq8kQRMY.js",
 "./assets/BallparkDialog-Bno1f8n9.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dcsy3koD.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-MvcYPxFD.js",
 "./assets/BuiltInDialog-woS8L2sv.js",
 "./assets/CabinetParts-f8dnVfwe.js",
 "./assets/CadImport-BbNnrp5A.js",
 "./assets/CarveDialog-B8ZKCSH9.js",
 "./assets/CheatSheet-DWhTK003.js",
 "./assets/CncPanel-Ez2JA-TE.js",
 "./assets/CommandBox-Co9hHJY7.js",
 "./assets/CommunityPanel-Bzo55wrk.js",
 "./assets/CutListView-CcOCRDhz.js",
 "./assets/CutViewer-DALOAmD1.js",
 "./assets/DrawingSet-DM6RgcGH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B0bBaBSX.js",
 "./assets/FeatureMenu-XrIhn6ZG.js",
 "./assets/FitDialog-DngrhwFG.js",
 "./assets/FixtureCard-DiZSoLWN.js",
 "./assets/FridgePanelDialog-WXSh1X6j.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-D80SU2Fj.js",
 "./assets/HoodPage-D9baMQfi.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-aJ3eMTBC.js",
 "./assets/InteriorEditor-BBpHD87i.js",
 "./assets/JobDetailsBox-B_QknAjJ.js",
 "./assets/LabelSheets-CVVlXYBT.js",
 "./assets/MachineSetup-EYAsaBa0.js",
 "./assets/MatchOverlay-CR-gWHWN.js",
 "./assets/MaterialSwap-DQ3ETf_I.js",
 "./assets/MeasureRoom-Cnig-7gF.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-B0fsyisB.js",
 "./assets/NotComplete-rqSEj_hT.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-CH55PBcs.js",
 "./assets/PartPicture-BEBJASrW.js",
 "./assets/PatternDialog-fdge9RpT.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BVYQfl1l.js",
 "./assets/PurchasePanel-DROZTz09.js",
 "./assets/QuoteDialog-B9KsAldZ.js",
 "./assets/ReportDialog-uR2KQ5Wj.js",
 "./assets/RevisionsPanel-Dap4cEUz.js",
 "./assets/Room3D-BFhC-D67.js",
 "./assets/RoomPanel-mUMF0-3I.js",
 "./assets/RunSheets-BYAr6y0_.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DEu_nAkX.js",
 "./assets/SetUpCnc-DYQypimm.js",
 "./assets/ShapeCard-Dx7HDrsU.js",
 "./assets/ShapeMark-B71jJYRT.js",
 "./assets/ShopDrawingsDialog-3L9SfRCS.js",
 "./assets/ShopFloor-DIbpqyeU.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Co5A8LX_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Omb2ncAQ.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-BLikaD5t.js",
 "./assets/TallDoorsDialog-BVU8PmJY.js",
 "./assets/WallEditor--7aezsDW.js",
 "./assets/WeekView-ENdat60c.js",
 "./assets/WhatYouMake-AWZMkhst.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-CBSS_oMA.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-DcMsngC9.js",
 "./assets/build-sheet-CmQtTfjV.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Hjd_qs4B.js",
 "./assets/change-order-xDJChncB.js",
 "./assets/changelog-DOAgfKzp.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js--RpN6oqc.js",
 "./assets/dist-js-BBK88BJ5.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-DDnF4DHp.js",
 "./assets/index-BrhoeqCv.css",
 "./assets/index-XGp_s7x8.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C1nRcCUq.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-DdpcWF8L.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-oybjVbgj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-CBP0z0sg.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B0p8KfTi.js",
 "./assets/price-book-DcGJWh8O.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-CrMc-UVr.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CwrYWhja.js",
 "./assets/shopViews-DLMYKhQr.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-HXITFJY-.js",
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
