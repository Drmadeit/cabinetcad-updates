// CabinetCAD 0.6.56: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.56-5bbe7c3c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-Dr-4VOEi.js",
 "./assets/BallparkDialog-amQYFcQR.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CBSxeLlJ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DWpi51D9.js",
 "./assets/BuiltInDialog-BAbOIyky.js",
 "./assets/CabinetParts-BdDsHfwL.js",
 "./assets/CadImport-pAg9tGck.js",
 "./assets/CarveDialog-BsIGbC0p.js",
 "./assets/CheatSheet-CHnrARAz.js",
 "./assets/CncPanel-XG82mBB1.js",
 "./assets/CommandBox-Dtx3yPct.js",
 "./assets/CommunityPanel-8M-JwKvP.js",
 "./assets/CutListView-BRJXcOGP.js",
 "./assets/CutViewer-DLC4lvE0.js",
 "./assets/DrawingSet-D6vfiPXI.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DuUTxJxu.js",
 "./assets/FeatureMenu-B6_AZogk.js",
 "./assets/FitDialog-EsVmgB5D.js",
 "./assets/FixtureCard-IGMTtN99.js",
 "./assets/FridgePanelDialog-BTVn9ZqY.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-BkarKyTu.js",
 "./assets/HoodPage--aHDawwl.js",
 "./assets/InstallPacket-CTJalhSy.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Cqu0FbDt.js",
 "./assets/JobDetailsBox-DqfAu4ET.js",
 "./assets/LabelSheets-8KdvYt-k.js",
 "./assets/MachineSetup-BamLow7S.js",
 "./assets/MatchOverlay-DfTOPjVY.js",
 "./assets/MaterialSwap-pi_EYQjU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-aD4Vkq9W.js",
 "./assets/MoneyViews-BpgL7ELq.js",
 "./assets/NotComplete-OmW85kcY.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-CeQqMJf-.js",
 "./assets/PartPicture-k3FSVWzt.js",
 "./assets/PatternDialog-DybWbVLs.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Ka1GO0yg.js",
 "./assets/PurchasePanel-CDJr_kKa.js",
 "./assets/QuoteDialog-CPMUfW7_.js",
 "./assets/ReportDialog-CAEdm6uL.js",
 "./assets/RevisionsPanel-B1HNTSjA.js",
 "./assets/Room3D-Bc3G9ml2.js",
 "./assets/RoomPanel-CwhkHz1k.js",
 "./assets/RunSheets-BBYgWltl.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CTl6vkOt.js",
 "./assets/SetUpCnc-BPkJqbH9.js",
 "./assets/ShapeCard-CVvZKpnT.js",
 "./assets/ShapeMark-DcIZuWOP.js",
 "./assets/ShopDrawingsDialog-BPm301aS.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-vrEIdZly.js",
 "./assets/ShortcutSheet-koe9DdPQ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Ct-rW1r1.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-DwnwURtB.js",
 "./assets/TallDoorsDialog-nbJUZfCP.js",
 "./assets/WallEditor-Dth-qy1H.js",
 "./assets/WeekView-DKiStZa4.js",
 "./assets/WhatYouMake-BQdJbkYf.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-jFqJC7sz.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-BrfCRBsw.js",
 "./assets/build-sheet-CVWwvKMT.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DIkibUJg.js",
 "./assets/change-order-Dos9IX5W.js",
 "./assets/changelog-C7ad4Lra.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-CCqSFztv.js",
 "./assets/dist-js-DPWg1Y6_.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-Bda-z0RI.js",
 "./assets/index-CnQjy6V5.js",
 "./assets/index-D5fGgkXD.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B8ak-ViG.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-DA5ZyYep.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-BUBw0_pt.js",
 "./assets/node.browser-CGfFuoKj.js",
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
 "./assets/price-book-Ccd-s0IY.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-Bn41rBZn.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-fHual6D1.js",
 "./assets/shopViews-DHd5CQZW.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DKS_aqj1.js",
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
