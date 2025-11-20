import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M5.602 6.726H6.92l.219-1.312M10.852 6.726H9.508l.218-1.312"
    />
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="m9.508 6.727-.425 2.55H6.496l.425-2.55h2.587Z"
      clipRule="evenodd"
    />
    <path
      stroke={props?.color ?? "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.09}
      d="M5.152 9.277h1.344l-.218 1.312M10.4 9.277H9.083l-.219 1.312M12.355 3.882l.794-.8M3.649 12.121l-.794.8M3.862 3.667l-.8-.8M12.14 12.332l.8.8M14 8.001h1.127M.875 8.001h1.127"
    />
  </svg>
);
export default SvgComponent;
