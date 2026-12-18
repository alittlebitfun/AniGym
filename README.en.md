# AniGym · Anime workouts at home

[简体中文](README.md) · **English** · [日本語](README.ja.md)

**What if your favorite anime character could be your workout buddy?**

AniGym is a free, open-source anime fitness app for home workouts. Customize your 2D coach and follow voice cues with 2D or 3D demos. Finish two sets of seated shoulder blade squeezes to unlock a cat sticker. The workout tracker saves your sessions and duration in this browser. No account or download required.

[Browse 19 workouts](https://gym.aibitfun.com/mini/guide/en/#workouts) · [Explore 100 exercises](https://gym.aibitfun.com/mini/guide/en/#moves) · [Open the player](https://aibitfun.com/anigym?lang=en) · [3D studio](https://gym.aibitfun.com/mini/lab/)

![AniGym anime coach on a running track](mini/guide/media/share-en.jpg)

## Pick a workout

- **At your desk?** Try [6 minutes of seated stretches](https://gym.aibitfun.com/mini/guide/en/workouts/chair/) with a chair.
- **Want a quiet workout?** [13 minutes of low-impact cardio](https://gym.aibitfun.com/mini/guide/en/workouts/step/) needs no equipment or jumping.
- **Learning a new move?** Open the [dumbbell curl](https://gym.aibitfun.com/mini/guide/en/moves/9101/) and rotate the 3D demo to see where the elbows stay.

The guides are available in English, Japanese and Simplified Chinese. **[Start in English](https://aibitfun.com/anigym?lang=en)** or use the gear on the home page to choose **Settings → Language**. This changes the interface and coach audio together. Select a workout and press **Start workout** to begin. Switch between 2D and 3D without losing your place. 3D requires WebGL 2.

## Meet the coaches

Each coach has 249 spoken cues per language. Mix hairstyles, tops, bottoms and shoes in 2D. Complete workouts to unlock accessories and collectible photos. Use **Custom** to choose exercises, adjust their order, change the duration and set rest intervals.

Our goal is to let everyone train with a character they love. Developers can adapt [character templates](mini-tools/characters.md) for original or licensed designs. Direct uploads of images, Live2D and VRM characters are not available yet.

Curious where the idea came from? Read [how Ring Fit Adventure inspired a two-minute routine](https://gym.aibitfun.com/mini/blog/en/anime-fitness-games/), [what you can change about a coach](https://gym.aibitfun.com/mini/blog/en/avatar-customization/) and [how to compare the same exercise in 2D and 3D](https://gym.aibitfun.com/mini/blog/en/2d-vs-3d-fitness/).

## Run locally

You need Python 3.10 or later and a modern browser. The repository includes the frontend, models and voice packs.

```sh
git clone https://github.com/alittlebitfun/AniGym.git
cd AniGym
python3 dev.py
```

Visit [the local English guide](http://127.0.0.1:8737/mini/guide/en/) or [the player](http://127.0.0.1:8737/mini/). Custom workouts, activity history and weight entries stay in this browser. Clearing site data removes them. The same-origin counters service receives a preset workout ID, event type and random key for practice and favorite counts.

For hosting, serve only `mini/` under `/mini/`. Proxy `/mini/api/courses` to `community/server.py` with `MINI_ORIGIN` set to your origin and `MINI_DB` outside the public directory. The preview server is for local use. Set `ANIGYM_ORIGIN` before rebuilding the [multilingual guides](mini-tools/seo/README.md).

For development use Node.js 22, run `npm ci`, then `npm run build`, `npm run build:seo`, `npm test` and `npm run test:seo`. Browse the [machine-readable catalog](https://gym.aibitfun.com/mini/guide/catalog.json) or the [sitemap](https://gym.aibitfun.com/mini/sitemap.xml).

## Credits and license

Thank you to [DuarteSantos8 and the openGym contributors](https://github.com/DuarteSantos8/openGym). AniGym is an independent project inspired by openGym. Its first six routines used the openGym plan format, and 89 of 100 exercise IDs follow the [v1.4.7 catalog](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse). AniGym has its own player, animations, multilingual narration and counters. It runs without an openGym account or backend and includes no Gym visual media.

[GNU AGPL v3.0](LICENSE) · [Models, voices and third-party notices](NOTICE.md)
