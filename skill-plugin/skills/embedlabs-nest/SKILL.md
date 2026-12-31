---
name: embedlabs-nest
description: Nest (排料/套料) flat parts from DXF files, polygons, rectangles or circles onto stock sheets with the EmbedLabs-Nest command line installed on this computer, and export the layouts as DXF, SVG or PDF. Use when the user asks to nest or lay out parts on sheets with EmbedLabs-Nest, to count the sheets an order needs, or to check their EmbedLabs-Nest license.
---

# EmbedLabs-Nest

EmbedLabs-Nest is commercial nesting software that runs on the user's own computer (Windows x64,
Linux x64 or macOS). This skill explains how to use its `embedlabs-nest` command in a terminal.

## Before nesting

1. Run `embedlabs-nest --version`. If the command is not found, or this conversation has no terminal
   on the user's computer, say that nesting has not run and point the user to "Set up" in the README
   of this plugin. The user installs the software. Do not estimate a nesting result in its place.
2. Run `embedlabs-nest license status`. Exit code 0 means licensed. Exit code 3 means not licensed:
   tell the user that they can run `embedlabs-nest web` to start a 7-day free trial, buy a license or
   restore a purchase. They fill in that form themselves. Never ask for payment details, a license
   key or a registration code in the conversation, and do not repeat machine or workstation codes.

## Nesting

1. Run `embedlabs-nest schema` once to learn the order format.
2. Ask the user for anything that changes the result and that they have not given: sheet size,
   quantities, allowed rotations, edge margin and part spacing. Orders use millimetres.
3. Write the order as a JSON file in the user's job folder, with absolute paths for DXF files.
4. Check it: `embedlabs-nest validate order.json`
5. Nest it, with only the outputs that the user wants:
   `embedlabs-nest solve order.json --time 30 --quiet --json --out result.json --dxf layout.dxf --pdf report.pdf`
   - `--time` is the search time in seconds. Run searches of more than a minute in the background.
   - `--svg layout.svg` writes a preview. `--reference` puts an order number on the PDF, and
     `--lang en` or `--lang zh` sets its language.
   - Existing files of the same name are replaced, so check the names with the user first.
6. Exit code 0 means that every part was placed, 2 that some were not, 3 that the computer is not
   licensed, and 1 any other error.
7. Report the number of sheets, the utilization and any parts that were not placed, using the numbers
   that the command printed.

An exported DXF is geometry, not a machine program. Remind the user to check toolpaths and process
settings in their CAD/CAM software before cutting.
