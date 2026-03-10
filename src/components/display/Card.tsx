

import styles from './Card.module.css';

interface CardProps {
    onClick?: () => void;
    padding?: string;
    paddingInline?: string;
    paddingBlock?: string;
    height?: string;
    width?: string;
    aspectRatio?: string;
    children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
    onClick,
    padding,
    paddingInline,
    paddingBlock,
    height,
    width,
    aspectRatio,
    children,
}) => {
    return (
        <div 
            className={styles.card}
            onClick={onClick}
            style={{
                padding,
                paddingInline,
                paddingBlock,
                height,
                width,
                aspectRatio,
            }}>
            {children}
        </div>
    );
};

export default Card;