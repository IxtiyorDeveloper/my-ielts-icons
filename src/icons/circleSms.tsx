import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 20}
    height={props.height ?? 20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17.5 9.406c0 3.783-3.373 6.819-7.5 6.819a8.244 8.244 0 0 1-1.557-.15M5.5 14.852c-1.817-1.242-3-3.21-3-5.446M5.498 14.852 5.5 17.53"
    />
    <path
      stroke={props.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M2.5 9.407C2.5 5.625 5.873 2.59 10 2.59s7.5 3.036 7.5 6.818M8.442 16.074 5.5 17.533"
    />
    <path
      stroke={props.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.148 9.433a.208.208 0 1 1-.295.295.208.208 0 0 1 .295-.295M13.48 9.433a.208.208 0 1 1-.294.295.208.208 0 0 1 .294-.295M6.814 9.433a.208.208 0 1 1-.295.295.208.208 0 0 1 .295-.295"
    />
  </svg>
);
export default SvgComponent;
