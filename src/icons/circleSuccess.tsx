import * as React from "react";
import { IIconProps } from "types";

const CircleSuccess = (props: IIconProps) => (
  <svg
    width={props.width ?? 16}
    height={props.height ?? 16}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx={8} cy={8} r={8} fill="#45B36B" />
    <path
      d="m11.2 5.803-4.4 4.4-2-2"
      stroke="#FCFCFD"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CircleSuccess;
