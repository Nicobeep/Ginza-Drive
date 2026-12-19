Ginza Drive 6.0.2 · Nicobeep (Nicole Cheng)
https://github.com/Nicobeep/Ginza-Drive

All original source notices follow. The five Otomusu tracks are subject to their music usage terms, not an open-source software license.

The storefront designs are approximations. Itoya references the shop listing and https://www.ginza.jp/en/landmark/18189. Mikimoto Ginza 2 references https://trulytokyo.com/mikimoto/ and Louis Vuitton references the Kuraray Ginza Namiki project description. No Google imagery is bundled. The additional Japanese reactions use the same Mei voice credits below.

Japanese speech is synthesized and pitch-adjusted with Open JTalk and HTS Voice Mei, released by MMDAgent Project Team, © 2009–2013 Nagoya Institute of Technology, Department of Computer Science. Creative Commons Attribution 3.0 https://creativecommons.org/licenses/by/3.0/. The prior English audio bank has been replaced.

Rail geometry and adjusted entrance coordinates are derived from the project’s Ginza extract © OpenStreetMap contributors, ODbL 1.0 https://www.openstreetmap.org/copyright. The coordinates are embedded in src/modules/streetscape.js. The station and parking models are original approximations for this game.

In 3.7 the embedded fallback speech clips were synthesized with meSpeak.js based on eSpeak. No synthesizer code is bundled. The game also supports local browser speech synthesis.

# Licenses and source attribution

- Original source: `Ginza-Drive-V3.2.html` supplied by user. This package does not assert ownership or a license for its original game code, third-party media or geographic extracts.
- Bundled Three.js includes an MIT license header: `Copyright 2010-2023 Three.js Authors` from the original file. Full license: https://github.com/mrdoob/three.js/blob/dev/LICENSE . Respect copyright and notice requirements.
- The original game contains geographic data consistent with the Ginza area; verify the precise provenance of the embedded data before redistribution. If derived from OpenStreetMap, apply ODbL attribution and relevant share-alike obligations: https://www.openstreetmap.org/copyright .
- Project PLATEAU (not newly embedded in this release) has open datasets with dataset-specific license rules: https://www.mlit.go.jp/plateau/faq/ .
- Rapier and three-mesh-bvh (evaluated, not added): https://rapier.rs/docs/ and https://github.com/gkjohnson/three-mesh-bvh .

- Source-file credits inspection confirmed the embedded game's own attribution to OpenStreetMap/BBBike and MIT Three.js. Keep the UI credits intact. PLATEAU data were evaluated but not incorporated.

## Existing in-game map contract

The supplied game explicitly credits © OpenStreetMap contributors, ODbL, the BBBike Tokyo OSM extract, and identifies its transformed `district`/`lanes` databases as ODbL-derived. These source credits are retained in the visible in-game credits and map. Keep all attribution and share-alike obligations when distributing derivative map data.

Additional exterior geometry added in this revision was generated procedurally for the game; it does not embed downloaded PLATEAU geometry. Project PLATEAU Chuo City 2025 imagery/data was evaluated as a future source; for actual import verify its site-policy requirements: https://www.geospatial.jp/ckan/dataset/plateau-13102-chuo-ku-2025. OpenStreetMap credits and ODbL coverage for retained district source remain unchanged.

## 3.4 additions

The supplied Enhanced package provided the base for this release. The game includes the Three.js MIT notice and the geographic attribution in its Credits dialog. The synthesized effects, simulated interiors, articulated characters, procedural road finishes and mirror models in this revision use the bundled engine. No new third-party music or character models were added.

The speed matches and turn rules use an additional local OpenStreetMap XML extract covering 139.758–139.776 E and 35.664–35.680 N. © OpenStreetMap contributors, ODbL 1.0. See https://www.openstreetmap.org/copyright and https://opendatacommons.org/licenses/odbl/1-0/. The derived data are embedded as roadRules in routing.js and supplied separately as tests/rules.json. The source IDs for the three prohibitions are relations 15666401, 15666402 and 15666403. tools/derive_rules.py can process a compatible Ginza OSM XML extract. The matching procedure uses proximity and orientation in the local map frame. The matches are estimates. Do not use these data for road navigation.

The interiors, store schedules and staff do not represent actual store layouts, employees or operating hours. PLATEAU meshes, third-party vehicle packs and external physics libraries are absent. The kit does not grant rights beyond those of the contributors and underlying licenses.

## 3.5 building exteriors

The original façade artwork, procedural textures and details were designed for the game. A visual reference was [Google Maps Street View near Ginza 1-chōme](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=35.6724989,139.7710033&heading=135&pitch=22). No Street View images, Google map tiles or geometry are embedded.

