# AniGym · Anime workouts at home

[简体中文](README.md) · **English** · [日本語](README.ja.md)

**What if your favorite anime character could be your workout buddy?**

AniGym is a free, open-source anime fitness app for home workouts. Customize your 2D coach and follow voice cues with 2D or 3D demos. Finish two sets of seated shoulder blade squeezes to unlock a cat sticker. The workout tracker saves your sessions and duration in this browser. No account or download required.

[Browse 23 workouts](https://gym.aibitfun.com/mini/guide/en/#workouts) · [Explore 100 exercises](https://gym.aibitfun.com/mini/guide/en/#moves) · [Open the player](https://aibitfun.com/anigym?lang=en) · [3D studio](https://gym.aibitfun.com/mini/lab/) · [3D model formats](#3d-model-formats)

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

Our goal is to let everyone train with a character they love. Developers can adapt [character templates](mini-tools/characters.md) for original or licensed designs. [Custom BEAT](https://gym.aibitfun.com/mini/?view=rhythm&track=auto) can import your music and a rigged VRM or GLB coach locally.

Curious where the idea came from? Read [how Ring Fit Adventure inspired a two-minute routine](https://gym.aibitfun.com/mini/blog/en/anime-fitness-games/), [what you can change about a coach](https://gym.aibitfun.com/mini/blog/en/avatar-customization/) and [how to compare the same exercise in 2D and 3D](https://gym.aibitfun.com/mini/blog/en/2d-vs-3d-fitness/).

## 3D model formats

Choose a **GLB (glTF 2.0) with a full-body humanoid rig, skin weights and embedded textures**. AniGym drives the skeleton at runtime, so the model needs no animation clips for the 100 exercises. Custom BEAT supports VRM humanoid mappings and Mixamo or VRoid GLB joint names.

| What you have | How to prepare it |
| --- | --- |
| Rigged `.glb` | Check the skin weights, joint hierarchy, rest pose, body proportions and materials against the coach rig. |
| Static `.glb` or `.obj` | Add a skeleton and paint skin weights so the limbs and clothing follow the joints. Format conversion alone cannot add a rig. |
| `.gltf` + `.bin` + textures | Keep the files together, pack them into one GLB with embedded textures and check that the rig and weights survived export. |
| `.fbx`, `.pmx` or `.usdz` | Keep the source and textures, check the rig, then convert to GLB and adapt it. The [conversion script](mini-tools/lab/prepare.py) only handles [two specific VRM samples](NOTICE.md#3d-渲染与模型). |

**What should I look for?** Choose a model marked **Rigged** and **Skinned**. Both the [female coach](mini/lab/coach.glb) and [male coach](mini/lab/coach-male.glb) work without any recorded animation clips. Before publishing, check that the license allows modification and public distribution of the model.

**For developers**  Check for `skins` in the glTF and for `JOINTS_0` and `WEIGHTS_0` on the body mesh. The [built-in rig](mini-tools/lab/rig.js) looks up joints by `J_Bip_*` names. Map the new skeleton to those joints and check the [pose coordinates](mini-tools/lab/contract.md) and [material mapping](mini-tools/lab/fabric.js).

## Run locally

You need Python 3.10 or later and a modern browser. The repository includes the frontend, models and voice packs.

```sh
git clone https://github.com/alittlebitfun/AniGym.git
cd AniGym
python3 dev.py
```

Visit [the local English guide](http://127.0.0.1:8737/mini/guide/en/) or [the player](http://127.0.0.1:8737/mini/). Custom workouts, activity history and weight entries stay in this browser. Clearing site data removes them. Open **Settings → Backup & restore** to export a private, unencrypted JSON file. On another device, import the file there and review the counts before confirming. Restoring replaces the current AniGym data in that browser, so save a copy first. Active timers restore paused. The same-origin counters service receives a preset workout ID, event type and random key for practice and favorite counts.

For hosting, serve only `mini/` under `/mini/`. Proxy `/mini/api/courses` to `community/server.py` with `MINI_ORIGIN` set to your origin and `MINI_DB` outside the public directory. The preview server is for local use. Set `ANIGYM_ORIGIN` before rebuilding the [multilingual guides](mini-tools/seo/README.md).

For development use Node.js 22, run `npm ci`, then `npm run build`, `npm run build:seo`, `npm test` and `npm run test:seo`. Browse the [machine-readable catalog](https://gym.aibitfun.com/mini/guide/catalog.json) or the [sitemap](https://gym.aibitfun.com/mini/sitemap.xml).

## Credits and license

Thank you to [DuarteSantos8 and the openGym contributors](https://github.com/DuarteSantos8/openGym). AniGym is an independent project inspired by openGym. Its first six routines used the openGym plan format, and 89 of 100 exercise IDs follow the [v1.4.7 catalog](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse). AniGym has its own player, animations, multilingual narration and counters. It runs without an openGym account or backend and includes no Gym visual media.

[GNU AGPL v3.0](LICENSE) · [Models, voices and third-party notices](NOTICE.md)
