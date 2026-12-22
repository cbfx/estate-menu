import styles from "../menu.module.css";
import featured from "../featured.json";
import { hang } from "../hang";
import NowPlaying from "./NowPlaying";

type FeaturedData = { name?: string | null; imageUrl?: string | null };

export default function Featured() {
  const data = featured as FeaturedData;
  if (!data.imageUrl) return null;

  return (
    <div className={styles.featured}>
      <div className={`${styles.items} ${styles.wifiLabel}`}>
        <div className={styles.header} style={hang("W")}>
          Wi-Fi
        </div>
      </div>
      <div className={styles.wifi}>
        <svg
          className={styles.wifiIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2 8.5a15 15 0 0 1 20 0" />
          <path d="M5 12a10 10 0 0 1 14 0" />
          <path d="M8.5 15.5a5 5 0 0 1 7 0" />
          <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
        </svg>
        coffeetime1234
      </div>
      <NowPlaying />
      <div className={`${styles.items} ${styles.onBar}`}>
        <div className={styles.header} style={hang("On")}>
          On espresso bar:
        </div>
        <div style={hang(data.name)}>{data.name}</div>
      </div>
      <img className={styles.photo} src={data.imageUrl} alt={data.name ?? "Espresso of the day"} />
    </div>
  );
}
