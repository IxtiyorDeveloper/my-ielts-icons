import * as React from "react";
import { IIconProps } from "types";

function ForgottenAttendanceSvg(props: IIconProps) {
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
        d="M4.597 3.305L2.89 5.009l-.829-.826M4.583 8.328l-2.501 2.499M2.082 8.328l2.499 2.501M4.597 14.148L2.89 15.852l-.829-.826"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        clipRule="evenodd"
        d="M13.336 14.256v-9.68c0-1.15.933-2.084 2.084-2.084v0c1.151 0 2.084.933 2.084 2.084v9.68a2.78 2.78 0 01-.555 1.668l-.973 1.297a.695.695 0 01-1.112 0l-.972-1.297a2.78 2.78 0 01-.556-1.668v0z"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 4.159h2.501M7.5 9.58h2.501M7.5 14.995h2.501M13.336 6.659h4.168"
        stroke={props.color ?? "#323232"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default ForgottenAttendanceSvg;
