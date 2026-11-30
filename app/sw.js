// CabinetCAD 0.6.50: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.50-2f59b639";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BSGeVj4J.js",
 "./assets/BallparkDialog-1fqGpxI9.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Brtw78qj.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BaIXfWoU.js",
 "./assets/BuiltInDialog-DfvPldys.js",
 "./assets/CabinetParts-DMdV8Pr9.js",
 "./assets/CadImport-NtdTVkJt.js",
 "./assets/CarveDialog-BRl7iBbA.js",
 "./assets/CheatSheet-CMK7rS_Q.js",
 "./assets/CncPanel-rDjj7wqp.js",
 "./assets/CommandBox-B_lV5KAc.js",
 "./assets/CommunityPanel-xHNvrOzi.js",
 "./assets/CutListView-B_4EsuW3.js",
 "./assets/CutViewer-G2Tw6ZXM.js",
 "./assets/DrawingSet-XtMi91f9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BuoLCxbC.js",
 "./assets/FeatureMenu-BFZiFYQ1.js",
 "./assets/FitDialog-CHQc-TpE.js",
 "./assets/FixtureCard-BlsHJFnZ.js",
 "./assets/FridgePanelDialog-BYK1qGRR.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-CIIsKYep.js",
 "./assets/HoodPage-BLVXSlll.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cv394z_Z.js",
 "./assets/InteriorEditor-Dbg7EF2H.js",
 "./assets/JobDetailsBox-BXmQrHhV.js",
 "./assets/LabelSheets-Bdc60mB6.js",
 "./assets/MachineSetup-DAmYWuqc.js",
 "./assets/MatchOverlay-DH17sG7e.js",
 "./assets/MaterialSwap-4Nr1AO2x.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-u8vJ8VWZ.js",
 "./assets/MoneyViews-C3xJHjcA.js",
 "./assets/NotComplete-VkC5WUIj.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BXRpB4qn.js",
 "./assets/PartPicture-CHCPGNcl.js",
 "./assets/PatternDialog-DBpAoFBS.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CtdrKmqF.js",
 "./assets/PurchasePanel-Cmhz88fV.js",
 "./assets/QuoteDialog-GZOsgf0l.js",
 "./assets/ReportDialog-DR72dfw_.js",
 "./assets/RevisionsPanel-Cc3OmGuG.js",
 "./assets/Room3D-Dj_bCp2J.js",
 "./assets/RoomPanel-DUB8v2pZ.js",
 "./assets/RunSheets-C5JTMVud.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CgGr7huk.js",
 "./assets/SetUpCnc-2gGN15Kj.js",
 "./assets/ShapeCard-DWVbp-vX.js",
 "./assets/ShapeMark-BbP_z0yd.js",
 "./assets/ShopDrawingsDialog-B0pGJYtm.js",
 "./assets/ShopFloor-Cj37sxOF.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DVFuS94C.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CwpYByeV.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-DJTwZ6LN.js",
 "./assets/TallDoorsDialog-_P2I9G2g.js",
 "./assets/WallEditor-DmEtYzZY.js",
 "./assets/WeekView-CKyBidgf.js",
 "./assets/WhatYouMake-rkHWdJOF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-Ca1Yws53.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-EP2pRF5i.js",
 "./assets/build-sheet-p7vNM2PI.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BNlD9XqC.js",
 "./assets/change-order-BjnDYN7y.js",
 "./assets/changelog-CC8xX3GD.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-DiZTgUTU.js",
 "./assets/dist-js-n2TORhsH.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-BjICnX_a.js",
 "./assets/index-BVYXJwqL.js",
 "./assets/index-Dw8Vn2-w.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B0sFOkwy.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-ESVzVuP7.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-vCyjZBQz.js",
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
 "./assets/price-book-CvKLp8CU.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-Dv4WV8L2.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DYf72yuS.js",
 "./assets/shopViews-BpMmwCd0.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DRbIiO7U.js",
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
