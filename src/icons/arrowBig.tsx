import * as React from "react";
import { IIconProps } from "types";

function ArrowBig(props: IIconProps) {
  return (
    <svg
      width={props.width || 40}
      height={props.height || 40}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23.484 12.11a1.667 1.667 0 012.355.094l5.384 5.833c.59.639.59 1.623 0 2.261l-5.384 5.834a1.667 1.667 0 01-2.45-2.261l2.803-3.036H10a1.667 1.667 0 010-3.334h16.193l-2.803-3.036a1.667 1.667 0 01.095-2.355z"
        fill="#B1B5C4"
      />
    </svg>
  );
}

export default ArrowBig;
