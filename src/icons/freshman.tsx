import * as React from "react";
import { FC } from "react";
import { IIconProps } from "../types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={17}
    viewBox="0 0 24 17"
    fill="none"
    {...props}
  >
    <path
      fill="#FA791D"
      d="M8.65 7.368A4.735 4.735 0 0 1 7.25 4c0-1.316.536-2.508 1.4-3.368a3.75 3.75 0 1 0 0 6.736Z"
    />
    <path
      fill="#FA791D"
      d="M8.25 4a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Z"
    />
    <path
      fill="#FA791D"
      d="M15.35.632c.865.86 1.4 2.052 1.4 3.368a4.735 4.735 0 0 1-1.4 3.368 3.75 3.75 0 1 0 0-6.736ZM5.25 13A3.75 3.75 0 0 1 9 9.25h6a3.75 3.75 0 1 1 0 7.5H9A3.75 3.75 0 0 1 5.25 13Z"
    />
    <path
      fill="#FA791D"
      d="M.25 12A3.75 3.75 0 0 1 4 8.25h5a4.75 4.75 0 0 0-3.873 7.5H4A3.75 3.75 0 0 1 .25 12ZM19.75 13a4.728 4.728 0 0 1-.877 2.75H20a3.75 3.75 0 1 0 0-7.5h-5A4.75 4.75 0 0 1 19.75 13Z"
    />
  </svg>
);
export default SvgComponent;
