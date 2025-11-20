import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CourseTypeSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M14.167 6.167H13V5a2 2 0 0 1 2-2h1.167v1.167a2 2 0 0 1-2 2v0Z"
      stroke={props.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.999 12.999a3.904 3.904 0 0 1-3.905-3.905M9.094 9.093c0-1.704.78-2.929 2.343-2.929M13 12.999a3.905 3.905 0 0 0 3.905-3.905M16.905 9.093c0-1.704-.78-2.929-2.343-2.929M14.562 6.164c-.781 0-1.224.25-1.563.25-.338 0-.78-.25-1.562-.25M20.625 13H7.375a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h13.25M20.121 13v4M18.625 17H5.375a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h13.25M18.121 17v4"
      stroke={props.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CourseTypeSvg;
