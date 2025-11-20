import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ExamSSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    {...props}
  >
    <path
      stroke={props.color || "#000"}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 8.667a2.667 2.667 0 1 0 0-5.333 2.667 2.667 0 0 0 0 5.333Zm0 0s-4 .667-4 4.667h8c0-4-4-4.667-4-4.667Zm4.635-4.474c.412.403.667.965.667 1.586 0 .606-.242 1.154-.635 1.555m2.183 1.274a3.985 3.985 0 0 0 1.173-2.829c0-1.107-.45-2.11-1.178-2.834"
    />
  </svg>
);
export default ExamSSvg;
