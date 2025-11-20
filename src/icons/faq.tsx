import * as React from "react";
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={25}
    fill="none"
    viewBox="0 0 26 25"
    {...props}
  >
    <circle
      cx={13}
      cy={12.996}
      r={9.004}
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
    <path
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10.684 10.682a2.181 2.181 0 0 1 2.215-1.686 2.137 2.137 0 0 1 2.25 2c0 1.505-2.15 2.001-2.15 3.002"
    />
    <path
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.123 16.75a.125.125 0 1 1-.125-.125"
    />
    <path
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12.998 16.625c.07 0 .125.056.125.125"
    />
  </svg>
);
export default SvgComponent;
