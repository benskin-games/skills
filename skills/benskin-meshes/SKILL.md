---
name: benskin-meshes
description: How Benskin turns an approved concept image into a game mesh with Meshy and Blender, with triangle budgets and which model may write Blender scripts. Load before you call the Meshy API, write or run a Blender script, or review a glTF file.
license: Apache-2.0
---

# Meshes

Meshy makes the mesh. Blender, without its interface, cleans it. The game loads the result.

## Who may write Blender code

Only a frontier model writes or changes a Blender script. Smaller models invent functions of
the `bpy` API and break the scene without an error. Once a script is merged, running it needs
no model: any machine can run it, and the same input gives the same result.

## Make a mesh

1. Check that the concept recipe says `status = "approved"`. If not, stop.
2. Write the mesh recipe: the concept it uses, the Meshy model, the budget and the height in metres.
3. Call Meshy's image-to-3D. Two tries at most, then ask a person.
4. Clean the mesh with the merged script: scale, origin on the ground, triangle budget, palette.
5. Render it from four sides, by day and by night. The Photography agent judges the colours.
6. Commit the mesh that a person chose as `models/<recipe name>.glb` in `benskin-assets`.

## Budgets

The game holds 60 frames per second on the reference phone. These limits are proposed until
gate 1 measures them there.

| Object | Triangles |
|---|---|
| The bike and its rider | 8,000 |
| A character | 4,000 |
| A building | 2,000 |
| A prop | 500 |
| Everything on screen, lowest tier | 60,000 |

All objects share the palette texture. A new texture needs a reason in the pull request.

## Providers to avoid

Do not use the open weights of Hunyuan3D. Their licence excludes the European Union, where
part of the team works.
