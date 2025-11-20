import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const PenaltySvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 18}
    fill="none"
    viewBox="0 0 18 18"
    {...props}
  >
    <path
      fill={props.color || "#404446"}
      d="M9 0C4.041 0 0 4.041 0 9s4.041 9 9 9 9-4.041 9-9-4.041-9-9-9Zm-.734 5.786c0-.368.275-.735.734-.735.459 0 .734.275.734.735V9.46a.725.725 0 0 1-.734.735c-.459 0-.734-.276-.734-.735V5.786ZM9 13.133c-.459 0-.918-.46-.918-.918 0-.46.459-.92.918-.92s.918.46.918.919-.459.919-.918.919Z"
    />
  </svg>
);
export default PenaltySvg;
