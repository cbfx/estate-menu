// Prototype for bigger type. Not for the shop: delete before merging.
import type { CSSProperties, ReactNode } from "react";
import s from "./try.module.css";
import { espresso, sections, type Row } from "../menu-data";
import { resolvePrice } from "../prices";
import { hang } from "../hang";
import featured from "../featured.json";
import NowPlaying from "../components/NowPlaying";
import Grid from "./Grid";

// Where every column starts, in 25ths of the grid.
const DRINK = { name: 0, price: 8 };
const LIST = { name: 11, price: 18 };
const SIDE = 20;

// The drawing's own edges inside today's picture (62,18 to 939,1107 of 1000x1125), so ink sits on the column, not its margin.
const INK = { x: 62 / 877, y: 18 / 1089, w: 1000 / 877, h: 1125 / 1089, ratio: 877 / 1089 };

/** The underline starts on the column with the ink, not at the letter's side bearing. */
function Title({ children }: { children: string }) {
  const { marginLeft } = hang(children);
  return <div className={s.header} style={{ "--hang": marginLeft } as CSSProperties}>{children}</div>;
}
/** A block that starts on a column and at the top of a row. */
function At({ col, row, to, children }: { col: number; row: number; to: number; children: ReactNode }) {
  return <div className={s.at} style={{ "--col": col, "--row": row - 1, "--span": to - col } as CSSProperties}>{children}</div>;
}
function List({ rows, name, price, row }: { rows: Row[]; name: number; price: number; row: number }) {
  return (
    <At col={name} row={row} to={price + 2}>
      <div className={s.list} style={{ "--price": price - name } as CSSProperties}>
        {rows.map((r) =>
          r.kind === "header" ? (
            <Title key={r.name}>{r.name}</Title>
          ) : (
            <div key={r.name} className={s.item}><span style={hang(r.name)}>{r.name}</span><span className={s.price} style={hang(resolvePrice(r))}>{resolvePrice(r)}</span></div>
          ),
        )}
      </div>
    </At>
  );
}

export default function Try() {
  const drinks = espresso.filter((r) => r.kind === "espresso");
  const extras = espresso.filter((r) => r.kind !== "espresso");
  const rows = [1, 2, 3, 4, 5, 9]; // Latte's extras fill 6 to 8
  const [more, specialty, not] = sections;
  return (
    <div className={s.page} data-try>
      {drinks.map((r, i) => (
        <At key={r.name} col={DRINK.name} row={rows[i]} to={LIST.name}>
          <div className={s.drink} style={hang(r.name)}>{r.name}</div>
          <div className={`${s.list} ${s.drinkPrice}`} style={{ "--price": DRINK.price, ...hang(resolvePrice(r)) } as CSSProperties}>{resolvePrice(r)}</div>
        </At>
      ))}
      <List rows={extras} {...DRINK} row={6} />
      <List rows={more} {...LIST} row={1} />
      <List rows={specialty} {...LIST} row={3} />
      <List rows={not} {...LIST} row={6} />
      <At col={SIDE} row={1} to={25}>
        <div className={s.list}><Title>Wi-Fi</Title><div style={hang("c")}>coffeetime1234</div><div className={s.ticker}><NowPlaying /></div></div>
      </At>
      <At col={SIDE} row={4} to={25}>
        <div className={s.list}><Title>On espresso bar:</Title><div style={hang(featured.name)}>{featured.name}</div></div>
      </At>
      <At col={SIDE} row={6} to={25}>
        <div className={s.photo} style={{ "--ratio": INK.ratio } as CSSProperties}>
          <img src={featured.imageUrl ?? ""} alt="" style={{ left: `${-INK.x * 100}%`, top: `${-INK.y * 100}%`, width: `${INK.w * 100}%`, height: `${INK.h * 100}%` }} />
        </div>
      </At>
      <Grid />
    </div>
  );
}
