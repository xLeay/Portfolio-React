import ArrowBottom from "../icons/arrowBottom_stroke_rounded.svg?react";
import ArrowLeft from "../icons/arrowLeft_stroke_rounded.svg?react";
import ArrowRight from "../icons/arrowRight_stroke_rounded.svg?react";
import ArrowTop from "../icons/arrowTop_stroke_rounded.svg?react";
import At from "../icons/at_stroke_rounded.svg?react";
import Download from "../icons/download_stroke_rounded.svg?react";

const icons = {
    ArrowBottom: ArrowBottom,
    ArrowLeft: ArrowLeft,
    ArrowRight: ArrowRight,
    ArrowTop: ArrowTop,
    At: At,
    Download: Download,
};

type IconName = keyof typeof icons;

interface Props {
    name: IconName;
    size?: number;
    color?: string;
}

export default function Icon({ name, size = 24, color }: Props) {
    const Component = icons[name];
    return <Component width={size} height={size} color={color} style={{ display: 'flex' }} />;
}