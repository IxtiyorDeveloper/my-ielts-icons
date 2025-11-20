import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props?.width ?? 20}
    height={props?.height ?? 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M17.113 10.386a4.167 4.167 0 1 1-5.893 5.893 4.167 4.167 0 0 1 5.893-5.893M8.221 4.579c-.002 0-.004.001-.004.004 0 .002.002.004.004.004.003 0 .005-.002.005-.004 0-.003-.002-.004-.005-.004M6.108 4.579c-.002 0-.004.001-.004.004 0 .002.002.004.004.004.003 0 .004-.002.004-.004 0-.003-.001-.004-.004-.004M3.983 4.575c-.002 0-.004.001-.004.004 0 .002.002.004.004.004.003 0 .004-.002.004-.004 0-.003-.001-.004-.004-.004M1.668 6.667h14.167"
      stroke={props.color ?? "#B1B5C4"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.835 9.514V4.167c0-.921-.746-1.667-1.667-1.667H3.335c-.921 0-1.667.746-1.667 1.667v9.166c0 .921.746 1.667 1.667 1.667h7.015M15.342 12.158l-2.35 2.35M15.342 14.508l-2.35-2.35"
      stroke={props.color ?? "#B1B5C4"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
