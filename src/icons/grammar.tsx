import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const GrammarSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 17}
    height={props.height || 16}
    viewBox="0 0 17 16"
    fill="none"
    {...props}
  >
    <g fill={props.color || "#000"} clipPath="url(#a)">
      <path d="M12.5 9.5h-3v1h3v-1ZM15.5 7.5h-6v1h6v-1ZM15.5 5.5h-6v1h6v-1ZM7.5 10.5v-1H5v-1H4v1H1.5v1h4.107A4.296 4.296 0 0 1 4.5 12.489a4.637 4.637 0 0 1-.723-.989h-1.11c.255.61.618 1.169 1.073 1.648A7.328 7.328 0 0 1 2 14.063l.351.937a8.209 8.209 0 0 0 2.145-1.168c.656.494 1.381.888 2.153 1.168L7 14.063a7.333 7.333 0 0 1-1.739-.913 5.157 5.157 0 0 0 1.365-2.65H7.5ZM6.083 6.5h1.083L4.876 1H3.792L1.5 6.5h1.083L3 5.5h2.667l.416 1Zm-2.666-2 .916-2.2.917 2.2H3.417Z" />
    </g>
    <defs>
      <clipPath id="a">
        <path fill={props.color || "#fff"} d="M.5 0h16v16H.5z" />
      </clipPath>
    </defs>
  </svg>
);

export default GrammarSvg;
