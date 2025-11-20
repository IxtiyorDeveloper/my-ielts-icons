import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const BlockSvg: FC<IIconProps> = (props) => (
  <svg
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 18}
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M12.619 15.507H5.382c-.8 0-1.447-.647-1.447-1.447V8.994c0-.8.647-1.447 1.447-1.447h7.237c.8 0 1.447.648 1.447 1.447v5.066c0 .8-.648 1.447-1.447 1.447Z"
      stroke={props.color ?? "#FCFCFD"}
      strokeWidth={1.324}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.105 7.55V5.38v0A2.895 2.895 0 0 1 9 2.483v0a2.895 2.895 0 0 1 2.895 2.895V7.55"
      stroke={props.color ?? "#FCFCFD"}
      strokeWidth={1.324}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default BlockSvg;
