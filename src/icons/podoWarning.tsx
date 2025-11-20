import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    {...props}
  >
    <path
      fill={props.color || bgColors.primary}
      d="M.086.082h19.833v19.833H.086z"
    />
    <path
      fill={props.color || bgColors.primary}
      fillRule="evenodd"
      d="M12.222 3.931c-.913-1.827-3.521-1.827-4.435 0l-4.956 9.916c-.824 1.649.375 3.588 2.218 3.588h9.911c1.843 0 3.042-1.94 2.218-3.587L12.222 3.93ZM9.178 7.518a.826.826 0 1 1 1.653 0v3.306a.826.826 0 0 1-1.653 0V7.518Zm0 5.785a.826.826 0 1 1 1.653 0 .826.826 0 0 1-1.653 0Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
