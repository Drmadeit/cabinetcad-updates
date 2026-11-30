// CabinetCAD 0.6.53: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.53-a7001c4f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-C5MhI7pm.js",
 "./assets/BallparkDialog-D3XpYC6P.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BVQ0QFSd.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DKQF3Des.js",
 "./assets/BuiltInDialog-BKrjPGmk.js",
 "./assets/CabinetParts-Cr0Peopt.js",
 "./assets/CadImport-C2Kcuayk.js",
 "./assets/CarveDialog-C5AmYsdK.js",
 "./assets/CheatSheet-BDRvDbn5.js",
 "./assets/CncPanel-BAbxvPB4.js",
 "./assets/CommandBox-BT0-wsLU.js",
 "./assets/CommunityPanel-XuDYHh_4.js",
 "./assets/CutListView-DHXR07Xe.js",
 "./assets/CutViewer-D-mxlpKW.js",
 "./assets/DrawingSet-BO1NvYqx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BP67d6S2.js",
 "./assets/FeatureMenu-C1DTTbsY.js",
 "./assets/FitDialog-C1rLgUCE.js",
 "./assets/FixtureCard-Bw_28p4A.js",
 "./assets/FridgePanelDialog-yKt9cncG.js",
 "./assets/HardwarePicker-8Un2IoPL.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-BJHk8yxA.js",
 "./assets/InstallPacket-C4Mx2Muo.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-aqkurVKB.js",
 "./assets/JobDetailsBox-Ci9BfQjo.js",
 "./assets/LabelSheets-CwPVI49O.js",
 "./assets/MachineSetup-DKuCHsOK.js",
 "./assets/MatchOverlay-JK8cFmMM.js",
 "./assets/MaterialSwap-Ci_zUz0X.js",
 "./assets/MeasureRoom-DqL5iJbA.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-C641AASO.js",
 "./assets/NotComplete-Cagltmgn.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-CAzSZaRB.js",
 "./assets/PartPicture-DvmRYYHT.js",
 "./assets/PatternDialog-BmekDm7K.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BE03gD1_.js",
 "./assets/PurchasePanel-BtbXhiU1.js",
 "./assets/QuoteDialog-BHC8lzyG.js",
 "./assets/ReportDialog-Cbt5saFv.js",
 "./assets/RevisionsPanel-vXB7uhgW.js",
 "./assets/Room3D-DPt02VMj.js",
 "./assets/RoomPanel-BIx99SLK.js",
 "./assets/RunSheets-C4pbZy-y.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BS5EFObT.js",
 "./assets/SetUpCnc-BmYNYgrO.js",
 "./assets/ShapeCard-37uWP-V-.js",
 "./assets/ShapeMark-DXi5AYS1.js",
 "./assets/ShopDrawingsDialog-CAGELS5Z.js",
 "./assets/ShopFloor-DpZIW0g3.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BOe3wsT9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DoERpH22.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-C3R3ZWmV.js",
 "./assets/TallDoorsDialog-C10X7nLA.js",
 "./assets/WallEditor-C7iJQwXW.js",
 "./assets/WeekView-jjoVXT3S.js",
 "./assets/WhatYouMake-Bislzi1m.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-BCbvGh1x.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-CRrv5dWz.js",
 "./assets/build-sheet-CSRrIiCj.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-_55D5s7H.js",
 "./assets/change-order-CGO1DS2O.js",
 "./assets/changelog-D3ZQ-Hn9.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-C3RuImWi.js",
 "./assets/dist-js-DRy6yS4H.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-BmO_4srC.js",
 "./assets/index-DiSf6ZJA.js",
 "./assets/index-Mu4uzYJy.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CHeYNEyH.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-_YIcWqRZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DM9HErqG.js",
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
 "./assets/price-book-D-RMuthz.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-DwBLN82n.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DaiZqVtS.js",
 "./assets/shopViews-C_QAZTGJ.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-L219iw10.js",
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
