import { describe, expect, test } from 'vitest'

import { describeServerStatus } from '@/logic/serverStatus/serverStatus'

describe('describeServerStatus', () => {
  test('rend suspended quand la requête a échoué', () => {
    const failedCheck = { isError: true, isSuccess: false, isSlowToAnswer: false }

    expect(describeServerStatus(failedCheck)).toBe('suspended')
  })

  test('rend suspended même si le délai de réveil est dépassé', () => {
    const failedSlowCheck = { isError: true, isSuccess: false, isSlowToAnswer: true }

    expect(describeServerStatus(failedSlowCheck)).toBe('suspended')
  })

  test('rend online quand la requête a répondu', () => {
    const answeredCheck = { isError: false, isSuccess: true, isSlowToAnswer: false }

    expect(describeServerStatus(answeredCheck)).toBe('online')
  })

  test('rend online quand la requête a répondu après un long réveil', () => {
    const answeredSlowCheck = { isError: false, isSuccess: true, isSlowToAnswer: true }

    expect(describeServerStatus(answeredSlowCheck)).toBe('online')
  })

  test('rend waking quand la requête est en attente au-delà du délai', () => {
    const pendingSlowCheck = { isError: false, isSuccess: false, isSlowToAnswer: true }

    expect(describeServerStatus(pendingSlowCheck)).toBe('waking')
  })

  test('rend unknown tant que le délai de réveil n\'est pas dépassé', () => {
    const pendingCheck = { isError: false, isSuccess: false, isSlowToAnswer: false }

    expect(describeServerStatus(pendingCheck)).toBe('unknown')
  })
})
