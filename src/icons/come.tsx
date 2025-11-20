import * as React from "react";
import { IIconProps } from "types";

const ComeSvg = (props: IIconProps) => (
  <svg
    width={props.width ?? 26}
    height={props.height ?? 26}
    viewBox="0 0 26 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx={13} cy={13} r={13} fill="#45B36B" />
    <path
      d="m18.2 9.424-7.15 7.15-3.25-3.25"
      stroke="#FCFCFD"
      strokeWidth={1.95}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ComeSvg;
