import Phaser from "phaser";
import { zeichnenUndErratenManifest } from "../manifest.js";
import {
  ZeichnenUndErratenRenderer,
  type ZeichnenUndErratenRenderState
} from "./ZeichnenUndErratenRenderer.js";
import { renderRoundScreens } from "./roundScreens.js";
import { bindPlatformTheme } from "./platformTheme.js";

type SupportedLanguage = "de" | "en" | "es" | "fr" | "pt-BR";

interface HostAppStateLike {
  room?: {
    language?: SupportedLanguage;
    pausedBy?: unknown;
  } | null;
  game?: {
    phase?: string;
    roundNumber?: number;
    message?: string;
    state?: unknown;
  } | null;
}

interface HostClientLike {
  subscribe(listener: (state: HostAppStateLike) => void): () => void;
}

export class ZeichnenUndErratenHostScene extends Phaser.Scene {
  private unsubscribe?: () => void;

  constructor() {
    super(zeichnenUndErratenManifest.hostView);
  }

  create(): void {
    bindPlatformTheme(this.registry);
    const client = this.registry.get("hostClient") as HostClientLike;
    const renderer = new ZeichnenUndErratenRenderer(this);

    let latestState: HostAppStateLike | undefined;
    const render = (state: HostAppStateLike) => {
      latestState = state;
      // Intro and result screens belong to this game, not the platform.
      if (renderRoundScreens(this, state)) {
        renderer.setVisible(false);
        renderer.resetStrokes();
        return;
      }

      const gameState = (state.game?.state as ZeichnenUndErratenRenderState | undefined) ?? {};
      const language = state.room?.language ?? "de";
      const roundKey = `${state.game?.roundNumber ?? 0}:${state.game?.phase ?? ""}`;
      const skipTimerUpdate = Boolean(state.room?.pausedBy) && renderer.hasTimerText();

      renderer.render(gameState, language, roundKey, skipTimerUpdate);
    };
    this.unsubscribe = client.subscribe(render);
    const timer = this.time.addEvent({
      delay: 1_000,
      loop: true,
      callback: () => {
        if (latestState?.room?.pausedBy) return;
        if (latestState?.game?.phase === "playing" && latestState.game.state) {
          renderer.updateTimer(
            (latestState.game.state as ZeichnenUndErratenRenderState | undefined) ?? {}
          );
        }
      }
    });
    const onResize = () => {
      if (latestState) render(latestState);
    };
    this.scale.on(Phaser.Scale.Events.RESIZE, onResize);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, onResize);
      timer.remove(false);
      this.unsubscribe?.();
      this.unsubscribe = undefined;
      renderer.destroy();
    });
  }
}

export const hostGame = {
  id: zeichnenUndErratenManifest.id,
  displayName: zeichnenUndErratenManifest.displayName,
  sceneKey: zeichnenUndErratenManifest.hostView,
  scene: ZeichnenUndErratenHostScene
} as const;
