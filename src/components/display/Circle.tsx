
interface CircleProps {
    size?: number;
    color?: string;
}

const Circle = ({
    size = 16,
    color = 'var(--text-primary)'
}: CircleProps) => {
    return (
        <div className="circle" style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            borderRadius: '50%'
        }}></div>
    );
};

export default Circle;