'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "18f0b1d0873df9728a4c51dd09feca86",
"assets/AssetManifest.bin.json": "395e0fafa5dd4a4162106941224d79cb",
"assets/AssetManifest.json": "b609508f6540b7a4a1ea81e6ea889f99",
"assets/assets/service_images/1%2520House%2520Cleaning/1%2520Home%2520Cleaning.jpg": "7603aa04c5f33fbd19033e25511c04cb",
"assets/assets/service_images/1%2520House%2520Cleaning/2%2520Kitchen%2520Cleaning.jpg": "5e8bf6416d6118883c800a44294287db",
"assets/assets/service_images/1%2520House%2520Cleaning/3%2520Bathroom%2520CLeaning.jpg": "5c683773a979117cff3adacdc8cbae23",
"assets/assets/service_images/2%2520Electrician/1%2520electrician%2520repairing%2520electrical%2520wiring.jpg": "d2cb8ab657ee91d24a41630a4cb057c9",
"assets/assets/service_images/2%2520Electrician/2%2520electrician%2520installing%2520ceiling%2520light.jpg": "a18e0b643c6a17370cb10ce1f86dc4da",
"assets/assets/service_images/2%2520Electrician/3%2520professional%2520electrician%2520tools%2520electrical%2520repair.webp": "fef91e6fbeac227f70444aecf200bddc",
"assets/assets/service_images/3%2520Plumber/1%2520professional%2520plumber%2520repairing%2520water%2520pipe.jpg": "de5dfe4d5e2075ef363f0ff82c4b9c91",
"assets/assets/service_images/3%2520Plumber/2%2520plumber%2520repairing%2520bathroom%2520sink.jpg": "ba7a6a9b4db34d2a0f0c810b34d94e9a",
"assets/assets/service_images/3%2520Plumber/3%2520professional%2520plumber%2520home%2520repair%2520tools.jpg": "cc40da0331040a15b6c6711b7b871b8b",
"assets/assets/service_images/4%2520AC%2520techinican/1%2520professional%2520AC%2520technician%2520pumping%2520gas%2520in%2520AC.webp": "be79f9e25e9dea3c169db5da0e2580fc",
"assets/assets/service_images/4%2520AC%2520techinican/2%2520technician%2520cleaning%2520air%2520conditioner%2520indoor%2520unit.webp": "2a65f831d2b7085425129fc5db1f6d24",
"assets/assets/service_images/4%2520AC%2520techinican/3%2520technician%2520cleaning%2520air%2520conditioner%2520indoor%2520unit.jpg": "c7cdb6f74e987d06c2d71f36d0caf385",
"assets/assets/service_images/5%2520Computer%2520Repair/1%2520professional%2520laptop%2520technician%2520repairing%2520laptop.jpg": "81f85afeee6138c7ee2be29a677cd5df",
"assets/assets/service_images/5%2520Computer%2520Repair/2%2520computer%2520technician%2520working%2520on%2520desktop%2520PC.jpg": "186db543446be04fd62ffb9901c30d5e",
"assets/assets/service_images/5%2520Computer%2520Repair/3%2520technician%2520installing%2520network%2520at%2520home.jpg": "ff116b29c96952df532261bd8876010d",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "6d7f7646cb2f8951299940d216203c53",
"assets/NOTICES": "c2aec985d5f2a772be8878d2c89d7078",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "12573264e9d92377e97615739d5feb66",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "57d87c8abd24b09f362982420d71d48a",
"icons/Icon-192.png": "9258b11fa382950348ad55ae2cb10de3",
"icons/Icon-512.png": "05459785d38888fd4b3df27467cb1c84",
"icons/Icon-maskable-192.png": "9258b11fa382950348ad55ae2cb10de3",
"icons/Icon-maskable-512.png": "05459785d38888fd4b3df27467cb1c84",
"index.html": "52e0731a6b1b4e002dab4ff16940593c",
"/": "52e0731a6b1b4e002dab4ff16940593c",
"main.dart.js": "7a2e94f0f8279254441e6ef24d339a11",
"manifest.json": "eb4afc9d153bc3de85606bc43f110023",
"version.json": "b01664d9d4bcae5a7390598422287e29"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
