import * as React from "react";
import { IIconProps } from "types";

const LogOutSvg = (props: IIconProps) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10 7.997H2M2.633 10.667A5.993 5.993 0 0 0 8 14a6 6 0 1 0 0-12 5.993 5.993 0 0 0-5.368 3.333"
      stroke={props.color || "#FCFCFD"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m8 6 2 2-2 2"
      stroke={props.color || "#FCFCFD"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LogOutSvg;
