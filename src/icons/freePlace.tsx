import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 9.164a7.5 7.5 0 0 1 15 0c0 2.522-1.508 4.66-3.246 6.166l-2.868 2.485c-.795.69-1.977.69-2.772 0L5.746 15.33C4.008 13.824 2.5 11.686 2.5 9.164Zm5.244 1.423 1.667 1.666a.833.833 0 0 0 1.178 0l1.667-1.666a.833.833 0 1 0-1.179-1.179l-.244.244V6.664a.833.833 0 0 0-1.666 0v2.988l-.244-.244a.833.833 0 1 0-1.179 1.179Z"
      fill={props?.color ?? "#B1B5C4"}
    />
  </svg>
);

export default SvgComponent;
