---
name: benskin-concept-art
description: How Benskin makes and judges concept images, including the art guide, the shared palette, colour checks and the recipe format. Load before you write a recipe under recipes/concepts, generate an image, review the colours of an image or a mesh, or prepare a promotional clip.
license: Apache-2.0
---

# Concept art and colour

Every mesh starts from an approved concept image. The Visuals agent makes the image. The
Photography agent judges it. A person approves it. No agent judges its own work.

## Style

- Low-poly shapes, flat colours, no photographic texture.
- One shared palette, in `style/palette.toml`. A new colour needs a pull request of its own.
- A shape reads at 64 pixels high, because most phones here are small.
- Characters are people with charm, not caricatures of a people.

## Make an image

1. Copy an existing recipe in `recipes/concepts/`. One recipe is one image.
2. Describe the subject, the view and the light. Do not name a living artist, a brand or a
   real person.
3. Generate it with the provider named in the recipe. Keep every try outside git.
4. Commit the try that a person chose as `concepts/<recipe name>.png`, in the pull request of
   its recipe.

## Judge the colours

| Check | Passes when |
|---|---|
| White balance | A neutral surface stays neutral in the day image |
| Palette | The main colours stay within a CIEDE2000 distance of 5 from the palette |
| Day and night | The same object is recognisable in both |
| Contrast | The bike stands out from the road in greyscale |
| Sunlight | The image still reads on a cheap phone at full brightness, outdoors |

The Photography agent writes the result of each check in the pull request. A person then
sets `status = "approved"` and `version` in the recipe.

## Reference photos

Use only photos the team took, or photos under CC0 or CC BY. Record the licence in the
recipe. Show no face and no number plate.

## Promotional clips

Wan animates approved images into clips of 5 to 10 seconds for social networks. Each clip
says that AI made it and that it does not show the game. Store videos show real captures only.
