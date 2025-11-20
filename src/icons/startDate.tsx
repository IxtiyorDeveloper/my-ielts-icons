import * as React from "react";
import { IIconProps } from "types";

const StartDateSvg = (props: IIconProps) => (
  <svg
    width={18}
    height={18}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 22 22"
    {...props}
  >
    <circle
        cx={16.042}
        cy={15.125}
        r={4.125}
        stroke={props.color || "#353945"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    />
    <path
        d="M6.417 9.161h3.667M6.875 1.828v2.75M15.125 1.828v2.75M9.167 18.328H5.5a2.75 2.75 0 0 1-2.75-2.75V5.953a2.75 2.75 0 0 1 2.75-2.75h11a2.75 2.75 0 0 1 2.75 2.75v2.292M6.417 12.833h.917M15.943 13.734v1.608l1.267.773"
        stroke={props.color || "#353945"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    />
  </svg>
);

export default StartDateSvg;
