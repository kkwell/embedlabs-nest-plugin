# EmbedLabs-Nest for Claude

DXF nesting software with an MCP server, for sheet metal, laser cutting and CNC. Ask Claude to nest flat
parts onto stock sheets (排料/套料) and get the layouts back as DXF, SVG, PDF or JSON. The nesting runs on
your own computer with the EmbedLabs-Nest engine (FX1 套料软件).

[Product page](https://www.embedlabs.cn/nesting/) · [npm package](https://www.npmjs.com/package/embedlabs-nest)

**Before you install:** EmbedLabs-Nest is **commercial software**: there is a free 7-day trial, and
after it you need a paid license. It runs on **Windows x64, Linux x64 and macOS**.

[中文说明](#中文说明)

## What it does

- Nests parts from DXF files, or from rectangles, circles and polygons that you describe
- Works with sheet sizes, quantities, edge margins, part spacing, rotation, mirroring and priority
- Reports the number of sheets, the utilization and any parts that did not fit
- Exports layouts as DXF for your CAD/CAM software, SVG, an A4 PDF report, JSON or an HTML preview

An exported DXF is nesting geometry, not a machine program. Check toolpaths and process settings in
your CAD/CAM software before cutting.

## Requirements

- Windows x64, Linux x64 (glibc 2.28 or later, for example Ubuntu 20.04) or macOS 11 or later (Apple
  silicon or Intel). A license cannot be activated inside WSL or a container
- Node.js 18 or later
- The `embedlabs-nest` npm package, installed by you
- Claude Code, or a Cowork session that runs on that computer. The nesting tools do not run in chat
  on the web or on a phone

## Set up

1. Install [Node.js](https://nodejs.org/en/download) 18 or later. Then, in a terminal, install the
   software:

       npm install -g embedlabs-nest

   If npm reports `EACCES` on Linux or macOS, use `sudo npm install -g embedlabs-nest`, and run the
   `embedlabs-nest` commands without `sudo`.

2. Start the free trial, buy a license or restore a purchase:

       embedlabs-nest web

3. Install this plugin and restart Claude. In Claude Code:

       /plugin install embedlabs-nest --marketplace kkwell/embedlabs-nest-plugin

4. Ask Claude: "Check my EmbedLabs-Nest license."

If you connected Claude earlier with `embedlabs-nest setup claude`, run
`embedlabs-nest setup claude --remove` first, so that the tools are not loaded twice.

## Use it with other MCP clients

The npm package contains the MCP server, so other clients that start local MCP servers can use it too.
Install the package as described above, then add this server to the client:

    {
      "mcpServers": {
        "embedlabs-nest": { "command": "embedlabs-nest", "args": ["mcp"] }
      }
    }

Or let the package connect it: `embedlabs-nest setup codex`, `cursor`, `vscode` or `claude-desktop`.

## Try these

- "Nest the DXF parts in D:\jobs\brackets on 2500 x 1250 mm sheets, 10 of each, 5 mm spacing, and
  export the layouts as DXF."
- "How many 3000 x 1500 mm sheets do I need for 120 rectangles of 400 x 300 mm and 80 circles of
  150 mm diameter, with 4 mm spacing?"
- "Run this order for five minutes, then give me a PDF report with the order number on it."

## License and price

The trial lasts 7 days from the first activation on a computer and needs no card. After it, you can choose
a monthly, quarterly or yearly subscription, which renews automatically until you cancel, or a
one-time purchase, which includes one year of updates. Payment is handled by Creem. Current prices are on the
[product page](https://www.embedlabs.cn/nesting/). A license is tied to one computer and one user
account. The plugin files are covered by the LICENSE file in this folder.

## What the plugin runs, sends and stores

- **Runs:** `scripts/launch.js`, which finds the `embedlabs-nest` package that you installed and
  starts its MCP server. That server starts the nesting engine, a compiled program that comes with
  the package. If the package is missing, the script only tells Claude so. The plugin itself downloads
  nothing and does not install or update the package.
- **Reads and writes:** the orders and DXF files that you name, and the result files. Each job also
  uses a working folder in your system's temporary folder.
- **Sends:** your drawings stay on your computer and are not uploaded by EmbedLabs-Nest. Starting a
  trial, buying or restoring a license in `embedlabs-nest web` contacts the EmbedLabs licensing
  service at www.embedlabs.cn. After activation, nesting works offline during the licensed period.
- **Trial details:** the trial form asks for your email and your company or studio name. See
  [PRIVACY.md](PRIVACY.md).
- **Claude:** what you type and what the tools return are part of your conversation with Claude, and
  are handled under your Claude settings.

## Problems and support

- **The nesting tools do not appear, or only `nest_setup` does:** check that `embedlabs-nest --version`
  works in a new terminal, then restart Claude. In Claude Code, `/mcp` shows the server's state.
- **"Not licensed", or the license has expired:** run `embedlabs-nest web` and activate, then ask Claude to check again.
- **Anything else:** run `embedlabs-nest doctor` and send its output, without any codes, to
  kkwell007@gmail.com. Report security problems to the same address.

## Update or remove

- **Update the software:** `npm install -g embedlabs-nest@latest`, then restart Claude.
- **Remove the plugin:** remove it in Claude, or run `/plugin uninstall embedlabs-nest` in Claude Code.
- **Remove the software:** `npm uninstall -g embedlabs-nest`. This does not cancel a subscription. Cancel
  it in the [Creem customer portal](https://www.creem.io/portal/login).

## 中文说明

让 Claude 调用您电脑上的 EmbedLabs-Nest，把平面零件排到板材上，并导出 DXF、SVG、PDF 或 JSON。

**安装前请留意：** 本软件为**商业软件**，可免费试用 7 天，之后需要购买授权。支持 **Windows x64、Linux x64 和
macOS**（11 及以上，Apple 芯片或 Intel），不能在 WSL 或容器中激活。

1. 安装 Node.js 18 或更高版本，在终端运行 `npm install -g embedlabs-nest`。
2. 运行 `embedlabs-nest web`，领取试用、购买或恢复授权。
3. 安装本插件并重启 Claude，然后对 Claude 说“查看 EmbedLabs-Nest 授权状态”。

可以这样说：

- “把 D:\jobs\brackets 里的 DXF 零件排到 2500×1250 的板上，每种 10 件，间距 5 mm，导出 DXF。”
- “120 个 400×300 的矩形和 80 个直径 150 的圆，用 3000×1500 的板，间距 4 mm，需要几张？”
- “这个工单算五分钟，然后导出带订单号的 PDF 报告。”

试用自首次激活起 7 天，无需绑卡。之后可选月付、季付、年付（自动续费，可随时取消）或一次性买断
（含一年更新），由 Creem 收款，现价见[产品页](https://www.embedlabs.cn/nesting/)。授权绑定一台电脑和一个系统账户。

图纸留在本机，不会由本软件上传。领取试用、购买和恢复授权时会连接 www.embedlabs.cn 的授权服务，
试用需填写邮箱和公司或工作室名称，详见 [PRIVACY.md](PRIVACY.md)。导出的 DXF 是排样图形，不是加工
程序，切割前请在 CAD/CAM 中核对刀路和工艺。网页版和手机版聊天不能运行排样。
