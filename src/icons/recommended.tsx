import * as React from "react"
import {IIconProps} from "types";

const RecommendedSvg = (props: IIconProps) => (
  <svg
    width={props.width||22}
    height={props.height||22}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2.746 10.998h10.088M10.083 8.242l2.751 2.751-2.751 2.752"
      stroke={props.color||"#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.497 8.368V6.775c0-.874.618-1.626 1.475-1.798l10.087-2.206a1.968 1.968 0 0 1 2.194 1.986v12.655a1.834 1.834 0 0 1-2.145 1.809L7.02 17.486a1.834 1.834 0 0 1-1.523-1.809v-1.96"
      stroke={props.color||"#323232"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default RecommendedSvg