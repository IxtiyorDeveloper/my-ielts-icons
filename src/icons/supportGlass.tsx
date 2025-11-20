import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={props.width ?? 24}
    height={props.height ?? 24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10 12.015c1.105-1.333 2.895-1.333 4 0"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.828 9.172a4 4 0 1 1-5.656 5.656 4 4 0 0 1 5.656-5.656M20.828 9.172a4 4 0 1 1-5.656 5.656 4 4 0 0 1 5.656-5.656M2 12H1M23 12h-1"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
