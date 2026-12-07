'use client'

import { startTransition } from 'react'

/**
 * React resets a form's fields after a form action finishes, which would wipe what the
 * person typed whenever we show a validation error. Submitting through onSubmit instead
 * keeps their input, and still passes which button was clicked.
 */
export function submitKeepingValues(dispatch: (fd: FormData) => void) {
  return (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const fd = new FormData(e.currentTarget, submitter)
    startTransition(() => dispatch(fd))
  }
}
