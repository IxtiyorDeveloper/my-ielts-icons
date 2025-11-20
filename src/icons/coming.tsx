import * as React from "react";
import { IIconProps } from "types";

const ComingSvg = (props: IIconProps) => (
  <svg
    width={props.width || 18}
    height={props.height || 18}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 18"
    {...props}
  >
    <path
      d="M7.488 5.632H9l1.179-.718a.724.724 0 0 1 1.063.39l1.668 5.002 2.345 3.127a1.303 1.303 0 0 1-1.042 2.085h-2.845a2.891 2.891 0 0 1-2.12-.923L3.063 7.939a2.172 2.172 0 0 1 .178-3.125L5.721 2.69a.84.84 0 0 1 1.385.637v2.305H9M2.484 12.983h1.448M6.104 15.514h-3.62"
      stroke={props.color || "#353945"}
      strokeWidth={1.303}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.19 13.347h-3.637a2.158 2.158 0 0 1-1.588-.691L2.96 5.113M9.727 9.736l2.827-.49M9 7.917l2.942-.509"
      stroke={props.color || "#353945"}
      strokeWidth={1.303}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ComingSvg;
