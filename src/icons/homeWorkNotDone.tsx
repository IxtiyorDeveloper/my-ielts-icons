import * as React from "react";
import { IIconProps } from "types";

function HomeWorkNotDoneSvg(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 20}
      height={props.height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M17.5 7.08h-15M9.167 4.787l-.005.005.005.004.004-.004-.004-.005M7.085 4.787l-.005.005.005.004.004-.004-.004-.005M4.999 4.787l-.004.005.004.004.004-.004-.004-.005"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.333 17.5H5A2.5 2.5 0 012.5 15V5A2.5 2.5 0 015 2.5h10A2.5 2.5 0 0117.5 5v4.167"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        clipRule="evenodd"
        d="M10.832 12.075v4.214a.419.419 0 00.417.414 5.54 5.54 0 012.916.794c.88-.53 1.89-.805 2.917-.794a.421.421 0 00.417-.415v-4.206a.417.417 0 00-.427-.418 5.96 5.96 0 00-2.907.787 5.963 5.963 0 00-2.91-.787.41.41 0 00-.423.41v0z"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.167 12.453v5.048"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default HomeWorkNotDoneSvg;
