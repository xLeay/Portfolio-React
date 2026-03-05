import ArrowBottom from "../icons/arrowBottom_stroke_rounded.svg?react";
import ArrowLeft from "../icons/arrowLeft_stroke_rounded.svg?react";
import ArrowRight from "../icons/arrowRight_stroke_rounded.svg?react";
import ArrowTop from "../icons/arrowTop_stroke_rounded.svg?react";

const icons = {
    ArrowBottom: ArrowBottom,
    ArrowLeft: ArrowLeft,
    ArrowRight: ArrowRight,
    ArrowTop: ArrowTop,
};

type IconName = keyof typeof icons;

interface Props {
    name: IconName;
    size?: number;
    color?: string;
}

export default function Icon({ name, size = 24, color }: Props) {
    const Component = icons[name];
    return <Component width={size} height={size} color={color} />;
}