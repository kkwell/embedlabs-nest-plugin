# EmbedLabs-Nest skill for Claude

Ask Claude to nest flat parts onto stock sheets (排料/套料) and get the layouts back as DXF, SVG or PDF.
This plugin contains one skill and no programs. It explains to Claude how to use the `embedlabs-nest`
command that you have installed on your own computer.

**Before you install:** EmbedLabs-Nest is **commercial software**: there is a free 7-day trial, and
after it you need a paid license. It runs on **Windows x64, Linux x64 and macOS**.

[Product page and prices](https://embedboard.com/) · [npm package](https://www.npmjs.com/package/embedlabs-nest) · [中文说明](#中文说明)

## Set up

1. Install the EmbedLabs-Nest software yourself, as described on its
   [npm page](https://www.npmjs.com/package/embedlabs-nest). It needs Node.js 18 or later.
2. Run `embedlabs-nest web` in a terminal to start the free trial, buy a license or restore a purchase.
3. Install this plugin in Claude Code, or in a Cowork session that runs on that computer. Nesting does
   not run in chat on the web or on a phone.
4. Ask Claude: "Check my EmbedLabs-Nest license."

## Try these

- "Nest the DXF parts in D:\jobs\brackets on 2500 x 1250 mm sheets, 10 of each, 5 mm spacing, and
  export the layouts as DXF with EmbedLabs-Nest."
- "How many 3000 x 1500 mm sheets do I need for 120 rectangles of 400 x 300 mm and 80 circles of
  150 mm diameter, with 4 mm spacing?"

An exported DXF is nesting geometry, not a machine program. Check toolpaths and process settings in
your CAD/CAM software before cutting.

## What the plugin runs, sends and stores

- **Runs:** nothing by itself. Claude runs the `embedlabs-nest` command in your terminal, under your
  Claude permission settings. That command starts the nesting engine that comes with the software.
- **Reads and writes:** the orders and DXF files that you name, and the result files.
- **Sends:** your drawings stay on your computer and are not uploaded by EmbedLabs-Nest. Starting a
  trial, buying or restoring a license in `embedlabs-nest web` contacts the EmbedLabs licensing
  service at www.embedlabs.cn. The trial form asks for your email and your company or studio name.
  See [PRIVACY.md](PRIVACY.md).
- **Claude:** what you type and what the command prints are part of your conversation with Claude, and
  are handled under your Claude settings.

## Problems and support

Run `embedlabs-nest doctor` and send its output, without any codes, to kkwell007@gmail.com. Report
security problems to the same address.

The [same repository](https://github.com/kkwell/embedlabs-nest-plugin) also has a version of this plugin
that connects Claude to the software's local MCP server. Install one of the two, not both.

## 中文说明

让 Claude 调用您电脑上的 EmbedLabs-Nest（FX1 套料软件），把平面零件排到板材上，并导出 DXF、SVG 或 PDF。
本插件只包含一份技能说明，不含任何程序。

**安装前请留意：** 本软件为**商业软件**，可免费试用 7 天，之后需要购买授权，现价见
[产品页](https://embedboard.com/)。支持 Windows x64、Linux x64 和 macOS。

1. 按照 [npm 页面](https://www.npmjs.com/package/embedlabs-nest)的说明，自行安装 EmbedLabs-Nest 软件，需要 Node.js 18 或更高版本。
2. 运行 `embedlabs-nest web`，领取试用、购买或恢复授权。
3. 安装本插件，然后对 Claude 说“查看 EmbedLabs-Nest 授权状态”。

图纸留在本机，不会由本软件上传。网页版和手机版聊天不能运行排样。