Additional building-use categories were matched to the supplied district from the same local OpenStreetMap XML extract described above. © OpenStreetMap contributors, ODbL 1.0. The category matches are available as useTags in src/modules/facades.js and in the assembled script. Most buildings have no specific use in the data. The residential styles and the graphics on the doors, plaques and windows are artistic estimates. The illustrated names and numbers are fictional.

## 5.3 storefront references

These are game interpretations. Brand names and icons belong to their respective owners. Review individual source terms before redistribution. Signs combine original graphics and lettering with vector references from Simple Icons and Wikimedia Commons. The editable kit contains the vector sources and their raster versions under tools/marks.

- [Itoya](https://www.ito-ya.co.jp/ext/news/2024/05/005171.html)
- [UNIQLO Ginza, Wonderwall](https://wonder-wall.com/project/283/)

### Mark sources

- 1 [BVLGARI](<https://upload.wikimedia.org/wikipedia/commons/3/32/Bulgari_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Bulgari_logo.svg>)
- 7 [Yamaha Ginza](<https://upload.wikimedia.org/wikipedia/commons/9/9d/Yamaha_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Yamaha_logo.svg>)
- 8 [Chanel](<https://upload.wikimedia.org/wikipedia/commons/3/35/Chanel_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Chanel_logo.svg>)
- 9 [Adidas](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/adidas.svg>)
- 12 [Cartier](<https://upload.wikimedia.org/wikipedia/commons/8/86/Cartier_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Cartier_logo.svg>)
- 13 [Tiffany & Company](<https://upload.wikimedia.org/wikipedia/commons/2/2e/Tiffany_%26_Co._2024_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Tiffany_%26_Co._2024_logo.svg>)
- 15 [Yoshinoya](<https://upload.wikimedia.org/wikipedia/commons/c/ce/Yoshina_new_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Yoshina_new_logo.svg>)
- 18 [FamilyMart](<https://upload.wikimedia.org/wikipedia/commons/3/31/FamilyMart_Logo_%282016-%29.svg>) [File details](<https://commons.wikimedia.org/wiki/File:FamilyMart_Logo_%282016-%29.svg>)
- 21 [Denny's](<https://upload.wikimedia.org/wikipedia/commons/b/b4/Denny%27s_Logo_06.2022.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Denny%27s_Logo_06.2022.svg>)
- 34 [Starbucks](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/starbucks.svg>)
- 47 [SoftBank Shop](<https://upload.wikimedia.org/wikipedia/commons/4/40/Softbank_mobile_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Softbank_mobile_logo.svg>)
- 54 [Lawson](<https://upload.wikimedia.org/wikipedia/commons/b/b0/Lawson.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Lawson.svg>)
- 55 [Subway](<https://upload.wikimedia.org/wikipedia/commons/5/5c/Subway_2016_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Subway_2016_logo.svg>)
- 65 [Gap](<https://upload.wikimedia.org/wikipedia/commons/c/cf/GAP_Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:GAP_Logo.svg>)
- 71 [RICHARD MILLE](<https://upload.wikimedia.org/wikipedia/commons/5/55/Richard_Mille_Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Richard_Mille_Logo.svg>)
- 80 [Louis Vuitton](<https://upload.wikimedia.org/wikipedia/commons/4/43/LV_Monogram.svg>) [File details](<https://commons.wikimedia.org/wiki/File:LV_Monogram.svg>)
- 117 [Swarovski](<https://upload.wikimedia.org/wikipedia/commons/0/06/Swarovski_new_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Swarovski_new_logo.svg>)
- 118 [Zara](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/zara.svg>)
- 124 [Nikon Plaza Ginza](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/nikon.svg>)
- 128 [Gucci](<https://upload.wikimedia.org/wikipedia/commons/2/2e/Gucci_Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Gucci_Logo.svg>)
- 149 [Asics Tokyo Ginza](<https://upload.wikimedia.org/wikipedia/commons/b/b1/Asics_Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Asics_Logo.svg>)
- 156 [H&M](<https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:H%26M-Logo.svg>)
- 189 [Sumitomo Mitsui Banking Corporation](<https://upload.wikimedia.org/wikipedia/commons/9/9e/Smbc_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Smbc_logo.svg>)
- 231 [Leica Ginza Salon](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/leica.svg>)
- 238 [New Balance](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/newbalance.svg>)
- 308 [Nissan Crossing](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/nissan.svg>)
- 328 [Van Cleef & Arpels](<https://upload.wikimedia.org/wikipedia/commons/0/06/Van_Cleef_Arpels_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Van_Cleef_Arpels_logo.svg>)
- 336 [McDonald's](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/mcdonalds.svg>)
- 341 [Max Mara](<https://upload.wikimedia.org/wikipedia/commons/3/3a/Max_Mara_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Max_Mara_logo.svg>)
- 387 [Domino's Pizza](<https://upload.wikimedia.org/wikipedia/commons/6/64/Domino%27s_2025.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Domino%27s_2025.svg>)
- 398 [Panasonic Beauty Salon](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/panasonic.svg>)
- 468 [Dior](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/dior.svg>)
- 469 [Celine](<https://upload.wikimedia.org/wikipedia/commons/8/81/Celine_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Celine_logo.svg>)
- 471 [Valentino](<https://upload.wikimedia.org/wikipedia/commons/b/b3/Valentino_logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Valentino_logo.svg>)
- 520 [Grand Seiko](<https://upload.wikimedia.org/wikipedia/commons/2/21/Grand_Seiko_Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Grand_Seiko_Logo.svg>)
- 531 [Salvatore Ferragamo](<https://upload.wikimedia.org/wikipedia/commons/7/78/Fergamo_-_logo_%28Italy%2C_2022%29.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Fergamo_-_logo_%28Italy%2C_2022%29.svg>)
- 532 [Chloé](<https://upload.wikimedia.org/wikipedia/commons/8/8e/Chloe_2024_Logo.svg>) [File details](<https://commons.wikimedia.org/wiki/File:Chloe_2024_Logo.svg>)
- 572 [Apple Store Ginza](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/apple.svg>)
- 581 [UNIQLO](<https://raw.githubusercontent.com/simple-icons/simple-icons/13.21.0/icons/uniqlo.svg>)


## 5.4 street furniture

Tree and planter geometry is derived from the supplied Blender study of Chuo-dori. The road names and approximate placements use the existing Ginza district and driving graph, © OpenStreetMap contributors under ODbL 1.0. See https://www.openstreetmap.org/copyright. The derived placement data is included in assets/street-plan.json in the editable kit. Fixture locations and visual interpretations are simulated.

## Ginza Drive 5.6 additions

All imported assets listed below are CC0. See https://creativecommons.org/publicdomain/zero/1.0/ for the dedication.

- MakeHuman Community. Base OBJ, clothing cage, facial and body morph targets, including the original notices from Data Collection AB, Joel Palmius and Manuel Bastioni. https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data
- MPFB2. Game engine skin weights remapped to a custom 16-joint skeleton. https://github.com/makehumancommunity/mpfb2/tree/master/src/mpfb/data/rigs/standard
- MakeHuman CC0 natural skin packs. Masked face and hand textures adapted from OnlyTheGhosts, Young Eurasian Female, and Mindfront, Aksel. https://static.makehumancommunity.org/assets/assetpacks/skins01.html and https://static.makehumancommunity.org/assets/assetpacks/skins02.html
- Grab3D. Café Interior and Ramen Bowl. Selected components scaled, repositioned and optimized for Kissa Nagi and Ginza L’écrin. Original CC0 and procedural generation notices are in assets/people56 in the developer kit. https://grab3d.com/models/buildings/cafe-interior/ and https://grab3d.com/models/food/ramen-bowl/
- The original additions include custom Blender scripts, hair, clothing finishes, table service, analytic floor occlusion and animation retargeting. The restaurant scenes interpret the simulated venues. They are not surveys of businesses.

## V5.8

- Indicator sound adapted from the user-supplied bmw-indicator-trimmed.mp3. The game uses a short filtered loop. The file is separate from the CC0 model sources above.
- Original cockpit, steering and upholstery geometry generated in Blender for this game.
- Station and exit references from Tokyo Metro for [Ginza](https://www.tokyometro.jp/lang_en/station/ginza/index.html), [Higashi-ginza](https://www.tokyometro.jp/lang_en/station/higashi-ginza/index.html), [Ginza-itchome](https://www.tokyometro.jp/lang_en/station/ginza-itchome/index.html) and [Yurakucho](https://www.tokyometro.jp/lang_en/station/yurakucho/index.html). The game places entrances on the existing OpenStreetMap-based street layout. Coordinates and structures are approximate.


## Ginza FM — City pop instrumentals by Otomusu (おとむす)
City Lights Night Drive · Night Breeze on the Expressway · Weekend Poolside
Under the Bridge After Rain · Neon Coast Drive
https://www.otomusu.com/en/music/genre/city-pop/
https://www.otomusu.com/en/license/
Integrated game music only. Do not extract or redistribute the tracks separately.


Gelasio Bold Italic (wordmark and favicon), used under the SIL Open Font License.
Google Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
