import Phaser from "phaser";
import { tokens, tokenColor } from "./platformTheme.js";

type SupportedLanguage = "de" | "en" | "es" | "fr" | "pt-BR";

/**
 * This screen is chrome, not artwork.
 *
 * There is no painted background here — a drawing board and a guess
 * list, all of them surfaces. They used to be fixed dark slate while the text
 * on top already read the room's tokens, which in the light theme produced dark
 * ink on a dark panel. Surfaces and ink now come from the same place, so the
 * whole screen follows the room.
 */
const hostTheme = {
  titleFont: "Arial, Helvetica, sans-serif",
  bodyFont: "Arial, Helvetica, sans-serif"
} as const;

interface DrawingPoint {
  x: number;
  y: number;
}

interface DrawingStroke {
  id: string;
  color: string;
  points: DrawingPoint[];
}

interface GuessEntry {
  playerName: string;
  guess: string;
  correct: boolean;
}

export interface ZeichnenUndErratenRenderState {
  gameScores?: Array<{ playerId: string; playerName: string; total: number; delta: number }>;
  drawerName?: string;
  maskedWord?: string;
  finishAt?: number | null;
  canvasAspectRatio?: number;
  revealedWord?: string;
  strokes?: DrawingStroke[];
  guesses?: GuessEntry[];
  winnerName?: string;
}

const LABELS = {
  de: { drawing: "Zeichnet", over: "Runde vorbei", word: "Wort", reveal: "DAS WORT WAR", points: "Zeichnen & Erraten · Punkte", guesses: "Tipps" },
  en: { drawing: "Drawing", over: "Round over", word: "Word", reveal: "THE WORD WAS", points: "Draw & Guess · Points", guesses: "Guesses" },
  es: { drawing: "Dibuja", over: "Fin de la ronda", word: "Palabra", reveal: "LA PALABRA ERA", points: "Dibuja y adivina · Puntos", guesses: "Respuestas" },
  fr: { drawing: "Dessine", over: "Fin de la manche", word: "Mot", reveal: "LE MOT ÉTAIT", points: "Dessine et devine · Points", guesses: "Propositions" },
  "pt-BR": { drawing: "Desenho", over: "Fim da rodada", word: "Palavra", reveal: "A PALAVRA ERA", points: "Desenhe e adivinhe · Pontos", guesses: "Palpites" }
} as const;

/**
 * A stroke without a colour falls back to the board's own ink, so an older
 * stroke recorded before a theme switch still contrasts with the board.
 */
function parseStrokeColor(color: string | undefined): number {
  if (!color) {
    return tokenColor((theme) => theme.color.text);
  }

  return Phaser.Display.Color.HexStringToColor(color).color;
}

function drawFullStroke(
  graphics: Phaser.GameObjects.Graphics,
  stroke: DrawingStroke,
  boardX: number,
  boardY: number,
  boardWidth: number,
  boardHeight: number
): void {
  const color = parseStrokeColor(stroke.color);

  if (stroke.points.length < 2) {
    const p = stroke.points[0];
    if (p) {
      graphics.fillStyle(color, 1);
      graphics.fillCircle(boardX + p.x * boardWidth, boardY + p.y * boardHeight, boardWidth * 0.004);
    }
    return;
  }

  graphics.lineStyle(boardWidth * 0.008, color, 1);
  graphics.beginPath();
  stroke.points.forEach((point, index) => {
    const x = boardX + point.x * boardWidth;
    const y = boardY + point.y * boardHeight;
    if (index === 0) {
      graphics.moveTo(x, y);
    } else {
      graphics.lineTo(x, y);
    }
  });
  graphics.strokePath();
}

export class ZeichnenUndErratenRenderer {
  private readonly scene: Phaser.Scene;
  private readonly boardBg: Phaser.GameObjects.Rectangle;
  private readonly graphics: Phaser.GameObjects.Graphics;
  private readonly drawerText: Phaser.GameObjects.Text;
  private readonly wordText: Phaser.GameObjects.Text;
  private readonly timerText: Phaser.GameObjects.Text;
  private readonly panelBg: Phaser.GameObjects.Rectangle;
  private panelObjects: Phaser.GameObjects.Text[] = [];

  private visible = true;
  private lastBgColor = "";
  private lastLayoutKey = "";
  private lastPanelKey = "";
  private lastTimerColor = "";

