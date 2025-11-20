import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const AdministrativeSvg: FC<IIconProps> = (props) => (
  <svg
    width={props?.width ?? 20}
    height={props?.width ?? 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 6.5c0-1.4 0-2.1.272-2.635a2.5 2.5 0 0 1 1.093-1.093C4.4 2.5 5.1 2.5 6.5 2.5h7c1.4 0 2.1 0 2.635.272a2.5 2.5 0 0 1 1.092 1.093C17.5 4.4 17.5 5.1 17.5 6.5v7c0 1.4 0 2.1-.273 2.635a2.5 2.5 0 0 1-1.092 1.092c-.535.273-1.235.273-2.635.273h-7c-1.4 0-2.1 0-2.635-.273a2.5 2.5 0 0 1-1.093-1.092C2.5 15.6 2.5 14.9 2.5 13.5v-7Zm1.667 5.167a.833.833 0 1 1 1.666 0V15a.833.833 0 0 1-1.666 0v-3.333Zm4.166-5.834a.833.833 0 0 0-.833.834V15a.833.833 0 0 0 1.667 0V6.667a.833.833 0 0 0-.834-.834Zm2.5 2.5a.833.833 0 0 1 1.667 0V15a.833.833 0 0 1-1.667 0V8.333ZM15 4.167a.833.833 0 0 0-.833.833v10a.833.833 0 0 0 1.666 0V5A.833.833 0 0 0 15 4.167Z"
      fill={props?.color ?? "#B1B5C4"}
    />
  </svg>
);

export default AdministrativeSvg;
