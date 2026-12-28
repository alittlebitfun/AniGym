# AniGym · Anime workouts at home

[简体中文](README.md) · **English** · [日本語](README.ja.md)

**What if your favorite anime character could be your workout buddy?**

AniGym is a free, open-source anime fitness app for home workouts. Customize your 2D coach and follow voice cues with 2D or 3D demos. Finish two sets of seated shoulder blade squeezes to unlock a cat sticker. The workout tracker saves your sessions and duration in this browser. No account or download required.

[Browse 23 workouts](https://gym.aibitfun.com/mini/guide/en/#workouts) · [Explore 100 exercises](https://gym.aibitfun.com/mini/guide/en/#moves) · [Open the player](https://aibitfun.com/anigym?lang=en) · [3D studio](https://gym.aibitfun.com/mini/lab/) · [3D model formats](#3d-model-formats)

## Try a one-minute round

[Four lanes](https://gym.aibitfun.com/mini/en/?view=rhythm&track=quad&utm_source=github) · [9 min](https://gym.aibitfun.com/mini/en/?view=rhythm&track=quad&level=9&utm_source=github) · [18 min](https://gym.aibitfun.com/mini/en/?view=rhythm&track=quad&level=18&utm_source=github) · [27 min](https://gym.aibitfun.com/mini/en/?view=rhythm&track=quad&level=27&utm_source=github) · [Pelvic floor rhythm](https://gym.aibitfun.com/mini/en/?view=rhythm&track=lift&utm_source=github) · [Move to your music](https://gym.aibitfun.com/mini/en/?view=rhythm&track=auto&utm_source=github)

- **Four lanes** — Start with the footprints. Step to the side when they reach the white line, then add high and low jabs and shallow squats. Switch to Tap to play with D, F, J, K or the on-screen pads.
- **Pelvic floor rhythm** — Follow gives nine gentle lift cues over 60 seconds, with time to relax in between. Tap is a separate finger game. Hold the blue bars and tap the gold rings. Neither game uses a camera. Follow logs time and Tap scores key presses or touches.
- **Custom BEAT** — Drop in a song or select **Try Pulse Relay**. Your browser finds the beat and builds a routine. Try the same track seated, standing or boxing. Music and 3D models stay on your device. Select them again when you reopen the editor.

In two-lane games, open **Note style** to choose separate images for the left and right lanes. PNG, WebP and JPG files up to 5 MB each are saved in this browser.

![AniGym anime coach on a running track](mini/guide/media/share-en.jpg)

## Pick a workout

- **Course Lab · Rhythm**　In Themes, download 100 seated toe raises (Skyline Oath) or 96 seated fist lifts (Fireline). Both share the stage and effects and offer a preview and 0.5×, 0.75× and 1× speeds. Notes move right to left by default, with left above right. Choose Sides for falling notes on both sides of the coach. You can switch during play and your preference is saved. Follow logs a completed workout. Tap game uses touch or A / D and only scores this round. Hit pairs together.
- **At your desk?** Try [5 minutes of seated stretches](https://gym.aibitfun.com/mini/guide/en/workouts/chair/) with a chair.
- **Want a quiet workout?** [12 minutes of low-impact cardio](https://gym.aibitfun.com/mini/guide/en/workouts/step/) needs no equipment or jumping.
- **Learning a new move?** Open the [dumbbell curl](https://gym.aibitfun.com/mini/guide/en/moves/9101/) and rotate the 3D demo to see where the elbows stay.

The guides are available in English, Japanese and Simplified Chinese. **[Start in English](https://aibitfun.com/anigym?lang=en)** or use the gear on the home page to choose **Settings → Language**. This changes the interface and coach audio together. Select a workout and press **Start workout** to begin. Switch between 2D and 3D without losing your place. 3D requires WebGL 2.

Choose **Themes** for seated or supine workouts, or a six-minute pre-hike warm-up that leads into a separate hiking timer. Demo speed ranges from 0.5× to 2×, with 0.25× also available in the 3D studio. Reps adjust to fit the original workout time. With default rest settings, consecutive sets of the same walk or march in a custom workout flow into each other.

**Activity timer** on the home page includes a stopwatch and a countdown up to 99 hr 59 min. Pauses are excluded from your log. If the browser suspends the page, elapsed time is restored when you return and alerts may arrive late.

## Meet the coaches

Each coach has 249 spoken cues per language. Mix hairstyles, tops, bottoms and shoes in 2D. Complete workouts to unlock accessories and collectible photos. Use **Custom** to choose exercises, adjust their order, change the duration and set rest intervals.

Developers can adapt [character templates](mini-tools/characters.md) for original or licensed designs. To train with your own coach, open [Custom BEAT](https://gym.aibitfun.com/mini/en/?view=rhythm&track=auto&utm_source=github) and pick a rigged, skinned model or a ZIP with its textures under **3D coach**.

Curious where the idea came from? Read [how Ring Fit Adventure inspired a two-minute routine](https://gym.aibitfun.com/mini/blog/en/anime-fitness-games/), [what you can change about a coach](https://gym.aibitfun.com/mini/blog/en/avatar-customization/) and [how to compare the same exercise in 2D and 3D](https://gym.aibitfun.com/mini/blog/en/2d-vs-3d-fitness/).

## 3D model formats

Choose a **GLB (glTF 2.0) with a full-body humanoid rig, skin weights and embedded textures**. AniGym drives the skeleton at runtime, so the model needs no animation clips for the 100 exercises. Custom BEAT supports VRM humanoid mappings and Mixamo or VRoid GLB joint names.

| What you have | How to prepare it |
| --- | --- |
| Rigged `.glb` or `.vrm` | Pick a file up to 40 MB. Compatible Mixamo and VRoid rigs and VRM 0.x or 1.0 humanoid mappings are supported. |
| `.gltf`, `.pmx` or selected `.fbx` files | Import the folder or ZIP with texture paths intact. glTF supports one `.bin`. PMX 2.0/2.1 imports the basic rig, skin and main textures. Support for some binary FBX 7.4 rigs is experimental. |
| Static models, `.obj`, `.usdz` or other FBX files | Check the humanoid rig and skin weights, add any missing bindings and export a GLB with embedded textures. |

Keep folders and ZIPs within 512 entries and 80 MB unpacked. The converted GLB must fit within 40 MB. See the [import notes](docs/beat-auto.md) for details.

**What should I look for?** Choose a model marked **Rigged** and **Skinned**. Both the [female coach](mini/lab/coach.glb) and [male coach](mini/lab/coach-male.glb) work without any recorded animation clips. Before publishing, check that the license allows modification and public distribution of the model.

**For developers**  Check for `skins` in the glTF and for `JOINTS_0` and `WEIGHTS_0` on the body mesh. The [built-in rig](mini-tools/lab/rig.js) looks up joints by `J_Bip_*` names. Map the new skeleton to those joints and check the [pose coordinates](mini-tools/lab/contract.md) and [material mapping](mini-tools/lab/fabric.js).

## Run locally

You need Python 3.10 or later and a modern browser. The frontend and voice packs are ready to use.

The repository includes two base coaches, original practice tracks and Custom BEAT. The hosted site has extra song and character packs that are omitted from the source distribution.

```sh
git clone https://github.com/alittlebitfun/AniGym.git
cd AniGym
python3 dev.py
```

Visit [the local English guide](http://127.0.0.1:8737/mini/guide/en/) or [the player](http://127.0.0.1:8737/mini/). Custom workouts, activity history and weight entries stay in this browser. Clearing site data removes them. Open **Settings → Backup & restore** to export a private, unencrypted JSON file. On another device, import the file there and review the counts before confirming. Restoring replaces the current AniGym data in that browser, so save a copy first. Active timers restore paused. The same-origin counters service receives a preset workout ID, event type and random key for practice and favorite counts.

For hosting, serve only `mini/` under `/mini/`. Proxy `/mini/api/courses` to `community/server.py` with `MINI_ORIGIN` set to your origin and `MINI_DB` outside the public directory. The preview server is for local use. Set `ANIGYM_ORIGIN` before rebuilding the [multilingual guides](mini-tools/seo/README.md).

## BEAT stats

**Settings → Anonymous BEAT stats** is on by default. You can turn it off at any time. GPC and Do Not Track disable it automatically. Each start and finish sends the event type, random browser and round IDs, track ID, source platform and start time to the same site. All imported songs count as Custom BEAT. Files, filenames and scores stay on your device.

When you self-host, `beat.sqlite` lives next to `MINI_DB` unless you set `MINI_BEAT_DB`. Keep both databases outside the public directory. The service hashes IDs and removes records outside a 120-day window on writes. For up to 90 days of starts, finishes, repeat plays and returning players by day (UTC+8), track and source, run this on the server with your database path.

```sh
python3 community/beat_metrics.py report /var/lib/mini/beat.sqlite
```

Player counts use unique browsers. One person can use multiple devices, and the same browser can appear under several tracks. Read the daily total for the overall count.

## Development

For development use Node.js 22, run `npm ci`, then `npm run build`, `npm run build:seo`, `npm test`, `npm run test:stats` and `npm run test:seo`. Browse the [machine-readable catalog](https://gym.aibitfun.com/mini/guide/catalog.json) or the [sitemap](https://gym.aibitfun.com/mini/sitemap.xml).

## Credits and license

Thank you to [DuarteSantos8 and the openGym contributors](https://github.com/DuarteSantos8/openGym). AniGym is an independent project inspired by openGym. Its first six routines used the openGym plan format, and 89 of 100 exercise IDs follow the [v1.4.7 catalog](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse). AniGym has its own player, animations, multilingual narration and counters. It runs without an openGym account or backend and includes no Gym visual media.

[GNU AGPL v3.0](LICENSE) · [Models, voices and third-party notices](NOTICE.md)
