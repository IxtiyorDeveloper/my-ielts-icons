import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const PlaySvg: FC<IIconProps> = (props) => (
  <svg width='20' height='20' viewBox='0 0 50 50' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M43.75 25V25C43.75 35.3562 35.3562 43.75 25 43.75V43.75C14.6437 43.75 6.25 35.3562 6.25 25V25C6.25 14.6437 14.6437 6.25 25 6.25V6.25C35.3562 6.25 43.75 14.6437 43.75 25Z'
      stroke={props.color ?? '#44B26B'}
      strokeWidth='3.125'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M22.7929 18.8706L30.8804 23.6539C31.9033 24.2581 31.9033 25.7393 30.8804 26.3435L22.7929 31.1268C21.7512 31.7435 20.4346 30.9914 20.4346 29.781V20.2164C20.4346 19.006 21.7512 18.2539 22.7929 18.8706V18.8706Z'
      fill={props.color ?? '#44B26B'}
    />
  </svg>
)

export default PlaySvg
