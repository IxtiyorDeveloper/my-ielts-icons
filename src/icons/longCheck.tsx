import * as React from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 24}
    height={props.height || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <circle cx={12} cy={12} r={12} fill={props.bgColor || "#FCFCFD"} />
    <circle
      cx={12}
      cy={12}
      r={11}
      fill={props.bgColor || bgColors.midori}
      className="bgCircle"
    />
    <path
      fill={props.color || "#FCFCFD"}
      d="M16.677 8a.679.679 0 0 0-.479.184l-5.805 5.73c-.17.168-.343.137-.478-.062l-1.997-2.947a.69.69 0 0 0-.937-.184c-.305.201-.39.62-.186.921l1.996 2.947c.602.886 1.773.998 2.54.245l5.824-5.709a.667.667 0 0 0 0-.941.68.68 0 0 0-.478-.184Z"
    />
  </svg>
);
export default SvgComponent;
