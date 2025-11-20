import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const FirstLessonSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 19}
    height={props.height || 19}
    viewBox="0 0 19 19"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#353942B8"}
      d="M11.278 1.396c-.79-1.861-3.428-1.861-4.219 0l-1.428 3.36-3.527.296C.108 5.219-.728 7.686.754 9.032l2.698 2.449-.883 4.066c-.446 2.055 1.879 3.576 3.583 2.344L9 15.83V13.78a1.373 1.373 0 0 0-.637.25l-3.286 2.376a.458.458 0 0 1-.716-.469l.94-4.325c.104-.48-.056-.98-.42-1.31L1.987 7.675a.458.458 0 0 1 .27-.796L6.06 6.56a1.375 1.375 0 0 0 1.15-.832l1.537-3.616a.458.458 0 0 1 .843 0l1.536 3.616c.2.47.643.79 1.15.832l3.804.319c.4.033.566.527.27.796l-2.751 2.497h2.728l1.255-1.14c1.483-1.346.647-3.813-1.349-3.98l-3.528-.295-1.427-3.361Z"
    />
    <path
      fill={props.color || "#353942B8"}
      fillRule="evenodd"
      d="M11.75 14a.25.25 0 0 1 .25-.25h3a.25.25 0 1 1 0 .5h-3a.25.25 0 0 1-.25-.25ZM11.75 15a.25.25 0 0 1 .25-.25h3a.25.25 0 1 1 0 .5h-3a.25.25 0 0 1-.25-.25ZM11.75 16a.25.25 0 0 1 .25-.25h3a.25.25 0 1 1 0 .5h-3a.25.25 0 0 1-.25-.25Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color || "#353942B8"}
      fillRule="evenodd"
      d="M11.5 12.5v5h4v-5h-4ZM11 11a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-5Z"
      clipRule="evenodd"
    />
  </svg>
);
export default FirstLessonSvg;
