import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ChevronDownSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 12}
    height={props.height || 12}
    fill="none"
    viewBox="0 0 12 12"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="m4 5 2 2 2-2"
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ChevronDownSvg;
