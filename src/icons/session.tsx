import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 17}
    height={props.height || 17}
    viewBox="0 0 17 17"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M2 8.001h7.336M7.336 6.004l2 2-2 2.002"
    />
    <path
      stroke={props.color || "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M4 6.095V4.937c0-.636.45-1.183 1.072-1.307l7.337-1.605a1.431 1.431 0 0 1 1.595 1.445v9.204a1.334 1.334 0 0 1-1.56 1.315l-7.336-1.262A1.334 1.334 0 0 1 4 11.412V9.986"
    />
  </svg>
);
export default SvgComponent;
