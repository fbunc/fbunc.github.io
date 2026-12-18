# Tau · Desktop edition

Open the parent folder’s CurveExplorer.html in a modern browser. The lab runs offline. Choose Nested Universe, Periodic table, MSE studies, Big Drum, Factorization, Life 2D, Life 3D, MIDI Playground or Math Docs from the navigation. Narrow layouts let the navigation scroll horizontally.

## Where to begin

- **Periodic table** reproduces 33,189 indexed parameter choices. It also offers a separate set of 3,120 bounded configurations. Search by ID, export a sheet, rotate one cell and open it in Explorer. A parameter choice may share its geometric trace with another choice.
- **MSE studies** follows the two source threads in reading order. Q and A cover the first question and answer. P and S cover the prime orbits and factorization thread. X contains four additional experiments based on passages from the text. Each graphic runs locally. Some historical reference links need a connection.
- **Big Drum** runs eleven guided chapters in a second instance of the working tools. Select a stored view or reset a chapter. Save changes before moving to a new scene. The story is fictional. The Earth voice describes the math. The original experiment in the main Explorer stays open.
- **Life 3D** starts with the current Explorer frame. Choose **Explosive** and press **Start**, or use **Step** to inspect one generation. **Reset to seed** replays the same starting cells under the selected rule. **Follow Explorer** refreshes the grid when the plotted samples change. Turn it off to work independently, or use **Reload curve** at any time. **Undo load** switches back to the preceding state.
- **Boundary** chooses the space in Life 3D. **Wrapped** joins opposite cube faces. **Box** leaves the exterior dead. **Sphere** confines Life to the solid ball inscribed in the box. Its diameter is the grid side length. Membership uses each voxel’s center. The 32³ grid has 17,256 eligible sites in Sphere mode. Fresh Explorer samples scale uniformly to fit the ball. A running grid keeps the cells inside in place and clips those outside. **Undo load** can recover the previous grid. Outline switches under **Voxel display** affect only the drawing. Named presets and exported JSON remember the boundary.
- **Rule presets** include the [four classic Bays rules](https://www.complex-systems.com/abstracts/v08_i01_a04/), [twelve more from 2006](https://www.complex-systems.com/abstracts/v16_i04_a07/) and five Tau experiments. Type a four-digit Bays code or comma-separated birth and survival counts under Rule. Explosive uses `B3/S4,5,6,7`. Growth depends on the starting cells and the grid.
- **Shape presets** provide eight alternative seeds. Select a thumbnail, change grid, width and size, then choose Load seed. Save a named local preset or export a JSON file. Use Cubes, Points or Classic and Fit live. Above 42,000 live cells, the cube renderer uses fast marks.
- **Display** offers depth lighting, fine lines and the original appearance for canvas. View style is local to the current session.
- **Library** retains the earlier Atlas and all 98 saved configurations. Download your own recipes to keep copies independent of browser storage.

## Nested Universe

Open **NestedUniverse.html** in the top folder or use **Nested Universe** next to Explorer. The address `CurveExplorer.html#nested` opens the same experiment. Big Drum chapter 5 links here too. Returning to Explorer leaves its current experiment intact.

- **Atom rhythm** sets the inner period $T_0$. **Center rhythm** sets the period $T_c$ of the gold centers. Each takes a number of beats per revolution. Drag either slider, type the period or select a preset. The $\varphi$ buttons use the golden ratio directly at browser precision. A typed decimal remains a decimal.
- **Beats/s** sets the rate of each event clock. The two buttons under the drawing hold one clock at a time. The large Pause button freezes the entire frame, including the camera. Dragging a timeline during playback holds just that clock. Drag to orbit, use the wheel or pinch to zoom and click the percentage for a whole-scene fit. Camera controls do not change any sample.
- **Restart** begins at $n=j=1$. The initial preview opens partway into a build. Each clock grows to its selected count and retraces the sequence. Points appear at integer events. Moving lights between beats illustrate the connecting edges. Play and pause use Space when the canvas is focused. The right step button advances enabled clocks one event and pauses. The camera icon exports a PNG.
- **Compare centers** or `CurveExplorer.html#nested-compare` sets up 39 bounded events, 13 centers, 48 transforms and scale 0.18. The inner period stays at 6. The center period moves from 6 to $\varphi$ over eleven seconds with the camera fixed. This comparison interpolates turns per beat and stops at the endpoint.
- **Monad** shows the original guide. **Single atom** puts one transformed set at the origin. **Nested** places one copy at each center. The controls also support 8 Flower and 16 Wormhole branches in the original Explorer order. Optional prime links join successive primes of the inner index starting with 2, 3, 5 and 7. Differential hue uses the projected displacement angle in the model's $xy$ plane, while stroke width follows its 3D length.

The construction is experimental geometry. In the bounded case
$$r(k)=3-\frac{2}{k+1},\qquad A(k,T)=r(k)\big(\cos(2\pi k/T),\sin(2\pi k/T),1\big).$$
$$C_j=A(j,T_c),\qquad X_{j,n,g}=C_j+\lambda G_g A(n,T_0).$$

The **Equations** panel uses local KaTeX and follows the chosen radius. The stepped rule uses $r_n=0.05\lceil n/M\rceil$ and $w_n=\log_2 r_n$. Unit mode uses $r_n=1$ and $w_n=0$. Both change only the inner sequence. Gold centers always follow the bounded rule.

Changes in this view last for the current page session. Use the camera button for a still. Explorer's stored views and v6 file formats are independent. The browser draws an orthographic projection from 3D world coordinates, reusing one projected atom per frame across all centers. Hold Auto-orbit off for a steady comparison. At dense settings many distinct samples may project to the same pixel.

## Compatibility

Open **CurveExplorer.html** in the parent folder with a current desktop browser. Keep the tau and docs folders next to that file. No installation or server is required. The Original link opens the existing site in another tab. Its older pages still use their original online libraries.

## Try the original numerical atom

1. Choose **Read source** in the Explorer or open **Math Docs → Numerical atoms**. The archived Math Stack Exchange question 5119904 includes the 19 original images and the author's self-answer. The Bounded logs shortcut opens the related draft.
2. Open Guide A at 6. Each n starts with rₙ = 2 + (n − 1)/(n + 1), uₙ + i vₙ = rₙ exp(2πin/T₀) and wₙ = rₙ. The first point is n = 1. Consecutive prime indices are linked, starting with 2, 3 and 5. Switch to φ to compare.
3. In **Symmetry**, choose all 48 signed permutations. Drag to orbit, shift-drag to pan, use the wheel or pinch to zoom. Compare 3D and Top. The play button builds the sequence one term at a time. The spin control rotates the camera. Focus hides the controls until you press Escape or use the same control again.
4. Open **Life 3D** to see the visible samples on a cubic grid. **Files** also lets you send the current frame explicitly to Life 2D or Life 3D. In MIDI, the entire ordered base sequence is the input. Use **Use Explorer sequence** to refresh it. Switching tabs pauses playback.

## Prime line colors

In **Explorer → Display**, enable **Lines Between Primes**, then **Color by Source**. The original behavior gives each chord its starting point’s color. **Red → Blue** and **Blue → Red** draw a gradient along each chord in sequence order. The two modulo 6 choices use the starting prime’s residue, with neutral gray for 2 and 3. The current prime indexing convention also applies when the order is reversed. Color by Distance, Color by Source and Color by Angle are mutually exclusive. Switching between them keeps the current frame. Save to the library or download JSON to retain your choice.

## Historical Atlas and recipes

The Tau grid reconstructs the 384 combinations in the finite Tau Atlas. Period runs across columns. Rows vary the number of terms N and radius update M. Each selection has its own recipe. The stepped version uses rₙ = 0.05 ⌈n/M⌉ and wₙ = log₂ rₙ, with n starting at 1. A flower uses the eight sign choices in one coordinate order. Atom uses all six orders and all eight signs. The older Flower preset A–H remains available separately. Varying color M꜀ or camera alone can produce many views of one geometry. The table is a catalog of experiments, with no claim of a scientific classification.

**Other families** includes custom, inspirational, compass and bounded examples. **98 saved views** preserves the original files and their camera settings. Two original files specify an empty list of transforms. Use **Show guide A** to draw a first curve. Original non-factorization v6 files without an explicit numbering convention use n + 1 for labels and prime tests. The new bounded and Atlas examples use n directly. Use **Labels & primes** to change it. Plotly/WebGL is available under Display for the legacy projection. Canvas is orthographic.

**Save to library** always makes a new browser-local recipe, optionally with its camera. Browser data can be cleared or vary by browser and file location. For a portable copy use **Files → Download v6 JSON with coordinates**. Import trusted JSON only. As in v6, custom expressions can execute JavaScript. The JSON stores the full sample arrays even when playback is paused on one frame. A PNG saves the displayed frame.

## Related tools

- Factorization uses prime factors of an integer. Choose single or quad plots, inspect an integer, zoom, use the symbolic table or export data. The 2D lab compares the multiplicity and distinct-prime sequences. Explorer also supports the prime-power version. Use **Number table in Docs** for the separate note on integer classification. Transfers from 2D to Explorer start at n = 1 and use up to 10,000 terms.
- Radial Life projects the visible points onto XY. Life 3D fits them to a cubic grid. Coincident points can land in one cell. Both tools can remember and restore a seed and save a PNG or JSON. The original image import in 2D and custom rules in 3D are available in the controls.
- MIDI Playground uses the existing scale and rank mapping by default. Select Radius, Horizontal or Height and inspect a note on the roll. Orange marks prime accents. The optional **Demo pitch mapping** on layer 1 takes the closest allowed note to 60 + 12(rₙ − 2) for radius or 66 + 4uₙ for horizontal position. Use a chromatic scale for the demo. This is a proposed musical interpretation. Session JSON includes the sequence and source indices. Built-in synthesis and MP3 encoding work locally. Online sampled instruments, external synthesizers and hardware MIDI are optional. Long renders may require substantial memory.
- Math Docs includes a searchable reader, graph, text size controls, layout editing and JSON layout export. The archived question and matching illustrations are local. External links, including illustrations absent from this checkout, require a connection.

## Files

The entry page, the controls and the adapted mathematical engines live alongside local copies of the required web dependencies. See vendor/SOURCES.txt for versions and sources. The original StartHere.html and companion pages are unchanged. library.js packages the site's public view files and analysis for offline use. notes.js contains copies of the published markdown. Images and media remain in the original docs folder. Private research is separate from these files. Keep hidden Git data out of any served or shared directory.
