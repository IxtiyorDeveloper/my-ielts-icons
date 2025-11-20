import * as React from "react";
import { IIconProps } from "types";

function MoonSvg(props: IIconProps) {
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
        d="M7.476 2.072c.728-.23 1.35.565.964 1.224a6.712 6.712 0 00-.938 3.385 6.667 6.667 0 006.667 6.666c.693 0 1.394-.112 2.031-.312.727-.23 1.375.566.99 1.224-1.482 2.527-4.189 4.088-7.188 4.088a8.333 8.333 0 01-8.333-8.333 8.306 8.306 0 015.807-7.942z"
        fill={props.color || "#000"}
      />
    </svg>
  );
}

export default MoonSvg;
