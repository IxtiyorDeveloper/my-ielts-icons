import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";

const ArrowRightSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 14}
    height={props.height || 14}
    fill="none"
    viewBox="0 0 14 14"
    {...props}
  >
    <path
      stroke={props.color || bgColors.brilliance}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9.5 6h-7M7 8.5 9.5 6M7 3.5 9.5 6"
    />
  </svg>
);

export default ArrowRightSvg;
