import * as React from "react";
import { IIconProps } from "types";

function TabTeacherSvg(props: IIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props?.width ?? 20}
      height={props?.height ?? 20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <path
        d="M17.502 16.666H4.163c-.92 0-1.667-.746-1.667-1.667V13.33c0-.92.747-1.667 1.667-1.667h13.34"
        stroke={props.color ?? "#23262F"}
        strokeWidth={1.66667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.672 14.164H5"
        stroke={props.color ?? "#23262F"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        clipRule="evenodd"
        d="M6.067 8.33a2.501 2.501 0 100-5.002 2.501 2.501 0 000 5.002zM13.93 8.33a2.501 2.501 0 100-5.002 2.501 2.501 0 000 5.002z"
        stroke={props.color ?? "#23262F"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.57 5.821a1.787 1.787 0 012.859 0"
        stroke={props.color ?? "#23262F"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.496 5.823h1.071"
        stroke={props.color ?? "#23262F"}
        strokeWidth={1.66667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.43 5.823H17.5"
        stroke={props.color ?? "#23262F"}
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default TabTeacherSvg;
