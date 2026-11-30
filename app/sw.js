// CabinetCAD 0.6.51: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.51-a9dbc012";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BRT_svdG.js",
 "./assets/BallparkDialog-CMAXtyEL.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C0pII908.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BfqSeJ0j.js",
 "./assets/BuiltInDialog-Cv0L4aVk.js",
 "./assets/CabinetParts-ByXPZE3D.js",
 "./assets/CadImport-DLrdWhKC.js",
 "./assets/CarveDialog-Caj1YuF6.js",
 "./assets/CheatSheet-B0m7nrGR.js",
 "./assets/CncPanel-CG_ajcDN.js",
 "./assets/CommandBox-25WZ9ge6.js",
 "./assets/CommunityPanel-BDFlocMf.js",
 "./assets/CutListView-Cy8RVYNA.js",
 "./assets/CutViewer-BCtTkKnl.js",
 "./assets/DrawingSet-C1J8WNLa.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-V2s8w0kl.js",
 "./assets/FeatureMenu-BfOUS1Lx.js",
 "./assets/FitDialog-BK6QWXP3.js",
 "./assets/FixtureCard-CNNkzouy.js",
 "./assets/FridgePanelDialog-Bu5PNPaO.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-CoGdliym.js",
 "./assets/HoodPage-C-MCQW5m.js",
 "./assets/InstallPacket-CGhz0NXo.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-1CJT4BcC.js",
 "./assets/JobDetailsBox-Cxw3t2hQ.js",
 "./assets/LabelSheets-Bzya6ZQ7.js",
 "./assets/MachineSetup-BCSWLfjj.js",
 "./assets/MatchOverlay-Cx9RIiXR.js",
 "./assets/MaterialSwap-kO3xEkxN.js",
 "./assets/MeasureRoom-Dvc7k_7M.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-LXG8fp9F.js",
 "./assets/NotComplete-HlbrcLdG.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BYL77OVY.js",
 "./assets/PartPicture-ChR1fKxB.js",
 "./assets/PatternDialog-DlEGo3YR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BkeEUCmq.js",
 "./assets/PurchasePanel-D9IKqSGS.js",
 "./assets/QuoteDialog-DBjKOYbV.js",
 "./assets/ReportDialog-BEWji5z1.js",
 "./assets/RevisionsPanel-DTwgtkVw.js",
 "./assets/Room3D-C8Vd6QdL.js",
 "./assets/RoomPanel-BSWJCKW3.js",
 "./assets/RunSheets-BOve0DTK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bwe4EoQQ.js",
 "./assets/SetUpCnc-BRR6Na_S.js",
 "./assets/ShapeCard-C8mgL6Xc.js",
 "./assets/ShapeMark-CN3OITS5.js",
 "./assets/ShopDrawingsDialog-QCvCj0Xe.js",
 "./assets/ShopFloor-CpDN82I1.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DU8QAO4A.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CDJQMsP7.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-Bze7Zguc.js",
 "./assets/TallDoorsDialog-mYFDJ9ui.js",
 "./assets/WallEditor-DJtoNq89.js",
 "./assets/WeekView-B-qscgtO.js",
 "./assets/WhatYouMake-CLUSo2VK.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-B_p7nv51.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-Dma4F6BS.js",
 "./assets/build-sheet-B0sHkzRy.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-lQTmumZj.js",
 "./assets/change-order-95OIS2DA.js",
 "./assets/changelog-B-pPe-6h.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-D33W4gj0.js",
 "./assets/dist-js-DvKw6cXG.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-DUK-g2Ny.js",
 "./assets/index-DVvsI48h.js",
 "./assets/index-Dw8Vn2-w.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BiW9zl2P.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-D9TP1dWk.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DD0zLNNd.js",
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
 "./assets/price-book-Cz7uusYO.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-DZ5zS1wf.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BZ2Khxax.js",
 "./assets/shopViews-NaMbWYBl.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B2JNFAaS.js",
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
