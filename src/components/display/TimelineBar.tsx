
import styles from './TimelineBar.module.css';

interface TimelineBarProps {
    width?: number;
    height?: number;
    percentage?: boolean;
}

const TimelineBar: React.FC<TimelineBarProps> = ({
    width = 8,
    height = 32,
    percentage = false
}) => {

    const pixel = percentage ? '%' : 'px';
    return (
        <div className={styles.timelineBar} style={{ width: `${width}px`, height: `${height}${pixel}` }}></div>
    );
};

export default TimelineBar;