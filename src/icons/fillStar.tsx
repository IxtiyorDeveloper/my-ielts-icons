import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const FillStarSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8.017 1.628c-.38 0-.77.237-1 .708L5.601 5.25l-3.227.458C1.336 5.854 1 6.872 1.749 7.604l2.332 2.27-.541 3.186c-.178 1.031.677 1.654 1.603 1.166.358-.19 2.198-1.143 2.874-1.5l2.873 1.5c.928.488 1.786-.134 1.604-1.166l-.563-3.186 2.333-2.27c.753-.73.434-1.748-.604-1.895l-3.249-.458-1.395-2.915c-.23-.472-.619-.708-1-.708Z"
      fill={props.color || "#777E91"}
    />
  </svg>
);

export default FillStarSvg;
