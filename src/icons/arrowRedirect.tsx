import * as React from "react";
import { IIconProps } from "types";

const ArrowRedirectSvg = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 24}
    height={props.height || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#141416"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="m16.95 7.055-9.9 9.9M10.004 7.008l6.95.049.05 6.95"
    />
  </svg>
);

export default ArrowRedirectSvg;
