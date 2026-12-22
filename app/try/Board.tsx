// Prototype for bigger type. Not for the shop: delete before merging.
import type { CSSProperties, ReactNode } from "react";
import s from "./try.module.css";
import { espresso, sections, type Row } from "../menu-data";
import { resolvePrice } from "../prices";
import { hang } from "../hang";
import featured from "../featured.json";
import NowPlaying from "../components/NowPlaying";
import Grid from "./Grid";

// The drawing's own edges inside today's picture (62,18 to 939,1107 of 1000x1125), so ink sits on the column, not its margin.
const INK = { x: 62 / 877, y: 18 / 1089, w: 1000 / 877, h: 1125 / 1089, ratio: 877 / 1089 };
const vars = (v: Record<string, number>) => v as CSSProperties;

/** A block that starts on a column and on a line of body text. */
function At({ col, line, to, children }: { col: number; line: number; to: number; children: ReactNode }) {
  return <div className={s.at} style={vars({ "--col": col, "--row": line - 1, "--span": to - col })}>{children}</div>;
}
function List({ rows, col, price, line }: { rows: Row[]; col: number; price: number; line: number }) {
  return (
    <At col={col} line={line} to={price}>
      <div className={s.list} style={vars({ "--price": price - col })}>
        {rows.map((r) => (
          <div key={r.name} className={s.item}>
            <span style={hang(r.name)}>{r.name}</span>
            <span className={s.price} style={hang(resolvePrice(r))}>{resolvePrice(r)}</span>
          </div>
        ))}
      </div>
    </At>
  );
}

export default function Board({ picture }: { picture: boolean }) {
  // Latte last, so its extras follow it and the six drinks stay one block.
  const drinks = espresso.filter((r) => r.kind === "espresso").sort((a, b) => +(a.name === "Latte") - +(b.name === "Latte"));
  const extras = espresso.filter((r) => r.kind !== "espresso");
  const [more, specialty, not] = sections.map((g) => g.filter((r) => r.kind !== "header"));
  const list = picture ? { col: 11, price: 18 } : { col: 12, price: 19 };
  const name = <div style={hang(featured.name)}>{featured.name}</div>;
  const wifi = <div style={hang("c")}>coffeetime1234</div>;
  return (
    <div className={`${s.page} ${picture ? s.three : s.two}`} data-try>
      <div className={s.drinks}>
        {drinks.map((r) => (
          <div key={r.name} className={s.drink} style={hang(r.name)}>
            <span>{r.name}</span><span className={s.drinkPrice}>{resolvePrice(r)}</span>
          </div>
        ))}
      </div>
      <List rows={extras} col={0} price={8} line={12} />
      <List rows={more} {...list} line={1} />
      <List rows={specialty} {...list} line={4} />
      <List rows={not} {...list} line={10} />
      {picture ? (
        <>
          <At col={20} line={1} to={25}><div className={s.list}>{wifi}<div className={s.ticker}><NowPlaying /></div></div></At>
          <At col={20} line={8} to={25}><div className={s.list}>{name}</div></At>
          <At col={20} line={10} to={25}>
            <div className={s.photo} style={vars({ "--ratio": INK.ratio })}>
              <img src={featured.imageUrl ?? ""} alt="" style={{ left: `${-INK.x * 100}%`, top: `${-INK.y * 100}%`, width: `${INK.w * 100}%`, height: `${INK.h * 100}%` }} />
            </div>
          </At>
        </>
      ) : (
        <>
          <At col={0} line={18} to={5}><div className={s.list}>{wifi}</div></At>
          <At col={5} line={18} to={11}><div className={`${s.list} ${s.ticker}`}><NowPlaying /></div></At>
          <At col={12} line={18} to={21}><div className={s.list}>{name}</div></At>
        </>
      )}
      <Grid />
    </div>
  );
}
