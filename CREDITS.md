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
- No new third-party models, textures or audio were downloaded. All embedded media are carried over from the user-supplied file; their redistribution rights still need review.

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
