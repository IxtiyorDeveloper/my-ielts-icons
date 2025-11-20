import * as React from "react";
import { IIconProps } from "types";

function TabSupportSvg(props: IIconProps) {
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
        d="M8.336 10.02c.92-1.11 2.412-1.11 3.333 0M7.358 7.648a3.333 3.333 0 11-4.714 4.714 3.333 3.333 0 014.714-4.714"
        stroke={props.color ?? "#777E91"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.358 7.648a3.333 3.333 0 11-4.713 4.714 3.333 3.333 0 014.713-4.714"
        stroke={props.color ?? "#777E91"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.67 10.003H.835M19.17 10.003h-.834"
        stroke={props.color ?? "#777E91"}
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default TabSupportSvg;
