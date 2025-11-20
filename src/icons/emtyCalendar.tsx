import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 22}
    height={props.height ?? 22}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.249 3.496v2.501M14.753 3.496v2.501M3.496 8.917h15.006"
      stroke={props?.color ?? "#353945"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x={3.496}
      y={4.746}
      width={15.006}
      height={13.756}
      rx={3}
      stroke={props?.color ?? "#353945"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
