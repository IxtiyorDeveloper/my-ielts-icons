import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const PrinterSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 22}
    height={props.height || 22}
    fill="none"
    viewBox="0 0 22 22"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6.418 7.333V3.667c0-.506.41-.917.917-.917h7.333c.506 0 .917.41.917.917v3.666M6.417 15.586H4.583a1.833 1.833 0 0 1-1.833-1.833V9.169c0-1.013.82-1.833 1.833-1.833h12.834c1.013 0 1.833.82 1.833 1.833v4.584c0 1.012-.82 1.833-1.833 1.833h-1.834"
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M6.418 12.648h9.167v5.684c0 .506-.411.916-.917.916H7.335a.917.917 0 0 1-.917-.916v-5.684Z"
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.418 10.083h.917"
      stroke={props.color || "#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default PrinterSvg;
