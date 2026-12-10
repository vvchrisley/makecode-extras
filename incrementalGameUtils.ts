/**
 * Utilities for incremental games.
 * Aims to mimic the built-in score variable with support
 * for higher numbers.
 */
namespace incremental {
    /** Displays score in the upper right of the screen */
    class ScoreCard extends TextSprite {
        constructor() {
            super("", info.backgroundColor(), info.fontColor(), 
            8, 1, info.borderColor(), 1, 0, 0)
            this.y = 5
        }

        draw(text: string) {
            this.setText(text)
            this.x = screen.width + 1 - this.width/2
        }
    }

    let currentScore = 0
    let scoreCard: ScoreCard

    /** Set the score */
    export function setScore(value: number) {
        currentScore = value
        if (!scoreCard) {
            scoreCard = new ScoreCard()
        }
        scoreCard.draw(formatNumber(value))
    }

    /** Change score by the given amount */
    export function changeScoreBy(value: number) {
        setScore(currentScore + value)
    }

    /** Get the current score */
    export function score(): number {
        return currentScore
    }

    /** Convert a large number to text,
     *  e.g. 99999 becomes "99.99K" */
    export function formatNumber(value: number): string {
        if (value > 1e32) {
            return "Infinity"
        } else if (value >= 1e12) {
            return (Math.trunc(value / 1e10) / 100) + "T"
        } else if (value >= 1e9) {
            return (Math.trunc(value / 1e7) / 100) + "B"
        } else if (value >= 1e6) {
            return (Math.trunc(value / 1e4) / 100) + "M"
        } else if (value >= 1000) {
            return (Math.trunc(value / 10) / 100) + "K"
        }
        return convertToText(value)
    }
}
