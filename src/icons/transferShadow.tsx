import * as React from "react";
import { IIconProps } from "types";

function TransferShadowSvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        clipRule="evenodd"
        d="M8.4 10.86c-2.76 0-5.217.955-6.4 3.565v-.8C2 9.65 4.904 7.26 8.4 7.26V5.534a.71.71 0 011.17-.54l4.28 3.627a.707.707 0 01.018 1.064l-4.28 3.873a.71.71 0 01-1.188-.524V10.86z"
        stroke={props.color || "#777E91"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.71 13.303l4.068-3.68a.671.671 0 00-.017-1.013l-4.068-3.446"
        stroke={props.color || "#777E91"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default TransferShadowSvg;
