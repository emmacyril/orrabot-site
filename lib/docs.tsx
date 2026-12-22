import type { ReactNode } from "react";

export type Doc = { slug: string; title: string; summary: string; body: ReactNode };

const K = ({ children }: { children: ReactNode }) => <kbd>{children}</kbd>;

export const DOCS: Doc[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary: "Install OrraBot, set up your organisation and create your first bot.",
    body: (
      <>
        <h2>1. Install</h2>
        <ul>
          <li><b>macOS:</b> open the .dmg and drag OrraBot to Applications. If macOS says it could not verify OrraBot, open <b>System Settings → Privacy &amp; Security</b>, choose <b>Open Anyway</b> and confirm (on macOS 14 and earlier: right-click the app and choose <b>Open</b>).</li>
          <li><b>Windows:</b> run the setup .exe. If SmartScreen shows “unknown publisher”, choose <b>More info → Run anyway</b>.</li>
          <li><b>Linux:</b> install the .deb on Ubuntu/Debian, or run the .AppImage on other distributions.</li>
        </ul>
        <p>Get the installers from the <a href="/download">download page</a>.</p>
        <h2>2. First run</h2>
        <ol>
          <li>On <b>Welcome to OrraBot</b>, choose <b>Connect Praxiom</b>, paste your Praxiom API key and press <b>Connect</b> (see <a href="/docs/ai-providers">AI providers</a>). <b>Other ways to connect</b> shows more AIs. <b>Set up later</b> skips this step.</li>
          <li>OrraBot asks what your company or team is called. Type the name and press <b>Continue</b>, or choose <b>Name it later</b>.</li>
          <li>You land in a chat with OrraBot, your Chief of Staff. Tell it what you need.</li>
        </ol>
        <h2>3. Name your organisation</h2>
        <p>An organisation is a separate workspace for one company, client or department, with its own bots, Chief of Staff, channels, memory, AI logins and API keys. Until you name it, your first one is called “My organisation”. Rename it from the menu bar: <b>Organisations → Rename Current Organisation…</b></p>
        <p>To add another, choose <b>Organisations → New Organisation…</b> (<K>⌘⇧O</K> / <K>Ctrl+Shift+O</K>), enter the <b>Organisation or company name</b>, then pick <b>Open</b> or <b>Stay here</b>.</p>
        <h2>4. Create more bots</h2>
        <p>Press the + button at the top of the sidebar and choose <b>New bot</b> (<K>⌘N</K> / <K>Ctrl+N</K>). OrraBot makes the bot straight away and opens its chat. Say what you need, and the bot sets itself up for the job. For a ready-made team, choose <b>Templates</b> in the same menu.</p>
      </>
    ),
  },
  {
    slug: "ai-providers",
    title: "AI providers",
    summary: "Praxiom is built in. Turn on other providers when you need them.",
    body: (
      <>
        <h2>Praxiom (default)</h2>
        <p>Praxiom is OrraBot’s AI provider, and new bots start on it.</p>
        <ol>
          <li>Get an API key at <a href="https://cloud.praxiomai.io">cloud.praxiomai.io</a>.</li>
          <li>In the <b>Connect Praxiom</b> card (on the welcome screen, or in <b>Settings → AI</b>), paste it into <b>Praxiom API key</b> and press <b>Connect</b>. OrraBot checks the key with Praxiom before saving it.</li>
        </ol>
        <h2>Other AI providers</h2>
        <p>The <b>Other AI providers</b> switch is off by default. Turn it on in <b>Settings → AI</b>, or at the bottom of the model picker, to also use Claude, Codex, DeepSeek, local models or your own provider. Bots already using another engine keep it.</p>
        <h2>Add a provider</h2>
        <p>With the switch on, choose <b>Add AI provider</b> in the model picker or in <b>Settings → AI</b>. Pick a <b>Provider</b>:</p>
        <ul>
          <li><b>Ollama (on this computer)</b></li>
          <li><b>LM Studio (on this computer)</b></li>
          <li><b>DeepSeek</b></li>
          <li><b>Custom (any OpenAI-compatible endpoint)</b></li>
        </ul>
        <p>Check the <b>Endpoint (API base URL)</b>, paste the <b>API key</b> (local models don’t need one) and choose a <b>Model</b> (<b>Load models</b> lists them). Press <b>Test connection</b>. When you see “Connected — the model answered.”, press <b>Add provider</b>. It then shows under <b>Your AI providers</b>. Keys are kept on this computer.</p>
        <p className="tip">Running a local model? Start Ollama, LM Studio or a similar server first, then reopen the model picker.</p>
        <h2>Other keys</h2>
        <p>Keys for voices, computers, apps and helpers are in <b>Settings → AI → Other services</b>.</p>
      </>
    ),
  },
  {
    slug: "bots-and-groups",
    title: "Bots and group chats",
    summary: "Organise bots, pick a Chief of Staff and bring bots together in group chats.",
    body: (
      <>
        <h2>The sidebar</h2>
        <p>Bots are listed like contacts under <b>Pinned</b>, <b>Group chats</b>, <b>Bot threads</b> and <b>Bots</b>. The + button at the top of the sidebar has <b>New bot</b>, <b>New group chat</b>, <b>Add department</b> and <b>Templates</b>. <b>Connect apps</b> sits at the bottom of the sidebar (it says <b>Apps</b> once an app is connected). Click your picture at the bottom for <b>Automations</b>, <b>Team map</b>, <b>Settings</b> and, once you have some, <b>Archived bots</b>.</p>
        <p className="tip">Turn on <b>Advanced mode</b> at the bottom of Settings to see more tools in the sidebar and every setting.</p>
        <h2>Bot actions</h2>
        <p>Right-click a bot for <b>Pin</b>, <b>Move to department</b>, <b>Mark as unread</b>, <b>New thread</b>, <b>Rename</b> and <b>Archive</b>. <b>More</b> has <b>Edit profile</b>, <b>Make Chief of Staff</b> and <b>Duplicate</b>. Archived bots stay under <b>Archived bots</b>, where you can <b>Restore</b> them.</p>
        <h2>Chief of Staff</h2>
        <p>The Chief of Staff is the bot with the crown. At first it is OrraBot. It hands out work to the other bots and follows up. To pick another bot, right-click it and choose <b>More → Make Chief of Staff</b>. You can’t choose it when that bot’s AI can’t lead other bots.</p>
        <h2>Group chats</h2>
        <p>Press + and choose <b>New group chat</b>. Type a <b>Group name</b> (for example “Product launch”), pick the bots and press <b>Create group chat</b>. You need at least one bot first.</p>
        <h2>Departments</h2>
        <p>Group bots into sections with <b>Add department</b> in the + menu, or right-click a bot and choose <b>Move to department → New department…</b>. To reorder sections, select a section heading and press <K>⌥↑</K>/<K>⌥↓</K> (<K>Alt</K> on Windows and Linux).</p>
      </>
    ),
  },
  {
    slug: "automations",
    title: "Automations",
    summary: "Schedules and app triggers that start work without you.",
    body: (
      <>
        <p>Click your picture at the bottom of the sidebar and choose <b>Automations</b>. Use <b>Show as</b> to see them as a <b>List</b> or a <b>Calendar</b>.</p>
        <h2>Make one</h2>
        <ol>
          <li>Press <b>New</b>.</li>
          <li>Under <b>What should happen?</b>, say it in your own words, for example “every morning at 9, send me a summary of my inbox”.</li>
          <li>Pick a bot in <b>Who should do it?</b> and press <b>Set it up</b>. The bot sets it up in its chat.</li>
        </ol>
        <p>To fill it in yourself, choose <b>Set it up yourself</b>, pick <b>On a schedule</b>, <b>When something happens in an app</b> or <b>When another app sends something</b>, and press <b>Continue</b>.</p>
        <h2>Schedules</h2>
        <p>Choose <b>When</b> and <b>Who does it</b>, tell the bot what to do each time, and press <b>Save</b>. <b>More options</b> lets you make it a <b>Call</b> that brings several bots together, choose where results go (<b>Post results to</b>), and, for a repeating one, what happens <b>If the previous run is still working</b>: <b>Skip this occurrence</b> or <b>Queue one run</b>.</p>
        <h2>Runs</h2>
        <p>Click an automation to see its <b>Recent runs</b>. From there you can <b>Run now</b>, <b>Pause</b>, <b>Edit</b> or <b>Delete</b> it. At the bottom of the page, turn on <b>Keep this computer awake for scheduled automations</b> so they run on time.</p>
        <h2>When another app sends something (webhooks)</h2>
        <ol>
          <li>Press <b>New</b>, choose <b>Set it up yourself</b>, then <b>When another app sends something</b> and <b>Continue</b>.</li>
          <li>Choose <b>Who should do it?</b>, fill in <b>What should it do?</b> and press <b>Set it up</b>.</li>
          <li>Under <b>Paste this address into the other app</b>, press <b>Copy address</b> and paste it into the other app. Each time that app sends something, your bot does what you asked.</li>
        </ol>
        <p>Apps that can’t use the full address can send the secret as an <code>Authorization: Bearer …</code> header. You’ll find it under <b>More</b>, in <b>Show secret / settings</b>. <b>Replace address</b> makes a new address, and the old one stops working. In the editor, <b>More</b> also lets you choose where it runs, which kinds of request it accepts, and how many it handles at once.</p>
        <p className="tip">Keep OrraBot open so it can receive.</p>
      </>
    ),
  },
  {
    slug: "mcp-servers",
    title: "MCP servers",
    summary: "Give bots extra tools by connecting MCP servers.",
    body: (
      <>
        <p>Open <b>Connect apps</b> (or <b>Apps</b>) at the bottom of the sidebar, choose <b>MCP servers</b>, then <b>Add server</b>.</p>
        <ol>
          <li>Paste the server’s link, or the setup command or <code>{`{"mcpServers": {…}}`}</code> block you were given. OrraBot reads it and says what it is ready to add.</li>
          <li>To fill it in by hand, open <b>Edit details</b> and choose:
            <ul>
              <li><b>Connect to a URL</b>: enter a <b>Server name</b> and the <b>Server URL</b>, and pick <b>Streamable HTTP (most servers)</b> or <b>SSE (older servers)</b>. Put keys in <b>Headers</b> (for example Authorization, with Bearer and your key), never in the address.</li>
              <li><b>Run a command</b>: enter a <b>Server name</b>, the <b>Executable command</b>, <b>Arguments · one per line</b> and any <b>Environment variables</b>.</li>
            </ul>
          </li>
          <li>Press <b>Add</b>.</li>
        </ol>
        <p>OrraBot tests a new server and turns it on once it answers. If the server needs you to sign in, your browser opens for it. Press <b>Test</b> to check a server again. No restart is needed.</p>
        <h2>Per bot</h2>
        <p>Every server that is on is available to every bot by default. To limit a bot, click its name at the top of the chat to open its panel, open <b>Bot settings</b> and choose <b>Apps it can use</b>. Each MCP server has its own switch. In Advanced mode it’s under <b>Access → MCP servers</b>, where <b>Use every enabled server</b> returns the bot to the default.</p>
      </>
    ),
  },
  {
    slug: "connected-apps",
    title: "Connected apps",
    summary: "Connect Gmail, Slack, Notion and hundreds more through Composio.",
    body: (
      <>
        <p>Connected apps let bots use the tools your organisation already has. They run through your own free Composio account; each organisation uses its own key.</p>
        <ol>
          <li>Create a free account at <a href="https://composio.dev">composio.dev</a>.</li>
          <li>Copy a key: a project key (starts with <code>ak_</code>) from the project’s API keys page, or a Composio Connect key (starts with <code>ck_</code>) from <b>Sessions &amp; API Key</b>.</li>
          <li>In OrraBot, open <b>Connect apps</b> at the bottom of the sidebar. On <b>Turn on connected apps</b>, paste the key and press <b>Save</b>.</li>
        </ol>
        <p>You can also enter or change it in <b>Settings → AI → Other services</b>, under <b>Composio key</b>. The key is kept for this organisation only.</p>
        <p className="tip">“Composio did not accept that key”? Check you copied the whole key, including the <code>ak_</code> or <code>ck_</code> prefix.</p>
      </>
    ),
  },
  {
    slug: "google",
    title: "Google",
    summary: "Connect Gmail, Calendar, Drive and more through Google’s own MCP servers.",
    body: (
      <>
        <p>The <b>Google</b> card in <b>Apps</b> connects your bots to Google’s own MCP servers: Gmail, Calendar, Drive, Docs, Sheets, Slides, Tasks, Chat and Contacts, each with its own switch. You sign in to Google once, and every service you turn on uses that sign-in.</p>
        <h2>Set up your own Google app</h2>
        <p>Google needs an app (an OAuth client) in your own Google Cloud project.</p>
        <ol>
          <li>Open the <a href="https://console.cloud.google.com/">Google Cloud console</a> and create a project.</li>
          <li>In <b>APIs &amp; Services → Library</b>, turn on the MCP API of each service you want, such as <b>Gmail MCP API</b>, and the service’s own API, such as <b>Gmail API</b>.</li>
          <li>In <b>APIs &amp; Services → OAuth consent screen</b>, choose the <b>Personal</b> user type. Only your own Google account can sign in, and the sign-in doesn’t run out after 7 days. (For someone else’s account, choose <b>External</b> and add them as a test user; Google then ends sign-ins after 7 days.)</li>
          <li>In <b>APIs &amp; Services → Credentials</b>, create an <b>OAuth client ID</b> of type <b>Desktop app</b> and tick <b>Use this client for an AI-powered agent</b>. Google refuses requests from a client without it.</li>
          <li>Paste the client ID and secret into the Google card and choose <b>Save and connect</b>.</li>
        </ol>
        <p>The secret stays on your computer and is never shown again. To change apps, choose <b>Change Google app</b>; you then sign in again.</p>
        <p className="tip">Signed in, but the bots’ requests are refused? The client is missing <b>Use this client for an AI-powered agent</b>. Tick it in Google Cloud (or create a new client), paste the ID and secret again and connect.</p>
        <h2>Limits</h2>
        <ul>
          <li>One Google account at a time. To switch, disconnect and connect again.</li>
          <li>Google limits how many requests each Cloud project makes per day, shared by every bot using your app.</li>
          <li>Sending in Google Chat may need a Chat app set up in the same project.</li>
        </ul>
        <p>Google’s own guide: <a href="https://developers.google.com/workspace/guides/configure-mcp-servers">Configure the Google MCP servers</a>.</p>
      </>
    ),
  },
  {
    slug: "phone-and-remote-access",
    title: "Phone and remote access",
    summary: "Pair your phone or another computer, and reach your bots from anywhere.",
    body: (
      <>
        <p>Everything about phones and other computers is in <b>Settings → Devices</b>.</p>
        <h2>Pair a phone</h2>
        <ol>
          <li>Install the OrraBot app on your phone (Android: from the <a href="/download">download page</a>).</li>
          <li>On the desktop, open <b>Settings → Devices</b>, choose <b>Add a device</b>, then <b>Phone</b>.</li>
          <li>Choose how your phone will reach this computer (see below) and press <b>Turn on and show code</b>.</li>
          <li>Scan the code from inside the OrraBot app, not the phone’s camera. You can also type the code shown under <b>Or type this code in the app</b>, or use <b>Copy link</b>. An encrypted code has nothing to type.</li>
        </ol>
        <p>A code works once, until the time shown under it. If it runs out, choose <b>Create a new code</b>.</p>
        <h2>How your phone reaches this computer</h2>
        <ul>
          <li><b>Same Wi-Fi</b>: the phone and the computer are on the same network.</li>
          <li><b>Private network</b>: both are on your Tailscale network.</li>
          <li><b>Anywhere, through OrraBot</b>: works from any network. It needs a free OrraBot sign-in on this computer; press <b>Sign in</b> when you pair. It is end-to-end encrypted, so only your phone and this computer can read it.</li>
        </ul>
        <p>Turn on <b>Keep this computer awake</b> so your bots stay reachable while you’re away.</p>
        <h2>Control another computer</h2>
        <p>Both computers need OrraBot and Tailscale, signed in to the same Tailscale account.</p>
        <ol>
          <li>On the computer you want to open, go to <b>Settings → Devices</b>, choose <b>Add a device</b>, then <b>Computer</b> and <b>Open this computer elsewhere</b>. Follow the steps until it shows a link.</li>
          <li>On the other computer, choose <b>Add a device</b>, then <b>Computer</b> and <b>Connect to another</b>. Paste the link into <b>Link or address</b> and press <b>Connect</b>.</li>
        </ol>
      </>
    ),
  },
  {
    slug: "backups",
    title: "Backups",
    summary: "Export and restore a full, password-protected backup.",
    body: (
      <>
        <p>Backups are in <b>Settings → Import &amp; export</b>.</p>
        <h2>Export</h2>
        <ol>
          <li>Under <b>Take things out</b>, find <b>Export full backup</b> and press <b>Export…</b>.</li>
          <li>Set a <b>Backup password</b> of at least 12 characters and type it again in <b>Confirm backup password</b>. The password cannot be recovered, so store it safely.</li>
          <li>Press <b>Export…</b> and save the encrypted <code>.ombbackup</code> file.</li>
        </ol>
        <p>A backup has your bots, conversations, instructions, local files and non-secret settings, plus drafts and preferences. It does not have saved account credentials and connections, sign-ins to other AI apps, or the disks of remote desktops. Reconnect these after restoring.</p>
        <h2>Import</h2>
        <ol>
          <li>Under <b>Bring things in</b>, find <b>Import backup</b>, press <b>Choose file…</b> and pick the <code>.ombbackup</code> file (up to 50 GB of data).</li>
          <li>Enter the <b>Password for this backup</b> and press <b>Validate backup</b>.</li>
          <li>Type <code>REPLACE</code> to confirm, then press <b>Replace installation</b>.</li>
          <li>When the backup is ready, press <b>Restart and restore</b>.</li>
        </ol>
        <p className="tip">Importing replaces everything; it does not merge. OrraBot keeps a safety backup of your current data first. Routines, webhooks and calendar calls arrive paused, so nothing runs by surprise.</p>
      </>
    ),
  },
  {
    slug: "keyboard-shortcuts",
    title: "Keyboard shortcuts",
    summary: "Move around OrraBot without the mouse.",
    body: (
      <>
        <p>On Windows and Linux, use <K>Ctrl</K> for <K>⌘</K> and <K>Alt</K> for <K>⌥</K>. Press <K>⌘/</K> in the app (or <K>?</K> when you’re not typing) to see the cheat sheet.</p>
        <table>
          <thead><tr><th>Shortcut</th><th>Action</th></tr></thead>
          <tbody>
            {[
              ["⌘K", "Command palette"],
              ["⌘N", "New bot"],
              ["⌘⇧N", "New thread with the selected bot"],
              ["⌘⇧O", "New organisation"],
              ["⌘1 – ⌘9", "Jump to a bot"],
              ["⌘⇧[  /  ⌘⇧]", "Previous / next bot"],
              ["⌘F", "Find in conversation"],
              ["⌘L", "Focus the chat input"],
              ["⌘\\", "Collapse or expand the sidebar"],
              ["Return", "Send message"],
              ["⇧Return", "New line"],
              ["↑", "Edit your last message (empty composer)"],
              ["Esc", "Close panel"],
              ["⌘Return", "Save group instructions"],
              ["⌥↑  /  ⌥↓", "Reorder sidebar sections"],
              ["⌘,", "Settings"],
              ["⌘/  or  ?", "Keyboard cheat sheet"],
            ].map(([k, a]) => <tr key={k}><td><K>{k}</K></td><td>{a}</td></tr>)}
          </tbody>
        </table>
      </>
    ),
  },
  {
    slug: "updates",
    title: "Updates",
    summary: "How OrraBot checks for and installs new versions.",
    body: (
      <>
        <p>OrraBot checks for a new version shortly after it starts, then every hour, and downloads it by itself.</p>
        <ul>
          <li>To check now, open <b>Settings → This app</b> and press <b>Check for updates</b> under <b>Updates</b>.</li>
          <li>When a version is ready, press <b>Restart and install</b>. On macOS and Windows you can also leave it: OrraBot installs it by itself the next time you’re away and nothing is running.</li>
          <li>Turn off <b>Install updates automatically</b> to decide yourself. Then nothing downloads or installs until you choose <b>Check for updates</b>.</li>
        </ul>
        <p>You can always install the newest version by hand from the <a href="/download">download page</a>; your bots and data are kept.</p>
      </>
    ),
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    summary: "Fixes for common problems, and how to send us diagnostics.",
    body: (
      <>
        <h2>A bot says it can’t reach its AI</h2>
        <p>Check <b>Settings → AI</b>. Make sure Praxiom is connected (or that the provider the bot uses is set up), and that the key is still valid. For local models, make sure the model server is running.</p>
        <h2>Bots stopped taking new work</h2>
        <p>The organisation may have hit its monthly budget. Check <b>Organisations → Usage This Month…</b> and raise the limit in <b>Brand, Budget and Billing…</b>.</p>
        <h2>“Permission denied” on another organisation’s files</h2>
        <p>Only one organisation is open at a time, and the others are locked on disk. Switch to that organisation first.</p>
        <h2>macOS or Windows blocks the installer</h2>
        <p>macOS: try to open OrraBot once, then open <b>System Settings → Privacy &amp; Security</b>, choose <b>Open Anyway</b> and confirm (on macOS 14 and earlier: right-click the app and choose <b>Open</b>). Windows SmartScreen: <b>More info → Run anyway</b>.</p>
        <h2>The phone won’t pair</h2>
        <p>A pairing code works once and only for a short time. If it ran out, choose <b>Create a new code</b>. On <b>Same Wi-Fi</b> both devices must be on the same network. If the network blocks that, pair again and choose <b>Anywhere, through OrraBot</b> (it needs a free OrraBot sign-in).</p>
        <h2>Webhooks don’t fire</h2>
        <p>OrraBot must be open, the automation turned on, and the address current. If you chose <b>Replace address</b>, paste the new address into the other app.</p>
        <h2>Send us diagnostics</h2>
        <p>Open <b>Settings → This app</b>. Under <b>Help</b>, next to <b>Logs and diagnostics</b>, press <b>Export diagnostics…</b>. It saves a text file with versions, which settings are on or off, and the end of the app’s logs, with secrets removed. Check the file, then attach it to a <a href="/contact?topic=bug">bug report</a>.</p>
        <h2>Where your data lives</h2>
        <p>Bots, chats, schedules and memory are stored per organisation under <code>~/.orrabot/orgs/</code>. Make a <a href="/docs/backups">backup</a> before moving or resetting anything.</p>
      </>
    ),
  },
];

export const findDoc = (slug: string) => DOCS.find((d) => d.slug === slug);
