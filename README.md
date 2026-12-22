# Сансар 3D · Space 3D

Сансар 3D загвараар Нарны аймгийн гаригуудаас эхлээд Сүүн зам, түүний төвийн хар нүх, ажиглагдах орчлон хүртэл аялж болно. Монгол, англи хэлээр үзэх боломжтой.

**Ажиллуулах** — Хавтсыг бүхэлд нь татаж, задалсны дараа `index.html`-ийг WebGL 2 дэмждэг хөтөч дээр нээнэ. Интернэт холболт, сервер, нэмэлт сан шаардахгүй.

- Гариг сонгоод хулганы дугуйгаар ойртоход гадарга эсвэл үүлэн давхаргад хүрнэ. Гадарга дээрээс хойш гүйлгэж дээд хязгаарт хүрээд, дахин хойш гүйлгэвэл тухайн гаригийг сансраас харна.
- Дэлхий дээр 360° панорам нээгдэнэ. Ангарагийн 3D орчин болон бодит зураг хооронд шилжиж болно.
- Наран дээр «Бодит бичлэг · NASA» товчийг дарж, Нарны титэм дэх плазмын хөдөлгөөнийг үзнэ. Бичлэгийг хаахад 3D орчинд буцна.
- Чирж эргэн тойрноо харна. WASD болон сумтай товчоор хөдөлж, Esc дарж сансарт буцна.
- EN болон MN товчоор хэлээ сольж, тусламжийн цэснээс дүрслэлийн тайлбар, эх сурвалжийг үзнэ.

## Run offline

Download and extract the entire repository. Open `index.html` in a browser with WebGL 2 enabled. All scripts, fonts, images, video and catalogs load locally. To create a portable single HTML file with Node.js, run `node offline.mjs`. The result is `dist/Sansar-3D.html`.

The editable viewer code is in `app.js`, with sections for orbital calculations, terrain, weather, interstellar scales, language and controls. The layout is in `index.html` and `viewer.css`. The five data scripts contain compressed maps, solar images and catalogs. Keep coronal-rain.mp4 alongside index.html when using the multi-file version.

## Data and credits

The terrain, atmospheres, weather, black hole, unobserved areas of Pluto and large-scale cosmic web include simulations. Object positions and distances are approximate. See the in-app help for detailed credits.

- The Sun's simulated photosphere samples two [Inouye Solar Telescope frames](https://nso.edu/press-release/new-images-released-by-nsfs-inouye-solar-telescope/) from 8 and 11 July 2022. Image credit NSF/AURA/NSO, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Image processing by Friedrich Wöger and Catherine Fischer (NSO). Science credit Serena Criscuoli (NSO) and Rolf Schlichenmaier at Leibniz-Institut für Sonnenphysik (KIS). The images were converted to WebP. The simulation combines regions of both images, with illustrative colors, motion and scale.
- The solar video is a silent 31-second excerpt from [SDO Video Toolkit](https://science.nasa.gov/svs/sdo-video-toolkit/), NASA/SDO, NASA Goddard Scientific Visualization Studio, Tom Bridgman. The clip shows coronal rain on 19 July 2012 in extreme ultraviolet light at 30.4 nm. It is loaded on demand in the web version and embedded in the offline file.
- [Solar System Scope](https://www.solarsystemscope.com/textures/) / INOVE, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Planet and sky maps were resized and compressed, with color and lighting adjustments.
- [Pluto](https://science.nasa.gov/photojournal/pluto-color-map/) by NASA/JHUAPL/SwRI. [Mars panorama](https://science.nasa.gov/photojournal/mastcam-zs-first-360-degree-panorama/) by NASA/JPL-Caltech/MSSS/ASU. [Milky Way](https://science.nasa.gov/photojournal/our-milky-way-gets-a-makeover-artist-concept/) by NASA/JPL-Caltech/R. Hurt.
- Earth panorama — [Crestasee panosphere 20210614](https://commons.wikimedia.org/wiki/File:Crestasee_panosphere_20210614.jpg) by Daniel Kraft. The original photograph and the resized 8192 × 4096 WebP panorama are licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- Terrain textures from [Poly Haven](https://polyhaven.com/), CC0.
- [HYG 4.1](https://github.com/astronexus/HYG-Database) by David Nash. Nearby stars within 80 parsecs were selected and their coordinates transformed. The source and adapted star data are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- [Nearby galaxies](https://heasarc.gsfc.nasa.gov/W3Browse/all/neargalcat.html), Karachentsev et al. (2013). [2MRS](https://heasarc.gsfc.nasa.gov/W3Browse/all/twomassrsc.html), Huchra et al. (2012), NASA HEASARC. [WMAP nine-year ILC](https://lambda.gsfc.nasa.gov/product/wmap/dr5/ilc_map_info.html), NASA LAMBDA.
- [Sagittarius A* image](https://www.eso.org/public/images/eso2208-eht-mwa/) by EHT Collaboration / ESO, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Three.js and Manrope license text is included in [LICENSES.txt](LICENSES.txt).

