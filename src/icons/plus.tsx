import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 20}
    height={props.height ?? 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#a)">
      <path
        d="M15.001 10.835h-4.166V15a.836.836 0 0 1-.834.834.836.836 0 0 1-.833-.834v-4.166H5.001A.836.836 0 0 1 4.168 10c0-.458.375-.833.833-.833h4.167V5.001c0-.458.375-.833.833-.833.459 0 .834.375.834.833v4.167H15c.459 0 .834.375.834.833a.836.836 0 0 1-.834.834Z"
        fill={props.color || "#141416"}
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h20v20H0z" />
      </clipPath>
    </defs>
  </svg>
);

export default SvgComponent;
