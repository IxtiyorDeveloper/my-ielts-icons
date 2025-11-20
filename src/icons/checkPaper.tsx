import * as React from "react";
import { IIconProps } from "types";

const CheckPaper = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 22}
    height={props.height || 22}
    fill="none"
    viewBox="0 0 22 22"
    {...props}
  >
    <path
      stroke={props.color || "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M14.667 6.42H11M14.667 10.083H11M14.667 13.747H11"
    />
    <path
      stroke={props.color || "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M3.668 18.508V3.667c0-.506.41-.917.917-.917h12.833c.506 0 .917.41.917.917v14.841a.458.458 0 0 1-.664.41l-1.781-.89-2.444 1.222-2.445-1.222-2.444 1.222-2.445-1.222-1.781.891a.459.459 0 0 1-.663-.41Z"
      clipRule="evenodd"
    />
    <path
      stroke={props.color || "#323232"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7.333 6.407c-.002 0-.004.002-.004.004 0 .003.002.005.004.005.003 0 .005-.002.005-.005 0-.002-.002-.004-.005-.004M7.333 10.087c-.002 0-.004.001-.004.004s.002.005.004.005c.003 0 .005-.002.005-.005s-.002-.004-.005-.004M7.333 13.743c-.002 0-.004.002-.004.004 0 .003.002.005.004.005a.004.004 0 0 0 .005-.005c0-.002-.002-.004-.005-.004"
    />
  </svg>
);

export default CheckPaper;
