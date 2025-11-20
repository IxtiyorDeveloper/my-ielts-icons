import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={props?.width ?? 20}
    height={props?.height ?? 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.001 16.668a6.667 6.667 0 1 0 0-13.333 6.667 6.667 0 0 0 0 13.333Zm0 1.667a8.333 8.333 0 1 0 0-16.667 8.333 8.333 0 0 0 0 16.667Z"
      fill={props.color ?? "#777E91"}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.001 5c.46 0 .834.373.834.833v3.822l1.839 1.84a.833.833 0 0 1-1.179 1.178l-2.083-2.084A.833.833 0 0 1 9.168 10V5.833c0-.46.373-.833.833-.833Z"
      fill={props.color ?? "#777E91"}
    />
  </svg>
);

export default SvgComponent;
