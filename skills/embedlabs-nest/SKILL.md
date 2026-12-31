---
name: embedlabs-nest
description: Nest (排料/套料/排版) 2D parts from DXF files, polygons, rectangles or circles onto stock sheets with the EmbedLabs-Nest engine installed on this computer, and export the layouts as DXF, SVG, PDF, JSON or HTML. Use when the user asks to nest or lay out flat parts on sheets or plates, count the sheets an order needs, or check or activate their EmbedLabs-Nest license.
---

# EmbedLabs-Nest

EmbedLabs-Nest is commercial nesting software that runs on the user's own computer (Windows x64,
Linux x64 or macOS). This plugin connects Claude to it through the `embedlabs-nest` MCP server.

## If the nest_ tools are missing, or there is only nest_setup

`nest_setup` appears when the software is not ready on this computer. Call it to see what is missing.

The tools need all of these: Windows x64, Linux x64 or macOS; Node.js 18 or later; the
`embedlabs-nest` npm package installed globally; and Claude Code or a Cowork session that runs on that computer. They are not
available in chat on the web or on a phone.

Tell the user which of these is missing. The README of this plugin has the install steps, which the
user runs. Do not estimate a nesting result in place of the engine: say that it has not run.

## License (授权)

1. Call `nest_license` with `action: "status"`. If `authorized` is true, go on to nesting.
2. Otherwise tell the user that nesting needs a license, and that they can run `embedlabs-nest web`
   in a terminal to start a 7-day free trial, buy a license or restore a purchase. They fill in that
   form themselves. Never ask for payment details or a Creem license key in the conversation.
   Check the status again when the user says they are done.
3. If the user has a registration code (注册码) from EmbedLabs, suggest running
   `embedlabs-nest activate` in a terminal, which keeps the code out of the conversation. If they
   prefer to do it here, `nest_license` with `action: "machine_code"` gives this computer's machine
   code (机器码), and `action: "activate"` installs the registration code exactly as they gave it.

## Nesting

1. Call `nest_schema` once to learn the order format.
2. Write the order with absolute paths for DXF files and outputs. Orders use millimetres. Ask the
   user for anything that changes the result and that they have not given: sheet size, quantities,
   allowed rotations and part spacing.
3. Call `nest_validate`. Then use `nest_solve` for runs of up to 60 seconds, or `nest_start`,
   `nest_status` and `nest_stop` for longer ones. One job runs at a time.
4. Report the number of sheets, the utilization and any parts that were not placed, using the
   numbers the tools return.
5. Call `nest_export` for the files the user wants: `dxf`, `svg`, `pdf`, `json` or `html`. An export
   replaces a file of the same name, so check the path with the user if one exists.

A nested DXF is geometry, not a machine program. Remind the user to check toolpaths and process
settings in their CAD/CAM software before cutting.
