import * as React from "react";
import { IIconProps } from "types";

function IncomingCallSvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 19}
      height={props.height || 19}
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.13 11.873a12.634 12.634 0 01-2.637-3.81.75.75 0 01.166-.826l.819-.82c.67-.67.67-1.62.085-2.205L4.39 3.039a2 2 0 00-2.828 0l-.652.65C.169 4.432-.14 5.5.06 6.56c.494 2.614 2.012 5.475 4.46 7.924 2.45 2.449 5.31 3.967 7.924 4.46 1.06.2 2.128-.108 2.87-.85l.65-.65a2 2 0 000-2.828l-1.173-1.173a1.5 1.5 0 00-2.12 0l-.903.904a.749.749 0 01-.828.166 12.678 12.678 0 01-3.81-2.64z"
        fill={props.color || "#FCFCFD"}
      />
      <path
        d="M12 1v6h6M18 1l-6 6"
        fill={props.color || "#FCFCFD"}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default IncomingCallSvg;
