import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 26}
    height={props.height ?? 25}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7 15.997v3.001A3.001 3.001 0 0 0 10.001 22h9.004a3.001 3.001 0 0 0 3.001-3.002V6.993a3.001 3.001 0 0 0-3.001-3h-9.004a3.001 3.001 0 0 0-3.001 3v3.002"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m13 15.995 3.001-3.002-3.001-3M3.996 13h12.005"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
