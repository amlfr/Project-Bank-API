import styles from './FeatureItem.module.css';

interface FeatureItemProps {
    svg: string;
    title: number;
    text: string;
}

const FeatureItem = ({svg, title, text}: FeatureItemProps) => (
   <div className={styles.featureItemContainer}>
    <img className={styles.featureItemIcon} src={svg}></img>
    <div className={styles.featureItemTextContainer}>
        <h2 className={styles.featureItemTitle}>
            {title}
        </h2>
        <p className={styles.featureItemText}>
            {text}
        </p>
    </div>
   </div>
);

export default FeatureItem;