import * as React from "react";
import { IIconProps } from "types";

function CallXIcon(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 24}
      height={props.height ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M8 8l8 8M16 8l-8 8"
        stroke={props.color ?? "#777E91"}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default CallXIcon;
