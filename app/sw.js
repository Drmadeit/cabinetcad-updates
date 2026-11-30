// CabinetCAD 0.6.49: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.49-6538448b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-CXvZfNPF.js",
 "./assets/BallparkDialog-ooIyH6QY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ToEN3pwr.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ChBvlO3W.js",
 "./assets/BuiltInDialog-ECbRagxv.js",
 "./assets/CabinetParts-C_j6pHX0.js",
 "./assets/CadImport-Dnhqu7xm.js",
 "./assets/CarveDialog-CG9IV74y.js",
 "./assets/CheatSheet-DuZshKmU.js",
 "./assets/CncPanel-Bn599BwE.js",
 "./assets/CommandBox-BZSmuO2G.js",
 "./assets/CommunityPanel-Bvuxp-_X.js",
 "./assets/CutListView-CG1taOlV.js",
 "./assets/CutViewer-CItvH1f7.js",
 "./assets/DrawingSet-CKxDiy79.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Cme4GHcp.js",
 "./assets/FeatureMenu-DXKiqxeW.js",
 "./assets/FitDialog-CJVfWRMF.js",
 "./assets/FixtureCard-CaXSpG3p.js",
 "./assets/FridgePanelDialog-D3aiZxU5.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-I28mIR8A.js",
 "./assets/HoodPage-C-xza4wz.js",
 "./assets/InstallPacket-41HlrseX.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C11JT-gO.js",
 "./assets/JobDetailsBox-B5KLfH5g.js",
 "./assets/LabelSheets-o0ysM1rk.js",
 "./assets/MachineSetup-DN806BA_.js",
 "./assets/MatchOverlay-BjuQMNEJ.js",
 "./assets/MaterialSwap-DEwsAiUP.js",
 "./assets/MeasureRoom-DqPCHi7S.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CDv_NJZg.js",
 "./assets/NotComplete-CD38f25P.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-PIGNGKss.js",
 "./assets/PartPicture-DzfUYNRu.js",
 "./assets/PatternDialog-CC8ghSjh.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BRRwA8K8.js",
 "./assets/PurchasePanel-B4ZuJKDX.js",
 "./assets/QuoteDialog-CwQJzIHO.js",
 "./assets/ReportDialog-BR3BOqgj.js",
 "./assets/RevisionsPanel-5JlQwflK.js",
 "./assets/Room3D-Baq3BNGv.js",
 "./assets/RoomPanel-CtW4MO2_.js",
 "./assets/RunSheets-BRNHcWM1.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CUQlh16D.js",
 "./assets/SetUpCnc-uSrORtai.js",
 "./assets/ShapeCard-BzWLpiHv.js",
 "./assets/ShapeMark-D7F9f4tR.js",
 "./assets/ShopDrawingsDialog-C76wc8fc.js",
 "./assets/ShopFloor-DYbN_mWL.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-D-9eTJMv.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DdGmB1gP.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-fF6hpf3w.js",
 "./assets/TallDoorsDialog-cKN33Z6y.js",
 "./assets/WallEditor-DOx507cJ.js",
 "./assets/WeekView-DnUxl47A.js",
 "./assets/WhatYouMake-CMt7U3xt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-CyL-W6nY.js",
 "./assets/bad-spots-BuB_yVrp.js",
 "./assets/brep-CiSeJOpZ.js",
 "./assets/build-sheet-CAQviYQI.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-pdjyDly9.js",
 "./assets/change-order-O8_EhrOh.js",
 "./assets/changelog-DwmY1zXN.js",
 "./assets/commands-BaE0pfW1.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-aJHAkqs5.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-C-l50ZQ5.js",
 "./assets/dist-js-qkVwFy2e.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/hoodParts-WONmNI5q.js",
 "./assets/index-C60ru_YB.css",
 "./assets/index-DN1usYnM.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Bda1iYsx.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-D-5OCykS.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-BReEcgJd.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-DVHci1Jv.js",
 "./assets/pattern-nlpd3Bgl.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/priceBookStore-kj5lXTB7.js",
 "./assets/quote-BOX8IdvO.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BaMwNVtx.js",
 "./assets/shopViews-B3_o3LWb.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-npWfmKQj.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/useQuotePages-XF-w075M.js",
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
