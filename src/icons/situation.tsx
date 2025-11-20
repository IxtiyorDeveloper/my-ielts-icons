import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const Situation: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill='none'
    viewBox='0 0 20 20'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M7.5 11.838c-2.91.4-5 1.477-5 2.746 0 1.61 3.357 2.916 7.5 2.916s7.5-1.305 7.5-2.916c0-1.27-2.09-2.345-5-2.746M9.999 14.167V7.5M11.768 3.232a2.5 2.5 0 1 1-3.536 3.536 2.5 2.5 0 0 1 3.536-3.536'
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

export default Situation;
