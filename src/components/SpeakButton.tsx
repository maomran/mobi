import { SpeakerIcon } from "./Icons";

interface Props {
  onClick: (e: React.MouseEvent) => void;
  active?: boolean;
  size?: number;
  label?: string;
}

export function SpeakButton({ onClick, active, size = 20, label = "Listen" }: Props) {
  return (
    <button
      className={"speak-button" + (active ? " speak-button--active" : "")}
      onClick={(e) => {
        e.stopPropagation();
        onClick(e);
      }}
      onPointerDown={(e) => e.stopPropagation()}
      aria-label={label}
    >
      <SpeakerIcon size={size} />
    </button>
  );
}
