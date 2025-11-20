import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const DoubleArrowSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 30}
    height={props.height || 30}
    fill="none"
    viewBox="0 0 30 30"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="m16.875 20.001 5-5-5-5M8.125 21.25l6.25-6.25-6.25-6.25"
      stroke={props.color || "#70D088"}
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default DoubleArrowSvg;
