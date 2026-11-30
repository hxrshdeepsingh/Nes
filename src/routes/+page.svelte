
<script lang="ts">
  import { open } from "@tauri-apps/plugin-dialog";
  import { readFile } from "@tauri-apps/plugin-fs";
  import { impactFeedback } from "@tauri-apps/plugin-haptics";

  let romName = $state("");
  let status = $state("Choose an NES game to begin.");
  let loading = $state(false);

  let romUrl: string | null = null;

  async function openROM() {
    try {
      const selected = await open({
        multiple: false,
        directory: false,
        fileAccessMode: "copy",
        filters: [
          {
            name: "NES ROM",
            extensions: ["nes"]
          }
        ]
      });

      if (!selected || Array.isArray(selected)) return;

      loading = true;
      status = "Loading ROM...";

      const bytes = await readFile(selected);

      // Create a browser-compatible Blob from the ROM bytes.
      const buffer = new ArrayBuffer(bytes.byteLength);
      new Uint8Array(buffer).set(bytes);

      const blob = new Blob([buffer], {
        type: "application/octet-stream"
      });

      if (romUrl) URL.revokeObjectURL(romUrl);
      romUrl = URL.createObjectURL(blob);

      romName = selected.split(/[\\/]/).pop() ?? "NES Game";

      startEmulator();
    } catch (error) {
      console.error(error);
      status = "Could not open ROM. Check file permissions.";
      loading = false;
    }
  }

  function startEmulator() {
    const w = window as any;

    const game = document.getElementById("game");
    if (!game || !romUrl) return;

    game.replaceChildren();

    // EmulatorJS configuration
    w.EJS_player = "#game";
    w.EJS_core = "nes";
    w.EJS_gameUrl = romUrl;
    w.EJS_gameName = romName;
    w.EJS_pathtodata = new URL("data/", document.baseURI).href;
    w.EJS_startOnLoaded = true;

    const oldScript = document.getElementById("emulator-loader");
    oldScript?.remove();

    const script = document.createElement("script");
    script.id = "emulator-loader";
    script.src = new URL("data/loader.js", document.baseURI).href;

    script.onload = () => {
      loading = false;
      status = `Loading ${romName}...`;
    };

    script.onerror = () => {
      loading = false;
      status = "EmulatorJS failed to load. Check public/data/loader.js.";
    };

    document.body.appendChild(script);
  }

  async function vibrate() {
    try {
      await impactFeedback("medium");
      status = "Vibration triggered.";
    } catch (error) {
      console.error(error);
      status = "Haptic feedback unavailable on this device.";
    }
  }
</script>

<svelte:head>
  <title>NES Player</title>
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"
  />
  <meta name="theme-color" content="#101114" />
</svelte:head>

<main class="app">
  <header>
    <div class="brand">
      <div class="brand-icon">🎮</div>
      <div>
        <h1>NES Player</h1>
        <p>Offline game player</p>
      </div>
    </div>
  </header>

  <section class="game-area">
    <div id="game"></div>

    {#if !romName}
      <div class="empty-state">
        <div class="big-icon">🕹️</div>
        <h2>Ready to play?</h2>
        <p>Open an NES ROM from your device.</p>
        <button class="primary" onclick={openROM}>
          <span>＋</span> Open ROM
        </button>
      </div>
    {/if}
  </section>

  <footer>
    <div class="game-info">
      <span class="status-dot"></span>
      <span>{status}</span>
    </div>

    <div class="actions">
      <button class="secondary" onclick={openROM} disabled={loading}>
        <span>📂</span> Open ROM
      </button>

      <button class="secondary" onclick={vibrate}>
        <span>📳</span> Vibrate
      </button>
    </div>
  </footer>
</main>

<style>
  :global(*) {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
  }

  :global(html),
  :global(body),
  :global(#app) {
    width: 100%;
    height: 100%;
    min-height: 0;
    margin: 0;
    overflow: hidden;
    overscroll-behavior: none;
  }

  :global(body) {
    font-family: Inter, system-ui, sans-serif;
    background: #101114;
    color: white;
    -webkit-text-size-adjust: 100%;
  }

  :global(button) {
    font: inherit;
    touch-action: manipulation;
  }

  .app {
    width: 100%;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding:
      max(16px, env(safe-area-inset-top))
      max(16px, env(safe-area-inset-right))
      max(12px, env(safe-area-inset-bottom))
      max(16px, env(safe-area-inset-left));
    background: #101114;
  }

  header {
    flex-shrink: 0;
    padding-bottom: 18px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .brand-icon {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    background: #252830;
    border-radius: 13px;
    font-size: 23px;
  }

  h1 {
    margin: 0;
    font-size: 20px;
  }

  header p {
    margin: 3px 0 0;
    color: #9296a1;
    font-size: 12px;
  }

  .game-area {
    position: relative;
    flex: 1;
    min-height: 0;
    width: 100%;
    background: #08090b;
    border: 1px solid #292c34;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  #game {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .empty-state {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 20px;
    text-align: center;
    pointer-events: none;
  }

  .empty-state button {
    pointer-events: auto;
  }

  .big-icon {
    font-size: 58px;
    margin-bottom: 15px;
  }

  h2 {
    margin: 0;
    font-size: 22px;
  }

  .empty-state p {
    color: #9296a1;
    font-size: 14px;
    margin: 9px 0 22px;
  }

  button {
    border: 0;
    border-radius: 11px;
    padding: 13px 18px;
    font-weight: 600;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.5;
  }

  .primary {
    color: white;
    background: #e53e50;
    min-width: 160px;
  }

  footer {
    flex-shrink: 0;
    padding-top: 14px;
  }

  .game-info {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #a1a4ae;
    font-size: 12px;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin-bottom: 12px;
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #4cce8a;
    flex-shrink: 0;
  }

  .actions {
    display: flex;
    gap: 10px;
  }

  .secondary {
    flex: 1;
    background: #252830;
    color: white;
    font-size: 13px;
  }

  @media (orientation: landscape) {
    header {
      padding-bottom: 8px;
    }

    .brand-icon {
      width: 34px;
      height: 34px;
    }

    footer {
      padding-top: 8px;
    }

    .game-info {
      margin-bottom: 6px;
    }

    button {
      padding: 9px 14px;
    }
  }
</style>
