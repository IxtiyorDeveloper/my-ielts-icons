import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SmsEditSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="m15.924 19.182-.886 2.126a.5.5 0 0 0 .654.654l2.126-.886a1 1 0 0 0 .322-.216l3.563-3.563a1 1 0 0 0 0-1.415l-.585-.585a1 1 0 0 0-1.415 0L16.14 18.86a1 1 0 0 0-.216.322Z"
      fill={props.color || "#141416"}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2 8.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C4.28 4 5.12 4 6.8 4h10.4c1.68 0 2.52 0 3.162.327a3 3 0 0 1 1.311 1.311C22 6.28 22 7.12 22 8.8v3.4c0 .28 0 .42-.055.527a.5.5 0 0 1-.218.218C21.62 13 21.48 13 21.2 13H19a6 6 0 0 0-6 6v.2c0 .28 0 .42-.055.527a.5.5 0 0 1-.218.218C12.62 20 12.48 20 12.2 20H6.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C2 17.72 2 16.88 2 15.2V8.8Zm4.175-.366a1 1 0 0 1 1.39-.259l3.87 2.654a1 1 0 0 0 1.13 0l3.87-2.654a1 1 0 0 1 1.13 1.65l-3.868 2.654a3 3 0 0 1-3.394 0L6.434 9.825a1 1 0 0 1-.259-1.39Z"
      fill={props.color || "#141416"}
    />
  </svg>
);

export default SmsEditSvg;
