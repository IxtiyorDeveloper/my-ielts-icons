import * as React from "react";
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={15}
    height={15}
    fill="none"
    {...props}
  >
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={0.8}
      d="M5.625 8.125a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0 0s-3.75.625-3.75 4.375h7.5c0-3.75-3.75-4.375-3.75-4.375ZM9.971 3.93c.385.378.625.905.625 1.487 0 .568-.228 1.083-.596 1.458m2.047 1.194a3.736 3.736 0 0 0 1.1-2.652 3.736 3.736 0 0 0-1.105-2.656"
    />
  </svg>
);
export default SvgComponent;