  private renderedBoardKey = "";
  private renderedStrokeCount = 0;
  private renderedLastPointCount = 0;
  private renderedFirstStrokeId: string | null = null;
  private renderedLastStrokeId: string | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    const theme = tokens();
    this.boardBg = scene.add.rectangle(0, 0, 1, 1, tokenColor((t) => t.color.surfaceRaised), 1);
    this.graphics = scene.add.graphics();
    this.drawerText = scene.add.text(16, 22, "", {
      fontFamily: hostTheme.titleFont,
      fontSize: "28px",
      color: theme.color.text
    });
    this.wordText = scene.add.text(0, 24, "", {
      fontFamily: hostTheme.bodyFont,
      fontSize: "22px",
      color: theme.color.textSoft
    });
    this.timerText = scene.add.text(0, 18, "", {
      fontFamily: hostTheme.titleFont,
      fontSize: "38px",
      color: theme.color.text,
      align: "right",
      fixedWidth: 150
    });
    this.panelBg = scene.add.rectangle(0, 0, 1, 1, tokenColor((t) => t.color.surface), 0.92);
  }

  setVisible(visible: boolean): void {
    if (this.visible === visible) return;
    this.visible = visible;
    this.boardBg.setVisible(visible);
    this.graphics.setVisible(visible);
    this.drawerText.setVisible(visible);
    this.wordText.setVisible(visible);
    this.panelBg.setVisible(visible);
    if (!visible) this.timerText.setVisible(false);
    for (const obj of this.panelObjects) {
      obj.setVisible(visible);
    }
  }

  resetStrokes(): void {
    if (this.renderedStrokeCount === 0 && this.renderedBoardKey === "") return;
    this.graphics.clear();
    this.renderedBoardKey = "";
    this.renderedStrokeCount = 0;
    this.renderedLastPointCount = 0;
    this.renderedFirstStrokeId = null;
    this.renderedLastStrokeId = null;
  }

  hasTimerText(): boolean {
    return this.timerText.text.length > 0;
  }

  updateTimer(state: ZeichnenUndErratenRenderState): void {
    const reveal = state.revealedWord !== undefined;
    const remainingSeconds =
      state.finishAt === null || state.finishAt === undefined
        ? null
        : Math.max(0, Math.ceil((state.finishAt - Date.now()) / 1_000));

    if (!this.visible || reveal || remainingSeconds === null) {
      this.timerText.setVisible(false);
      return;
    }

    const label = `${Math.floor(remainingSeconds / 60)}:${String(remainingSeconds % 60).padStart(2, "0")}`;
    this.timerText.setVisible(true);
    if (this.timerText.text !== label) {
      this.timerText.setText(label);
    }

    const theme = tokens();
    const color = remainingSeconds <= 10 ? theme.color.danger : theme.color.text;
    if (this.lastTimerColor !== color) {
      this.lastTimerColor = color;
      this.timerText.setColor(color);
    }
  }

  render(
    state: ZeichnenUndErratenRenderState,
    language?: SupportedLanguage,
    roundKey = "",
    skipTimerUpdate = false
  ): void {
    this.setVisible(true);
    const theme = tokens();
    if (this.lastBgColor !== theme.color.background) {
      this.lastBgColor = theme.color.background;
      this.scene.cameras.main.setBackgroundColor(theme.color.background);
    }

    const words = LABELS[language ?? "de"];
    const width = this.scene.scale.width;
    const height = this.scene.scale.height;
    const pad = 16;
    const gap = 16;
    const headerHeight = 54;
    const reveal = state.revealedWord !== undefined;
    const panelWidth = reveal ? Math.min(520, width * 0.4) : Math.min(324, width * 0.25);
    const availableWidth = Math.max(1, width - pad * 2 - gap - panelWidth);
    const boardAspect = Math.max(0.4, Math.min(2.5, state.canvasAspectRatio ?? 4 / 3));
    const availableHeight = Math.max(1, height - pad * 2 - headerHeight - gap);
    const boardWidth = Math.min(availableWidth, availableHeight * boardAspect);
    const boardHeight = boardWidth / boardAspect;
    const boardX = pad + (availableWidth - boardWidth) / 2;
    const boardY = pad + headerHeight + gap;
    const panelX = width - pad - panelWidth;
    const panelHeight = reveal ? availableHeight : boardHeight;

    const themeKey = `${theme.color.background}:${theme.color.surface}:${theme.color.surfaceRaised}:${theme.color.lineStrong}:${theme.color.text}:${theme.color.textSoft}:${theme.color.success}`;
    const layoutKey = `${width}:${height}:${reveal ? 1 : 0}:${boardAspect.toFixed(4)}:${themeKey}`;

    if (layoutKey !== this.lastLayoutKey) {
      this.lastLayoutKey = layoutKey;
      const line = tokenColor((t) => t.color.lineStrong);
      this.boardBg
        .setPosition(boardX + boardWidth / 2, boardY + boardHeight / 2)
        .setSize(boardWidth, boardHeight)
        .setFillStyle(tokenColor((t) => t.color.surfaceRaised), 1)
        .setStrokeStyle(3, line, 0.9);
      this.panelBg
        .setPosition(panelX + panelWidth / 2, boardY + panelHeight / 2)
        .setSize(panelWidth, panelHeight)
        .setFillStyle(tokenColor((t) => t.color.surface), 0.92)
        .setStrokeStyle(2, line, 0.9);
      this.drawerText.setPosition(pad, pad + 6).setColor(theme.color.text);
      this.wordText.setPosition(width * 0.53, pad + 8).setColor(theme.color.textSoft);
      this.timerText.setPosition(width - pad - 150, pad + 2);
      this.lastTimerColor = "";
    }

    const nextDrawerText = `${words.drawing}: ${state.drawerName ?? "-"}`;
    if (this.drawerText.text !== nextDrawerText) {
      this.drawerText.setText(nextDrawerText);
    }

    const nextWordText = reveal ? words.over : `${words.word}: ${state.maskedWord ?? ""}`;
    if (this.wordText.text !== nextWordText) {
      this.wordText.setText(nextWordText);
    }

    if (!skipTimerUpdate) {
      this.updateTimer(state);
    }

    this.renderStrokes(state.strokes ?? [], boardX, boardY, boardWidth, boardHeight, `${roundKey}:${layoutKey}`);
    this.renderPanel(state, words, reveal, panelX, panelWidth, boardY, boardHeight, panelHeight, layoutKey, language ?? "de");
  }

  private renderStrokes(
    strokes: DrawingStroke[],
    boardX: number,
    boardY: number,
    boardWidth: number,
    boardHeight: number,
    boardKey: string
  ): void {
    const prevStroke = this.renderedStrokeCount > 0 ? strokes[this.renderedStrokeCount - 1] : undefined;
    const needsFullRedraw =
      boardKey !== this.renderedBoardKey ||
      strokes.length < this.renderedStrokeCount ||
      (this.renderedStrokeCount > 0 &&
        (strokes[0]?.id !== this.renderedFirstStrokeId ||
          !prevStroke ||
          prevStroke.id !== this.renderedLastStrokeId ||
          prevStroke.points.length < this.renderedLastPointCount));

    if (needsFullRedraw) {
      this.graphics.clear();
      this.renderedBoardKey = boardKey;
      for (const stroke of strokes) {
        drawFullStroke(this.graphics, stroke, boardX, boardY, boardWidth, boardHeight);
      }
      this.renderedStrokeCount = strokes.length;
      this.renderedFirstStrokeId = strokes[0]?.id ?? null;
      this.renderedLastStrokeId = strokes[strokes.length - 1]?.id ?? null;
      this.renderedLastPointCount = strokes[strokes.length - 1]?.points.length ?? 0;
      return;
    }

    if (
      prevStroke &&
      prevStroke.points.length > this.renderedLastPointCount &&
      prevStroke.points.length >= 2
    ) {
      const startIndex = Math.max(0, this.renderedLastPointCount - 1);
      if (startIndex < prevStroke.points.length - 1) {
        this.graphics.lineStyle(boardWidth * 0.008, parseStrokeColor(prevStroke.color), 1);
        this.graphics.beginPath();
        for (let index = startIndex; index < prevStroke.points.length; index += 1) {
          const point = prevStroke.points[index]!;
          const x = boardX + point.x * boardWidth;
          const y = boardY + point.y * boardHeight;
          if (index === startIndex) {
            this.graphics.moveTo(x, y);
          } else {
            this.graphics.lineTo(x, y);
          }
        }
        this.graphics.strokePath();
      }
    }

    for (let index = this.renderedStrokeCount; index < strokes.length; index += 1) {
      drawFullStroke(this.graphics, strokes[index]!, boardX, boardY, boardWidth, boardHeight);
    }

    this.renderedStrokeCount = strokes.length;
    this.renderedFirstStrokeId = strokes[0]?.id ?? null;
    this.renderedLastStrokeId = strokes[strokes.length - 1]?.id ?? null;
    this.renderedLastPointCount = strokes[strokes.length - 1]?.points.length ?? 0;
  }

  private clearPanelObjects(): void {
    for (const obj of this.panelObjects) {
      obj.destroy();
    }
    this.panelObjects = [];
  }

  private renderPanel(
    state: ZeichnenUndErratenRenderState,
    words: (typeof LABELS)[SupportedLanguage],
    reveal: boolean,
    panelX: number,
    panelWidth: number,
    boardY: number,
    boardHeight: number,
    panelHeight: number,
    layoutKey: string,
    language: SupportedLanguage
  ): void {
    const guessCount = Math.max(1, Math.min(9, Math.floor((boardHeight - 62) / 58)));
    const guesses = (state.guesses ?? []).slice(-guessCount).reverse();
    const panelKey = reveal
      ? `reveal:${language}:${layoutKey}:${state.revealedWord ?? ""}:${(state.gameScores ?? [])
          .map((e) => `${e.playerId}:${e.playerName}:${e.total}:${e.delta}`)
          .join("|")}`
      : `guesses:${language}:${layoutKey}:${guesses
          .map((g) => `${g.playerName}:${g.guess}:${g.correct ? 1 : 0}`)
          .join("|")}`;

    if (panelKey === this.lastPanelKey) return;
    this.lastPanelKey = panelKey;
    this.clearPanelObjects();

    const theme = tokens();
    if (reveal) {
      this.panelObjects.push(
        this.scene.add.text(panelX + 16, boardY + 12, words.reveal, {
          fontFamily: hostTheme.bodyFont,
          fontSize: "14px",
          color: theme.color.textSoft
        })
      );
      const word = this.scene.add.text(panelX + 16, boardY + 36, state.revealedWord ?? "", {
        fontFamily: hostTheme.titleFont,
        fontSize: "36px",
        fontStyle: "bold",
        color: theme.color.success,
        wordWrap: { width: panelWidth - 32 }
      });
      let wordFontSize = 36;
      while ((word.height > 84 || word.width > panelWidth - 32) && wordFontSize > 20) {
        wordFontSize -= 2;
        word.setFontSize(wordFontSize);
      }
      this.panelObjects.push(
        word,
        this.scene.add.text(panelX + 16, boardY + 132, words.points, {
          fontFamily: hostTheme.bodyFont,
          fontSize: "18px",
          color: theme.color.text
        })
      );
      const scores = [...(state.gameScores ?? [])].sort((a, b) => b.total - a.total);
      const columns = scores.length > 10 ? 2 : 1;
      const rows = Math.max(1, Math.ceil(scores.length / columns));
      const columnGap = columns === 2 ? 18 : 0;
      const columnWidth = (panelWidth - 32 - columnGap) / columns;
      // Leave the lower corner clear for the platform's fullscreen/host controls.
      const rowHeight = Math.min(44, (panelHeight - 286) / rows);
      const fontSize = Math.max(12, Math.min(21, rowHeight - 10));
      scores.forEach((entry, index) => {
        const x = panelX + 16 + Math.floor(index / rows) * (columnWidth + columnGap);
        const y = boardY + 166 + (index % rows) * rowHeight;
        this.panelObjects.push(
          this.scene.add.text(x, y, entry.playerName, {
            fontFamily: hostTheme.bodyFont,
            fontSize: `${fontSize}px`,
            color: entry.delta > 0 ? theme.color.success : theme.color.text,
            wordWrap: { width: columnWidth - 88 },
            maxLines: 1
          }),
          this.scene.add.text(
            x + columnWidth - 80,
            y,
            `${entry.total}${entry.delta > 0 ? ` (+${entry.delta})` : ""}`,
            {
              fontFamily: hostTheme.titleFont,
              fontSize: `${Math.max(12, fontSize - 2)}px`,
              color: theme.color.text,
              fixedWidth: 76,
              align: "right"
            }
          )
        );
      });
      return;
    }

    this.panelObjects.push(
      this.scene.add.text(panelX + 14, boardY + 12, words.guesses, {
        fontFamily: hostTheme.titleFont,
        fontSize: "26px",
        color: theme.color.text
      })
    );

    guesses.forEach((entry, index) => {
      this.panelObjects.push(
        this.scene.add.text(panelX + 14, boardY + 50 + index * 58, `${entry.playerName}: ${entry.guess}`, {
          fontFamily: hostTheme.bodyFont,
          fontSize: "21px",
          wordWrap: { width: panelWidth - 28 },
          maxLines: 2,
          color: entry.correct ? theme.color.success : theme.color.textSoft
        })
      );
    });
  }

  destroy(): void {
    this.clearPanelObjects();
    this.boardBg.destroy();
    this.graphics.destroy();
    this.drawerText.destroy();
    this.wordText.destroy();
    this.timerText.destroy();
    this.panelBg.destroy();
  }
}
