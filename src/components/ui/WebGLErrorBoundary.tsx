import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully display the architectural 2D fallback if WebGL fails
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <SculptureFallback />
    }
    return this.props.children
  }
}

export function SculptureFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#28363D]"
      aria-label="Architectural mechanical-electronic emblem fallback"
    >
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#2F575D]/55 blur-[100px]" />
      <svg
        viewBox="0 0 360 360"
        className="relative h-72 w-72 sm:h-96 sm:w-96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="180" cy="180" r="144" stroke="#99AEAD" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle
          cx="180"
          cy="180"
          r="118"
          stroke="#6D9197"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="10 6"
        />
        <circle cx="180" cy="180" r="90" stroke="#C4CDC1" strokeOpacity="0.45" strokeWidth="1.2" />
        <rect
          x="124"
          y="124"
          width="112"
          height="112"
          rx="16"
          fill="#2F575D"
          fillOpacity="0.55"
          stroke="#99AEAD"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <rect
          x="150"
          y="150"
          width="60"
          height="60"
          rx="8"
          fill="#28363D"
          stroke="#658B6F"
          strokeWidth="1.8"
        />
        <path
          d="M180 124V92M180 268V236M124 180H92M268 180H236"
          stroke="#C4CDC1"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="180" cy="180" r="10" fill="#658B6F" />
      </svg>
    </div>
  )
}
