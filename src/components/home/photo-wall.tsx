import Image from "next/image";

// Three columns drifting up and down. Each column's list is rendered twice so
// the CSS loop (translate by -50%) is seamless.
const columns = [
  ["seamless-ball", "figaro-chain-2", "lobster-lock-2", "snake-chain-2", "rudraksh-cap"],
  ["box-chain-2", "ear-push", "ball-chain-2", "fish-lock", "tb-gol-chain-2"],
  ["spring-lock", "anchor-chain-2", "ashtpelu-2", "curb-chain-2", "ear-hook-rawa-spring-2"],
];

/** Decorative moving wall of product photos for the hero (hidden from screen readers). */
export function PhotoWall() {
  return (
    <div
      aria-hidden="true"
      data-reveal
      className="photo-wall relative grid h-150 grid-cols-3 gap-3.5 overflow-hidden max-[860px]:h-110"
    >
      {columns.map((column, columnIndex) => (
        <ul key={columnIndex} className="photo-wall-col m-0 flex list-none flex-col gap-3.5 p-0">
          {[...column, ...column].map((name, index) => (
            <li
              key={`${name}-${index.toString()}`}
              className="relative flex-none overflow-hidden rounded-lg border bg-muted even:aspect-square odd:aspect-4/5"
            >
              <Image
                src={`/images/showcase/${name}.webp`}
                alt=""
                fill
                // Above the fold: load the first copies straight away.
                priority={columnIndex === 1 && index < 2}
                sizes="(min-width: 901px) 15vw, 30vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
