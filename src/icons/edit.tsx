import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const EditSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 14}
    height={props.height ?? 14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.837 1.077a2.171 2.171 0 0 1 3.07 0l1.024 1.024a2.171 2.171 0 0 1 0 3.07L5.41 12.692a.724.724 0 0 1-.37.198l-3.838.768a.724.724 0 0 1-.852-.852l.768-3.838a.724.724 0 0 1 .198-.37l7.52-7.52Zm2.047 1.024 1.023 1.023a.724.724 0 0 1 0 1.024L10.884 5.17 8.837 3.124 9.86 2.101a.724.724 0 0 1 1.024 0Zm-3.07 2.047-5.32 5.319-.511 2.558 2.558-.511 5.32-5.32-2.048-2.046Z"
      fill={props?.color ?? "#218054"}
    />
  </svg>
);

export default EditSvg;
