import styles from  './card.module.css';

export function Card(props) {
    return (
        <div className={styles.card}>
            {props.name}
        </div>
    )
    }