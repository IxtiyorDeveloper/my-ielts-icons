import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const RadarSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2.497A7.503 7.503 0 0 1 17.505 10M7.5 2.937C4.586 3.967 2.496 6.735 2.496 10A7.503 7.503 0 0 0 10 17.503c3.265 0 6.032-2.09 7.062-5.002"
      stroke={props.color || textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 4.998A5.002 5.002 0 0 1 15.004 10M10 7.499a2.5 2.5 0 0 1 2.502 2.5M10 9.958a.042.042 0 0 0 0 .084.042.042 0 0 0 0-.084"
      stroke={props.color || textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default RadarSvg;
