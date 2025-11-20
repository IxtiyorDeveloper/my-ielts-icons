import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ReadingSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={18}
    viewBox="0 0 19 18"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#000"}
      d="m9.668 15.176 6.75-.964V2.984l-6.512.93a1.688 1.688 0 0 1-.477 0l-6.511-.93v11.228l6.75.964ZM3.077 1.871l6.511.93a.563.563 0 0 0 .16 0l6.511-.93a1.125 1.125 0 0 1 1.284 1.113v11.228a1.125 1.125 0 0 1-.966 1.114l-6.83.975a.563.563 0 0 1-.159 0l-6.829-.975a1.125 1.125 0 0 1-.966-1.114V2.984a1.125 1.125 0 0 1 1.284-1.113Z"
    />
    <path
      fill={props.color || "#000"}
      d="M9.105 3.375h1.125V15.75H9.105V3.375Z"
    />
  </svg>
);

export default ReadingSvg;
