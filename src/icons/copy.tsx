import * as React from "react";
import { IIconProps } from "types";

function CopySvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 14}
      height={props.height || 14}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        x={4.08594}
        y={4.08203}
        width={8.17007}
        height={8.17007}
        rx={1.4}
        stroke={props.color || "#777E91"}
        strokeWidth={1.05}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.084 9.918H2.917A1.167 1.167 0 011.75 8.751V2.915c0-.644.523-1.167 1.167-1.167h5.836c.645 0 1.167.523 1.167 1.167v1.167"
        stroke={props.color || "#777E91"}
        strokeWidth={1.05}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default CopySvg;
