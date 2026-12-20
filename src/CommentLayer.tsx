import React, { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "@vibe/core";
import { CloseSmall } from "@vibe/icons";
import cx from "classnames";
import { CommentPin, createCommentPin, labelFromElement } from "./commentPins";
import styles from "./CommentLayer.module.scss";

type CommentLayerProps = {
  pins: CommentPin[];
  commentMode: boolean;
  activePinId: string | null;
  onPinsChange: (pins: CommentPin[]) => void;
  onActivePinChange: (id: string | null) => void;
};

export default function CommentLayer({
  pins,
  commentMode,
  activePinId,
  onPinsChange,
  onActivePinChange,
}: CommentLayerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");
  const highlightRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => clearHighlight(highlightRef);
  }, []);

  useEffect(() => {
    if (!activePinId) {
      setDraft("");
      return;
    }
    const pin = pins.find(item => item.id === activePinId);
    setDraft(pin?.text ?? "");
  }, [activePinId, pins]);

  const placePin = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!commentMode) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const rect = overlay.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    // Peek through the overlay to label the marked element.
    overlay.style.pointerEvents = "none";
    const under = document.elementFromPoint(event.clientX, event.clientY);
    overlay.style.pointerEvents = "auto";

    clearHighlight(highlightRef);
    if (under instanceof HTMLElement) {
      under.classList.add(styles.elementHighlight);
      highlightRef.current = under;
      window.setTimeout(() => clearHighlight(highlightRef), 1200);
    }

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const pin = createCommentPin({
      x,
      y,
      label: labelFromElement(under),
      text: "",
    });
    onPinsChange([...pins, pin]);
    onActivePinChange(pin.id);
  };

  const updateActive = (text: string) => {
    if (!activePinId) return;
    onPinsChange(
      pins.map(pin => (pin.id === activePinId ? { ...pin, text } : pin))
    );
  };

  const removePin = (id: string) => {
    onPinsChange(pins.filter(pin => pin.id !== id));
    if (activePinId === id) onActivePinChange(null);
  };

  const toggleResolved = (id: string) => {
    onPinsChange(
      pins.map(pin =>
        pin.id === id ? { ...pin, resolved: !pin.resolved } : pin
      )
    );
  };

  const activePin = pins.find(pin => pin.id === activePinId) ?? null;
  const activeIndex = activePin
    ? pins.findIndex(pin => pin.id === activePin.id) + 1
    : 0;

  return (
    <div
      ref={overlayRef}
      className={cx(styles.overlay, {
        [styles.overlayCommentMode]: commentMode,
      })}
      onClick={placePin}
      aria-hidden={!commentMode && pins.length === 0}
    >
      {pins.map((pin, index) => {
        const number = index + 1;
        const isActive = pin.id === activePinId;
        return (
          <button
            key={pin.id}
            type="button"
            className={cx(styles.pin, {
              [styles.pinActive]: isActive,
              [styles.pinResolved]: pin.resolved,
            })}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            aria-label={`Comment ${number}: ${pin.label}`}
            onClick={event => {
              event.stopPropagation();
              onActivePinChange(isActive ? null : pin.id);
            }}
          >
            {number}
          </button>
        );
      })}

      {activePin ? (
        <div
          className={styles.bubble}
          style={{
            left: `${Math.min(activePin.x, 72)}%`,
            top: `${Math.min(activePin.y + 2, 78)}%`,
          }}
          onClick={event => event.stopPropagation()}
          role="dialog"
          aria-label={`Comment on ${activePin.label}`}
        >
          <div className={styles.bubbleHeader}>
            <div className={styles.bubbleMeta}>
              <span className={styles.bubbleNumber}>{activeIndex}</span>
              <span className={styles.bubbleLabel}>{activePin.label}</span>
            </div>
            <IconButton
              icon={CloseSmall}
              size="xs"
              kind="tertiary"
              aria-label="Close comment"
              onClick={() => onActivePinChange(null)}
            />
          </div>
          <textarea
            className={styles.bubbleInput}
            rows={3}
            autoFocus
            placeholder="Leave a comment…"
            value={draft}
            onChange={event => {
              setDraft(event.target.value);
              updateActive(event.target.value);
            }}
          />
          <div className={styles.bubbleActions}>
            <Button
              kind="tertiary"
              size="xs"
              onClick={() => toggleResolved(activePin.id)}
            >
              {activePin.resolved ? "Reopen" : "Resolve"}
            </Button>
            <Button
              kind="tertiary"
              size="xs"
              onClick={() => removePin(activePin.id)}
            >
              Delete
            </Button>
            <Button
              kind="primary"
              size="xs"
              onClick={() => onActivePinChange(null)}
            >
              Done
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function clearHighlight(ref: React.MutableRefObject<HTMLElement | null>) {
  if (ref.current) {
    ref.current.classList.remove(styles.elementHighlight);
    ref.current = null;
  }
}
