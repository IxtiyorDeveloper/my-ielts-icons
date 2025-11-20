import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const VideoFile: FC<IIconProps> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={props.width ?? '48'}
    height={props.height ?? '48'}
    viewBox='0 0 48 48'
    fill='none'
    {...props}
  >
    <path
      d='M8 12.625V42C8 43.0625 8.875 44 10 44H38.75C39.8125 44 40.75 43.125 40.75 42L40.8125 6C40.8125 4.9375 39.9375 4 38.8125 4L16.625 4L8 12.625Z'
      fill={props.color ?? '#F27666'}
    />
    <path
      d='M14.8125 12.625H8.0625L16.625 4L16.5625 10.75C16.625 11.8125 15.8125 12.625 14.8125 12.625Z'
      fill={props.secondColor ?? '#D65B51'}
    />
    <path
      d='M24.375 34.375C29.0694 34.375 32.875 30.5694 32.875 25.875C32.875 21.1806 29.0694 17.375 24.375 17.375C19.6806 17.375 15.875 21.1806 15.875 25.875C15.875 30.5694 19.6806 34.375 24.375 34.375Z'
      fill='white'
    />
    <path d='M28.75 25.875L22 20.75V31L28.75 25.875Z' fill={props.color ?? '#F27666'} />
  </svg>
)

export default VideoFile
